<#
.SYNOPSIS
Installs the plugin that writes the Journal's MCP content bundle.

.DESCRIPTION
The shared site template does not carry the plugin, so it is installed from the
lock file in build/mcp-content. The site configuration enables the plugin when
it finds it there.
#>
[CmdletBinding()]
param ()

Set-StrictMode -Version 3.0
$ErrorActionPreference = 'Stop'

# The plugin's Docusaurus peer comes from the site that loads it.
# Run inside the folder: npm's Windows PowerShell shim drops computed arguments.
Push-Location -LiteralPath (Join-Path $PSScriptRoot 'mcp-content')
try {
    npm ci --legacy-peer-deps --ignore-scripts --no-audit --no-fund
    if ($LASTEXITCODE -ne 0) {
        throw "Installing the MCP content plugin failed with exit code $LASTEXITCODE."
    }
}
finally {
    Pop-Location
}
