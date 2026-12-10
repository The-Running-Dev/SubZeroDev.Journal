# Adopts the existing Blog-Bot stack (Portainer stack 11) into OpenTofu through modules/app of
# SubZeroDev.Infra: Cloudflare tunnel and DNS for blog-bot, the Portainer Git stack and the GitHub
# `production` environment. Run through deploy/tofu.ps1; see deploy/README.md.
terraform {
  required_version = ">= 1.10"

  required_providers {
    cloudflare = { source = "cloudflare/cloudflare", version = "5.28.1" }
    portainer  = { source = "portainer/portainer", version = "2.2.0" }
    github     = { source = "integrations/github", version = "6.13.0" }
    random     = { source = "hashicorp/random", version = "3.9.1" }
    http       = { source = "hashicorp/http", version = "3.6.3" }
  }

  # Bucket, key and endpoint come from backend.hcl (Git-ignored); R2 keys from AWS_ACCESS_KEY_ID and
  # AWS_SECRET_ACCESS_KEY, which tofu.ps1 maps from the R2_* variables.
  backend "s3" {
    region                      = "auto"
    use_lockfile                = true
    use_path_style              = true
    skip_credentials_validation = true
    skip_region_validation      = true
    skip_requesting_account_id  = true
    skip_metadata_api_check     = true
    skip_s3_checksum            = true
  }

  encryption {
    key_provider "pbkdf2" "main" {
      passphrase = var.state_passphrase
    }
    method "aes_gcm" "main" {
      keys = key_provider.pbkdf2.main
    }
    state {
      method   = method.aes_gcm.main
      enforced = true
    }
    plan {
      method   = method.aes_gcm.main
      enforced = true
    }
  }
}

provider "cloudflare" {} # CLOUDFLARE_API_TOKEN

provider "github" {
  owner = "The-Running-Dev" # GITHUB_TOKEN
}

# SubZeroDev.Infra has another owner, so the app record is written through this provider, not the module's.
provider "github" {
  alias = "infra"
  owner = "AbsoluteZeroDev" # GITHUB_TOKEN
}

provider "portainer" {
  endpoint = var.portainer_url
  api_key  = var.portainer_api_key
  custom_headers = {
    "CF-Access-Client-Id"     = var.cf_access_client_id
    "CF-Access-Client-Secret" = var.cf_access_client_secret
  }
}

module "app" {
  source = "git::https://github.com/The-Running-Dev/SubZeroDev.Infra.git//modules/app?ref=v2.8.0"

  name          = "blog-bot" # The existing Portainer stack name; Portainer passes it as the compose project, which names the volume
  repository    = "The-Running-Dev/SubZeroDev.Journal"
  compose_files = ["docker-compose.yml", "compose.tunnel.yaml"]

  routes = { blogging = "http://blog-bot:8765" } # blogging.subzerodev.com

  image = {
    variable = "BLOG_MCP_IMAGE"
    initial  = var.initial_image # applied once at import; deploys own the image afterwards
  }

  # Names and values come from the private var-file that tofu.ps1 loads (scripts/export-stack-env.ps1 in the
  # Infra repository writes it from the running stack).
  env = var.env

  # BLOG_MCP_CLONE_URL, BLOG_MCP_HTTP_TOKEN, BLOG_MCP_UI_PASSWORD_HASH, GH_TOKEN.
  secrets = var.secrets

  health_path   = "/healthz"
  portainer_url = var.portainer_url
  portainer_credentials = {
    api_key              = var.portainer_api_key
    access_client_id     = var.cf_access_client_id
    access_client_secret = var.cf_access_client_secret
  }
  # The deploy job mints a short-lived token from this GitHub App (Actions write on Infra only) to start the
  # Infra deploy workflow; stored as INFRA_DISPATCH_APP_CLIENT_ID and INFRA_DISPATCH_APP_KEY.
  dispatch_app_client_id   = var.dispatch_app_client_id
  dispatch_app_private_key = var.dispatch_app_private_key
  git_credentials          = null # the repository is public
  registry_ids             = [1]  # the shared ghcr.io registry

  write_app_record = false # written below, through github.infra
}

# The record Infra's deploy workflow validates every dispatch against.
resource "github_actions_environment_variable" "app" {
  provider      = github.infra
  repository    = split("/", module.app.app_record.repository)[1]
  environment   = module.app.app_record.environment
  variable_name = module.app.app_record.variable_name
  value         = module.app.app_record.value
}

moved {
  from = module.app.github_actions_environment_variable.app[0]
  to   = github_actions_environment_variable.app
}

# Adopt what already exists. The provider forces a replacement of the stack (additional_files): the stack is
# deleted and created again, its named volume is kept.
import {
  to = module.app.portainer_stack.this
  id = "3-11-standalone-repository" # <endpoint>-<stack>-<type>-<method>
}

import {
  to = module.app.cloudflare_dns_record.route["blogging"]
  id = "e958380ca90211dfa0fc68c5c2df277f/165cd4ad5983a5f40b81bacbb4056cda"
}

output "public_url" {
  value = "https://blogging.subzerodev.com"
}
