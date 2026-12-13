---
title: "I Was Apparently Taking Too Long: The Ultimate Pipeline"
description: "How the A-Team turned a probation-period YAML deployment demonstration into a collaborative delivery framework spanning 25 template entry points, hundreds of projects, and eighteen months of engineering."
slug: i-was-apparently-taking-too-long-the-ultimate-pipeline
authors:
  - subzerodev
date: 2026-12-13T17:00:00Z
tags:
  - throwback-thursdays
  - development
  - architecture
  - automation
  - work-career
  - absurd
---

*Or how twelve years of experience with configuration-driven CI/CD collided with an organization celebrating graphical deployment automation, and the A-Team ended up rebuilding the way an entire division delivered software.*

**Throwback Thursdays — Exhibit No. 004**

**Original framework history:** June 2020–March 2022  
**Initial inspiration:** CruiseControl.NET, NAnt and XML, circa 2007  
**Development methodology:** Humans, working together, before contemporary generative AI entered our workflow  
**Original repository:** The Ultimate Pipeline  
**Retained master history:** 922 commits  
**Workload template entry points:** 25  
**Consuming projects:** Approximately 430, according to my recollection  
**Official team designation:** Load and Performance  
**Actual team designation:** The A-Team  
**Support arrangements:** Help, requests, fixes and beers.

---

In the preceding exhibits, I have subjected a number of unfortunate historical projects to the indignity of a modern AI-assisted architectural audit.

There was [Enterprise FizzBuzz](/enterprise-fizzbuzz/), in which I attempted to give three modulo operations the organizational structure of a medium-sized corporation.

There was [the rock with an inheritance hierarchy](/i-gave-a-rock-an-inheritance-hierarchy/), in which twenty-six historical test results somehow failed to establish that two rocks could recognize one another.

And there was [PatientViewer](/fifteen-patients-two-repositories-six-projects-and-the-fbi/), in which fifteen patients required two repositories, six projects, thirty-six automated test declarations, and eventually a conversation about the FBI.

This time, the archaeological expedition turned up something slightly different.

An actual enterprise software delivery framework.

Not a job-interview exercise. Not a demo that nobody played. Not a 907-byte CSV file receiving an inappropriate amount of architectural attention.

This was something that people actually used.

And it started because I was apparently taking too fucking long.

<!-- truncate -->

## Before the Ultimate Pipeline, There Was XML

Let me explain something about continuous integration and continuous delivery.

I had been doing configuration-driven builds and deployments since around 2007.

CruiseControl.NET. NAnt. XML configuration files.

If you wanted to build something, you described how to build it. If you wanted to test it, you described how to test it. If you wanted to deploy it, you automated the deployment.

You put the configuration under version control.

You changed the configuration when you needed to change the behavior.

The machine carried out the instructions.

This was not some extraordinarily advanced engineering concept I had independently discovered while contemplating the future of humanity.

It was how I worked.

The tooling changed over the years. The principle didn't.

So when I joined Derivco years later and encountered an organization that, as I remember it, had adopted Azure DevOps in 2019, I found myself in a rather unusual position.

People were understandably pleased that they could automate infrastructure deployment through Azure DevOps.

They had graphical build and release pipelines. They had tasks. They had environments. They had things they could drag around and configure by clicking.

And there I was, looking at all these graphical representations of instructions, wondering why the instructions themselves weren't in the fucking repository.

I had spent years describing deployment processes in configuration files.

Why would I now voluntarily become an operator of graphical deployment machinery?

The graphical interface wasn't inherently evil. For individual pipelines, it was a perfectly usable way of configuring automation.

But I was looking at the problem from the perspective of someone who expected to build and maintain a lot of software.

What happens when the same deployment behavior has to change across hundreds of projects?

What happens when a new team needs the same pipeline?

What happens when somebody asks what changed in a deployment process between two revisions?

What happens when the person who remembers which boxes to click is on holiday?

Why the fuck are we clicking things?

We could do this in YAML.

## The A-Team

When I joined, the team I led was called LNP.

Load and Performance.

A perfectly accurate description of one of the things the team did.

An increasingly inadequate description of the team itself.

At some point, it occurred to me that we should call ourselves the A-Team.

I became Colonel John “Hannibal” Smith. That was my picture.

My Hungarian senior developer became B.A. Baracus.

Our junior developer became Captain H.M. “Howling Mad” Murdock, the crazy pilot. He would eventually go on to lead the team himself, according to my recollection.

I hadn't assembled the team by conducting a detailed analysis of an American television series from the 1980s.

There was no team-building consultancy.

There was no rebranding strategy.

There was no mission statement produced by a committee.

The name just came to me.

Some members of management objected to it.

We were the Load and Performance team, apparently.

No.

We were the A-Team.

Deal with it.

The absurd thing is that the name turned out to fit us better than I had anticipated.

We went wherever technical assistance was needed. Load testing, implementation, templates, Git, Jira integration, infrastructure, deployment automation. If another team needed help with an engineering problem we could solve, we were there.

**Soldiers of fortune for software development.**

And unlike the fictional A-Team, we could occasionally resolve a problem without constructing an armored vehicle out of agricultural equipment.

My senior developer understood the sports betting domain, the different sports and teams, and how to onboard them into the load-testing framework.

I deliberately avoided that area of expertise.

Not because it was unimportant. Quite the opposite: someone on the team already knew it.

I concentrated on the engineering infrastructure. I didn't need to understand the betting rules in order to build the mechanisms through which applications were developed, integrated, tested and deployed.

We had different capabilities, and we used them.

And Murdock eventually inherited the aircraft.

I rather like that part of the story.

## I Was Apparently Taking Too Long

During my probation period, I was building the applications that would support our team's work.

These starter applications deserve their own retrospective. There are several of them, and this entry is about the deployment framework rather than an audit of every application it consumed.

At some point, I was questioned about how long my initial assignments were taking.

As I recall it, my response was essentially that the work would take as long as it took.

Now, I wasn't spending my probation period designing an enterprise-wide platform in anticipation of a glorious organizational transformation.

That would be a wonderful story.

It would also be fiction.

I was building software, and I wanted to deploy the software I was building.

I did not want to manually assemble a series of graphical build and release pipelines for my starter applications. I wanted to describe the deployment process in YAML, check it into version control, and let Azure DevOps execute it.

This was an ordinary engineering decision for me.

The demonstration was of deploying those applications through YAML. It was not a demonstration of the fully developed Ultimate Pipeline described later in this article.

That framework did not exist yet.

I demonstrated the configuration-driven approach to management and the division's architectural leadership. According to my recollection, that was the moment when people realized the same principle could be applied far beyond my immediate assignments.

If our applications could be built and deployed this way, why couldn't the other applications?

And suddenly, the problem became considerably larger.

The probation assignment had opened the door.

The next approximately eighteen months would be spent developing a reusable framework and helping standardize delivery across the division.

By my recollection, the initiative ultimately encompassed around 430 projects.

I had apparently been taking too long.

Wonderful.

## Dogfooding: The Important Part

This is something worth distinguishing from the mythology that often surrounds internal platform engineering.

We did not spend eighteen months in an architectural laboratory, emerging only when we had achieved sufficient template coverage to impose a magnificent new religion on everybody else.

We had software of our own that needed to be deployed.

The Jira integration API was one of those applications.

The web application supporting load and performance testing was another.

The initial templates were developed and immediately used to deploy our own software.

We were the first consumers.

If a template didn't work, that wasn't an abstract concern reported by a distant engineering department. It was our deployment that didn't work.

If an abstraction made no sense, we were the ones trying to use it.

If the parameters were ridiculous, we were the people supplying the ridiculous parameters.

We were eating our own dog food.

The deployment framework evolved through that use. The team's applications gave us actual workloads, actual infrastructure and actual operational requirements. The work then expanded into a much broader collaborative framework.

I initiated the architecture and championed the approach. Other developers contributed substantially to its implementation and evolution.

The surviving Git history makes that very clear.

This isn't a story about one magnificent bastard independently writing every line of an enterprise platform while everyone else sat around eating sandwiches.

It's about the inception of an architecture, a small team that used it, and a larger engineering organization that helped develop it.

I love it when a plan comes together.

Especially when there wasn't a fucking plan in the first place.

---

# The December 2026 Archaeological Investigation

There are two surviving versions of this project available to me.

The first is a public demonstration repository I exported and partially sanitized in 2025:

[Demo-AzureDevOps-Templates](https://github.com/The-Running-Dev/Demo-AzureDevOps-Templates).

The second is an original historical archive of the template repository, including its retained Git objects, branches, documentation and development history.

The public demonstration is considerably smaller than the original.

It is also not a complete, portable reproduction of the original framework. Some organizational configuration and historical references remain in it, and some dependencies and template families were not exported.

The original archive is private working material for this retrospective. It is not being published. The public examples in this article use generalized configuration and omit original subscription identifiers, private infrastructure addresses, service connections, personal contact information and credential material.

The demonstration repository is an artifact of a later export, not the original development timeline.

That distinction matters.

## Exhibit A: The Original Repository Had a Name

The README begins:

> The Ultimate Pipeline

Of course it fucking does.

It also explains that the templates standardize Azure build and deployment for projects within the division.

And it contains a support instruction that, in substance, directs developers to me for help, requests, fixes and beers.

I don't know how the beer-based support arrangement would have performed during a formal service-level agreement review.

I do know that the source code survived.

## Exhibit B: The Numbers

The reviewed original master snapshot is dated March 31, 2022. The public export was committed on July 6, 2025.

| Metric | Original master snapshot | Public demonstration |
|---|---:|---:|
| Tracked files | 217 | 87 |
| YAML files | 139 | 44 |
| PowerShell scripts | 23 | 28 |
| PowerShell modules | 1 | 1 |
| Markdown documentation files | 49 | 10 |
| Stage-template entry points | 25 | 7 |
| Example YAML files | 24 | 6 |
| Total tracked file bytes | 847,841 | 231,850 |
| Commits reachable from the reviewed main development branch | 922 | 7 |

The original has 24 changelogs as well. The example-file count includes separate examples for two Cosmos DB API variants; it is a count of files, not a count of distinct workload families.

These are measurements from the retained trees and histories, not estimates of company-wide usage.

The original has substantially more YAML and documentation. The public export has more individual PowerShell script files, reflecting differences between the snapshots rather than implying that the export contains more operational capability.

The surviving Git history contains 1,379 commits across all retained references. The 922 commits reachable from master include 51 merge commits.

The archive attributes 353 of those master-reachable commits to my name, including 340 non-merge commits. Those are commit-attribution counts, not a measurement of authorship by line, complexity, or engineering contribution.

There are many other contributors in that history.

Some people made very substantial contributions. That is exactly as I would expect from a framework that evolved into shared infrastructure.

A senior developer does not cease to have contributed to an architecture simply because other people contributed to it too.

Quite the opposite. If nobody else can use, maintain or improve your framework, you may have built yourself a rather elaborate form of job security.

## Exhibit C: Nine Files Become an Enterprise Framework

The retained repository's first commit is dated June 17, 2020.

It contains nine files, divided between Deployment, Package and WebApp.

There isn't even a `stages.yml` entry point yet.

A small beginning.

The historical growth can be reconstructed by inspecting the master history at the end of selected dates:

| Date (UTC) | Tracked files | Stage-template entry points |
|---|---:|---:|
| June 17, 2020 | 9 | 0 |
| July 31, 2020 | 14 | 1 |
| December 31, 2020 | 43 | 5 |
| March 31, 2021 | 134 | 17 |
| June 30, 2021 | 165 | 20 |
| December 31, 2021 | 196 | 24 |
| March 31, 2022 | 217 | 25 |

The dates describe retained repository snapshots, not the exact dates that individual projects began consuming those templates.

```mermaid
flowchart LR
    A["June 2020<br/>9 files"] --> B["December 2020<br/>5 entry points"]
    B --> C["March 2021<br/>17 entry points"]
    C --> D["June 2021<br/>20 entry points"]
    D --> E["December 2021<br/>24 entry points"]
    E --> F["March 2022<br/>25 entry points"]
```

By December 2021, approximately eighteen months after the first retained commit, the framework contained twenty-four stage-template entry points.

I remembered twenty-something templates.

There they are.

I remembered spending roughly a year and a half on the transformation.

There is the growth of the repository over that period.

The archive doesn't prove the precise number of consumer projects or the dates of the internal demonstrations. Those are my recollections, and I make that distinction.

But the repository independently establishes that the framework began small and became substantially larger.

The beautiful thing about Git is that you can forget what the fuck you did and somebody can still reconstruct it years later.

## Exhibit D: The Framework Was Still Being Maintained

The original archive contains a checked-out feature branch devoted to WebApp cleanup and sub-template refactoring.

It is seven commits ahead of the retained master snapshot. The difference between those two trees spans fifty files, with 992 inserted lines and 1,224 removed lines.

That is a net reduction of 232 lines.

Apparently, I was capable of removing complexity as well as introducing it.

The branch is not evidence that the changes were merged or deployed. It is evidence of continuing development.

There are feature branches, merges, changelogs, documented template contracts and attempts to consolidate common functionality.

The framework was being treated as software.

Because, despite the file extension, that is precisely what it was.

YAML is not a magical administrative substance immune to architectural considerations.

It has inputs. It has composition. It has execution behavior. It has dependencies. It has failure paths. It has consumers who will be extremely unhappy if you change the behavior unexpectedly.

It has bugs.

Good lord, does it have bugs.

We shall get to those.

---

# The Ultimate Pipeline: Architecture

## Exhibit E: Twenty-Five Workload Entry Points

The complete original framework includes these stage-template entry points:

| Template | Responsibility |
|---|---|
| ARM | Generic infrastructure template validation, publication and distribution |
| Aks.ARM | Azure Kubernetes Service infrastructure provisioning |
| Aks.Configuration | Kubernetes configuration and deployment |
| Aks.Dynamic | Dynamic Kubernetes configuration and related operations |
| ApiManagement.ARM | API Management infrastructure |
| AppConfiguration.ARM | Application configuration infrastructure |
| AppGateway.ARM | Application Gateway infrastructure |
| Artifact | Standalone application artifact generation |
| Cosmos.ARM | Cosmos DB provisioning |
| Database.ARM | Database infrastructure provisioning |
| Database.Copy | Database copying and environment preparation |
| Database.Copy.Sport | Specialized workflow built around database copying |
| Database | DACPAC compilation and schema deployment |
| Docker | Container builds and registry publication |
| Function.ARM | Azure Functions infrastructure provisioning |
| Function | Function application deployment |
| Gateway.ARM | Gateway provisioning |
| KeyVault.ARM | Key Vault infrastructure |
| Package | NuGet package compilation and publication |
| PostReplay | Post-replay operational tasks |
| ResourceGroup.Tagging | Resource tagging and governance |
| ServiceBus.ARM | Messaging infrastructure |
| StorageAccount.ARM | Storage infrastructure |
| WebApp.ARM | Web application infrastructure provisioning |
| WebApp | Web application deployment |

Common and Core contain shared templates, scripts and operational utilities used by various parts of the framework.

The public export contains seven of the stage entry points and references a further sixteen omitted template families in comments. The original additionally establishes the generic ARM entry point and the specialized Database.Copy.Sport entry point.

So the smaller repository explains the general architecture, but it doesn't reproduce the full scope of the historical system.

```mermaid
flowchart TD
    DEV[Application developer] --> YAML[Declarative consumer pipeline]
    YAML --> TEMPLATES[25 workload entry points]

    TEMPLATES --> APP[Application delivery]
    TEMPLATES --> INFRA[Infrastructure provisioning]
    TEMPLATES --> DATA[Database operations]
    TEMPLATES --> OPS[Operational automation]

    APP --> WEB[Web apps and functions]
    APP --> DOCKER[Containers and packages]
    INFRA --> AKS[Kubernetes and gateways]
    INFRA --> STORAGE[Storage and messaging]
    INFRA --> SECURITY[Key Vault and configuration]
    DATA --> DACPAC[Schema deployment]
    DATA --> COPY[Database copy]
    OPS --> TAGS[Resource tagging]
    OPS --> CRQ[Change requests and cleanup]

    APP --> COMMON[Shared pipeline infrastructure]
    INFRA --> COMMON
    DATA --> COMMON
    OPS --> COMMON

    COMMON --> ART[Artifact management]
    COMMON --> TEST[Testing and coverage]
    COMMON --> SCRIPTS[PowerShell utilities]
```

This diagram summarizes the architecture rather than claiming that each template calls every common facility.

The actual implementation is an evolving collection of workload-specific pipelines.

## Exhibit F: The Most Important Abstraction

The consuming application should not need to know everything the deployment system knows.

An application developer should be able to describe the workload, choose the relevant configuration, and delegate the operational work to the framework.

For example, the following is a simplified, generalized consumer declaration based on the public WebApp template. It is illustrative, not a complete runnable pipeline.

```yaml
resources:
  repositories:
    - repository: Templates
      name: AzureDevOps-Templates
      type: git
      ref: main

stages:
  - template: WebApp/stages.yml@Templates
    parameters:
      appGroup: example
      appType: api
      artifacts: WebApp.Example
      environments: dev,qa
      useStaging: true
```

The developer describes an application.

The template describes how to build, test, prepare, configure and deploy it.

The historical original used its own organization-specific parameter and environment names; the generalized public example is used here to illustrate the interface.

What matters is that this relatively small consumer declaration delegates responsibility for a substantial amount of engineering.

Repository checkout, SDK installation, dependency restoration, compilation, tests, coverage validation, artifact publication, environment-specific configuration, secrets, application deployment, slots, optional scripts and change management.

Imagine having to maintain those details independently for several hundred projects.

Imagine a common deployment task requiring a correction.

Imagine discovering four hundred different versions of the same supposed organizational standard.

Then imagine making the correction in a shared framework instead.

The complexity doesn't cease to exist. It moves to a maintained abstraction, rather than being reproduced in every consuming application.

There are tradeoffs in that decision, especially when consumers use a mutable template version.

But there is an actual reason for the complexity here.

Unlike FizzBuzz, we are dealing with something substantially larger than three arithmetic expressions.

I am relieved to have finally discovered an example where my engineering instincts can be defended without first calling Alan Shore.

We shall call him anyway.

## Exhibit G: Layers, Even in YAML

The framework has a consistent numbered-file convention across many of its workloads.

| File | Responsibility |
|---|---|
| stages.yml | Public entry point and stage orchestration |
| 00.variables.yml | Configuration and derived variables |
| 01.artifacts.yml | Build and artifact preparation |
| 02.release.yml or workload-specific equivalent | Release orchestration |
| 03.jobs.yml, where present | Concrete deployment jobs |
| 04.steps.yml, where present | Shared lower-level deployment steps |

Not every family needs all these layers.

Package publication doesn't need the same execution model as Kubernetes configuration. Database copying has different operational requirements from building a Docker image. Provisioning resources is different from deploying application binaries into them.

Nevertheless, the file conventions make it possible to open a template family and recognize its general structure.

```mermaid
flowchart TD
    A[Consumer parameters] --> B[Stage template]
    B --> C[Artifact jobs]
    B --> D[Release jobs]
    C --> V[Variables]
    D --> V
    D --> E[Deployment jobs and steps]
    C --> F[Published artifact]
    F --> E
    C --> G[Common utilities]
    E --> G
    E --> H[Target environment]
```

This is the same general architectural approach visible in the earlier exhibits.

PatientViewer didn't require its controller to understand CSV.

Rock Paper Scissors didn't require its combat service to understand the specific behavior of a lizard.

The Ultimate Pipeline didn't require each application developer to understand and reproduce every operational detail of the organization's deployment infrastructure.

The consumer describes what needs to happen.

The implementation handles how it happens.

There is something genuinely satisfying about looking back across those projects and seeing the same engineering instincts applied at substantially different scales.

I wasn't trying to demonstrate an architectural pattern.

I wasn't thinking about my portfolio.

I was just building the software I thought needed to exist.

## Exhibit H: Environment Orchestration

The original uses five principal environment names: development, test, LNP, prelive and live. The later public export substitutes a more generic QA name for LNP.

The templates construct stages using parameters, compile-time template expressions, explicit dependencies and runtime success conditions.

Many workloads support deployment to primary and secondary instances, with defaults for the performance-testing and production environments.

Conceptually, the intended delivery graph looks something like this:

```mermaid
flowchart TD
    BUILD[Build and test] --> ART[Artifact]
    ART --> DEV[Development]
    DEV --> TEST[Testing - optional]
    DEV --> PERF[Performance or QA - optional]
    TEST --> PERF
    DEV --> PRE[Prelive - optional]
    TEST --> PRE
    DEV --> PROD[Live - optional]
    TEST --> PROD
    PRE --> PROD
    PERF --> P1[Primary]
    PERF --> P2[Secondary]
    PROD --> L1[Primary]
    PROD --> L2[Secondary]
```

This is a conceptual illustration, not a claim that the actual dependency graph enforces all these paths for every configuration.

In particular, the performance-testing branch does not universally gate live deployment. Some templates differ in how they select stages. Those differences become important in the audit.

The underlying delivery principle is to build once and reuse the published artifact rather than recompile the application independently for each environment.

The framework also performs environment-specific configuration after the build, so the final deployed contents need not be byte-for-byte identical between environments.

That distinction matters for provenance.

And, as we will shortly discover, for some rather entertaining security conversations.

## Exhibit I: Convention Over Configuration

The WebApp template derives resource names from a small number of parameters.

Conceptually:

```text
environment + application group + application type
```

With a fictional example:

| Configuration | Value |
|---|---|
| Environment | dev |
| Application group | example |
| Application type | api |
| Resource group | dev-example-api |
| Primary instance | dev-example-api-primary |
| Secondary instance | dev-example-api-secondary |
| Team vault | dev-example-pri |

The variables templates provide per-environment overrides for cases where the standard naming convention doesn't apply.

The effect is that consumers do not have to supply every derived name by hand.

Common things become straightforward.

Exceptions remain possible.

This is particularly valuable when the same architecture must work across many teams and existing resources that weren't necessarily created according to the same convention.

Of course, we also ended up with quite a lot of organization-specific conventions embedded in the framework.

That was appropriate to an internal platform.

It also explains why taking the original repository, changing a few subscription identifiers, and calling it a generic public demonstration isn't sufficient.

The extraction itself deserves engineering work.

The original framework and a genuinely portable demonstration have different contracts.

## Exhibit J: Testing, Coverage and the Quality Department

Many of the application-build templates follow a sequence resembling:

```mermaid
flowchart TD
    C[Checkout] --> SDK[Install SDK]
    SDK --> RESTORE[Restore dependencies]
    RESTORE --> BUILD[Compile]
    BUILD --> TEST[Execute unit tests]
    TEST --> TRX[Publish test results]
    TEST --> XML[Collect coverage]
    XML --> GATE{Required coverage met?}
    GATE -->|Yes| PACK[Prepare artifacts]
    GATE -->|No| FAIL[Fail build]
    PACK --> PUBLISH[Publish artifacts]
```

This is the default-oriented application-build flow, not a promise that every infrastructure template runs .NET tests.

Testing and coverage validation are configurable. The common coverage gate defaults to 55 percent, with per-consumer overrides and explicit bypass options.

The validation logic finds a Cobertura XML report, reads the line-coverage rate, converts it to a percentage and reports a pipeline failure when it is below the threshold.

It even updates the build number to indicate the coverage requirement was not met.

The README's instructions for obtaining coverage begin with something along the lines of having a test project containing some tests.

Obviously.

I am pleased to report that my historical documentation was already capable of a degree of sarcasm.

The important part is that the shared framework encoded engineering expectations.

If an organization wants application teams to execute tests and report their results consistently, a common delivery mechanism provides a practical place to implement that behavior.

You can still have conversations about what coverage actually measures, whether a threshold is appropriate, and how exceptions are approved.

But you don't have to implement the mechanics hundreds of times.

I didn't invent unit testing.

I simply had no desire to configure it through several hundred individual graphical pipelines.

## Exhibit K: Automating the Bloody Bureaucracy

The framework incorporates integration with Jira-based change requests, commonly called CRQs.

The intended behavior is straightforward:

- Capture the relevant commit message.
- Check for an associated issue identifier when change-management validation is required.
- Preserve the message with the build artifacts.
- Create a change request before deployment.
- Associate its identifier with the deployment.
- Complete the change request after deployment.

```mermaid
flowchart TD
    COMMIT[Git commit] --> CHECK{Issue identifier present?}
    CHECK -->|No| FAIL[Validation failure]
    CHECK -->|Yes| ART[Commit message artifact]
    ART --> CRQ[Create change request]
    CRQ --> DEPLOY[Deploy]
    DEPLOY --> COMPLETE[Complete change request]
```

The A-Team's Jira integration API was one of the applications we used in our own work. The templates and those applications are related parts of the story, although the application's own design and implementation will be examined separately.

The commit-message validator looks for the shape of an issue key. That is not equivalent to independently proving that the issue exists or that the change has been properly approved.

Nevertheless, the intention was to integrate operational governance into the delivery process.

This is a particularly satisfying way of dealing with bureaucracy.

If an administrative procedure has to occur every time software is deployed, why should a human manually repeat all the mechanical steps?

Can we describe the process?

Can we automate it?

Can we associate the result with the deployment?

Can we make it repeatable?

Apparently, yes.

Unfortunately, seven years later, the AI reviewer has discovered that I may have automated the paperwork in a slightly unconventional order.

We will get to that.

---

# What the Framework Actually Did

## Exhibit L: Application Delivery

The WebApp deployment job implements a sequence that, in broad terms, includes:

| Step | Operation |
|---:|---|
| 1 | Resolve environment-specific configuration |
| 2 | Create a change request when required |
| 3 | Retrieve configuration secrets |
| 4 | Replace tokens in configuration files |
| 5 | Run an optional predeployment script |
| 6 | Stop the target application or deployment slot |
| 7 | Deploy the prepared application artifact |
| 8 | Start the application or slot |
| 9 | Swap staging with production when enabled |
| 10 | Run an optional postdeployment script |
| 11 | Complete the change request |

This describes the intended sequence, not a guarantee that every failure path or parameter combination behaves correctly.

The predeployment and postdeployment hooks are important.

Different applications have different operational requirements. Allowing them to supply scripts means that the central template doesn't have to contain hard-coded behavior for every individual workload.

Nor does every application have to fork the entire central pipeline simply because it has one additional thing to do.

The Function template uses a related model, including primary and secondary deployments and slot-based delivery.

The Package template builds and versions NuGet packages, supports preview versions and optional SonarQube integration, and publishes artifacts to a feed.

The Docker template builds and tests the .NET workload, then uses a Linux agent to produce and publish the container image.

The Artifact entry point supports consumers that need build outputs without following a full application-deployment pipeline.

There is enough common behavior to justify a framework.

There is enough different behavior to justify workload-specific implementations.

## Exhibit M: Infrastructure Delivery

The WebApp.ARM entry point provisions or updates the underlying application infrastructure independently of the application binaries.

It exposes configuration concerning compute tiers, instance counts, scaling, network restrictions, certificates, routing, primary and secondary infrastructure, vaults, and application-settings templates.

The generic ARM workflow goes further, providing a lifecycle for reusable infrastructure definitions: preparing artifacts, validating templates, publishing them to storage and making their references available through the shared configuration infrastructure.

Some workload templates retrieve an upstream infrastructure artifact from another pipeline.

```mermaid
flowchart LR
    SRC[Infrastructure source] --> ARM[Build and validation]
    ARM --> DIST[Reusable infrastructure artifact]
    DIST --> WORK[Workload provisioning template]
    CFG[Application-specific configuration] --> WORK
    WORK --> AZ[Provisioned Azure resources]
    AZ --> APP[Application deployment]
```

In other words, the platform that deploys applications can also consume infrastructure artifacts produced by another delivery process.

I had built automation around the reuse of automation.

This is where Enterprise FizzBuzz starts looking like an unfortunate warning sign.

Nevertheless, separating infrastructure provisioning from application releases is a perfectly reasonable design. Replacing an application's binary need not require recreating its entire hosting infrastructure.

The original source includes templates for Kubernetes, messaging, gateways, storage, databases, configuration and security infrastructure.

It also includes tagging and operational cleanup.

The public demo does not contain everything required to reproduce those workflows. Some referenced infrastructure artifacts were produced by other repositories or pipelines that are not in the archive.

We are examining the orchestration framework, not claiming to possess the entire former employer's cloud infrastructure as a conveniently portable ZIP file.

## Exhibit N: Connecting the Infrastructure to Its Consumers

A resource is not particularly useful if the applications that need it cannot consume it.

The original infrastructure templates contain operations for making generated connection information available through appropriate vaults and configuration mechanisms.

The Service Bus, Cosmos DB, Storage Account and App Configuration families demonstrate this broader integration.

Create the resource.

Make its relevant connection information available through the organization's chosen configuration infrastructure.

Allow the downstream application to obtain what it needs through the deployment process.

The same overall approach appears across different workload families, albeit with implementation differences and risks that deserve review.

This is the difference between simply provisioning a resource and integrating it into an application delivery system.

## Exhibit O: The Shared Utility Toolbox

The original retained tree contains twenty-three PowerShell scripts and one module. The smaller public export contains twenty-eight scripts and one module.

Across the two snapshots, the utilities address operations such as:

- Cross-pipeline artifact retrieval and preparation.
- Secret retrieval and publication.
- Blob uploads and delegated storage access.
- Deployment slot swaps and retry logic.
- Kubernetes-related operations.
- Database provisioning and copy operations.
- Code coverage validation.
- Change-request creation and completion.
- Commit-message extraction.

Some operations are factored into functions, some into standalone scripts, and some remain inline within YAML.

There is evidence of the framework evolving toward more shared behavior rather than every family reaching the same final level of abstraction at the same time.

And now, years later, I find myself building reusable GitHub Actions templates and common automation infrastructure again.

Different tooling.

Same instincts.

No contemporary AI was required to originate those instincts.

AI has merely made it possible for the magnificent bastard responsible for them to produce rather more software.

---

# The December 2026 Architectural Audit

Now comes the entertaining part.

I submitted the public export for an architectural review. Then I found the original repository archive and compared the retained implementation with the earlier findings.

It would be unfair to treat every inconsistency in the partially sanitized export as proof that the original production framework behaved that way.

It would also be absurd to pretend that the original framework was flawless simply because it was useful.

So we have three categories: patterns found in the original, concerns conditional on external configuration or particular consumers, and inconsistencies visible in the later export.

Nothing in this review is evidence of a particular historical production incident unless explicitly stated. No pipelines were executed, no secrets were retrieved and no former employer resources were contacted.

We are looking at source code.

And the source code is magnificently human.

## Finding 01 — Prelive Contains Live

One of the database stage-selection expressions uses a substring check for the production environment.

A simplified excerpt with generalized parameter naming:

```yaml
contains(parameters.environments, 'live')
```

There is a rather unfortunate relationship between these two words:

```text
prelive
   live
```

Selecting prelive can therefore satisfy the expression that decides whether to include a live stage.

That does not establish that production would automatically be deployed in every such run. Other conditions, dependencies and external approvals also matter.

But the stage-inclusion predicate is broader than an exact membership check.

The same framework contains a more precise expression in other workload families:

```yaml
contains(
    format(',{0},', replace(parameters.environments, ' ', '')),
    ',live,'
)
```

The original and public snapshots exhibit this inconsistency.

Somebody had already addressed the problem in certain families.

The database department did not receive the fucking memo.

In the 2026 version of my workflow, somebody would probably propose a formal environment-membership contract.

In the 2020 version, we apparently had commas.

## Finding 02 — Development Is Not Always Optional

The original WebApp template creates a development-release stage on non-PR runs without requiring that development appear in the requested environment list.

Several related templates follow a similar pattern.

That means the requested environment list is not necessarily a literal list of the only environments that can receive deployments.

Development may be an implicit prerequisite or an intended organizational convention.

However, if the consumer understands the list as an exact selection, the behavior is surprising.

This is an architectural contract question, not simply a condemnation of the code.

If development is mandatory, document it as mandatory.

If it is optional, the graph should implement that consistently.

Apparently, even the environment had a probation period it couldn't skip.

## Finding 03 — The Stage Graph Has Edge Cases

The original Function template can conditionally omit its development stage. Its test stage, however, explicitly depends on the development stage.

A selection containing test but not development can therefore produce a dependency on a stage that was not generated.

Whether a particular pipeline would hit that case depends on its parameters.

Production also does not universally depend on the performance-testing stage. Several templates model separate performance and production branches.

That could reflect the organization's release policy.

It does mean that a universal performance-to-production gate cannot be inferred merely from the names of the environments.

With five independently selectable environments, there are thirty-two possible subsets before additional booleans, primary/secondary settings and build reasons even enter the picture.

Perhaps a template-expansion matrix would have been useful.

There is an excellent chance that somebody would have asked why I was taking so fucking long.

## Finding 04 — The Paperwork May Be Completed Before the Work

The common CRQ template contains a wonderfully revealing condition:

```yaml
- ${{if not(parameters.complete)}}:
```

The following task is the completion operation.

The predicate appears inverted.

A caller requesting creation with the default completion flag can include the completion operation prematurely. A caller explicitly requesting completion can exclude it.

The original retained source contains this condition as well as the public export.

There may be other paths using different implementations of change-request operations.

But this particular implementation is magnificent.

**We may have automated the process of completing the paperwork before the thing the paperwork is about has happened.**

The bureaucracy had achieved temporal independence.

Lucifer is extremely interested.

## Finding 05 — The Definition of Success Is Philosophical

The slot-swap utility attempts an Azure CLI operation and retries when it believes the operation has failed.

The relevant success check is:

```powershell
if (-not $result) {
    $successful = $true
    break
}
```

The script uses the absence of captured command output as evidence of success.

It does not explicitly inspect the native command's exit status at that decision point.

An operation can fail without producing the expected standard output. Conversely, an operation can produce output while succeeding.

The precise outcome depends on the CLI behavior and execution environment.

The underlying problem is that the script conflates two distinct things: output and success.

We have retries.

We have warnings.

We have delay intervals.

We have pipeline status reporting.

We have a definition of success that Marcus Aurelius would probably find more philosophical than operational.

Silence is not necessarily evidence that production has been successfully deployed.

It may simply mean the application has stopped screaming.

## Finding 06 — Stopped Applications Need a Recovery Path

The WebApp deployment sequence stops the target, deploys the artifact, and starts the target again.

The inspected jobs don't establish a comprehensive explicit recovery path guaranteeing that the target is restarted when deployment fails.

Nor do they establish a dedicated application health-verification gate before slot promotion.

The hosting platform, external environment checks, or additional operational procedures might provide protection. Those aren't established by the surviving template alone.

The risk is especially relevant if a production slot is the direct deployment target.

This is the sort of thing that becomes increasingly important when common deployment behavior is used by many applications.

A central framework can distribute improvements efficiently.

It can also distribute mistakes with breathtaking organizational efficiency.

## Finding 07 — The Database Department Has Disabled a Safety Net

The original DACPAC deployment contains:

```text
/p:BlockOnPossibleDataLoss=False
```

A separate setting controls whether objects not present in the source should be dropped, with a default of false.

Those two settings are not interchangeable.

Disabling the data-loss blocking safeguard allows deployments to proceed without that particular automatic protection.

That might have been a deliberate choice for the migration and schema-management practices of the organization.

It is still a consequential policy decision for a shared deployment framework.

The source does not establish that any historical data was actually lost.

The wider original framework also includes database-copy operations capable of deleting or replacing destination databases. Those workflows deserve explicit destination validation and recovery controls if they are ever reproduced in a generalized implementation.

The database department is not going to be invited to improvise in the new demonstration.

## Finding 08 — Validation Is Not Necessarily Read-Only

The ARM workflow distinguishes validation mode from incremental resource deployment.

Good.

But the surrounding jobs can still retrieve configuration, prepare artifacts, and, when an application-settings template is provided, upload it to storage.

The ARM deployment itself can be operating in validation mode while its surrounding orchestration performs writes.

That is not necessarily inconsistent with a narrowly defined ARM-validation operation.

It is inconsistent with a broader promise that running the entire validation pipeline cannot mutate external state.

The distinction should be explicit.

A developer clicking a button labeled Validate should know which portion of the process is being validated and which portion is still quite capable of doing things.

Especially in an organization where I had originally complained about clicking buttons.

## Finding 09 — Temporary Access Has an Optimistic Expiration Date

A storage-access utility generates a read-only, HTTPS-restricted SAS with a fixed expiration date of January 1, 2031.

The pattern is in both snapshots.

Read-only and HTTPS restrictions are good properties.

A fixed date many years beyond the original implementation is an extraordinarily generous interpretation of temporary access.

The URL is also assigned to a pipeline variable by an inspected helper without an explicit secret marker at that point.

A bearer-style delegated access URL deserves appropriately bounded lifetime, scope and handling.

I don't know which of these generated URLs were used historically, and I have not retrieved or tested any of them.

But the expiration date itself is a delightful historical artifact.

The year is 2026.

The temporary permission has potentially outlasted several versions of .NET, my employment relationship, the original development tools, and a significant portion of the world's technological assumptions.

Discount Marcus is contemplating the impermanence of everything except infrastructure access.

## Finding 10 — Configuration Can Become Part of an Image

The Docker pipeline retrieves vault secrets and performs JSON token substitution before building and pushing the container image.

Depending on the consuming Dockerfile and build context, that can place environment-specific configuration or secrets inside image contents or layers.

The consuming Dockerfiles are not included in this review, so it would be incorrect to claim that historical images definitely contained secrets.

The framework permits the possibility.

The token-replacement configuration also allows processing to continue when some values are missing. That can be intentional for optional tokens, but it does not provide a general fail-closed guarantee for required configuration.

These are trust-boundary and validation issues.

We are not going to reproduce original secrets, image contents or organization-specific configuration to demonstrate them.

## Finding 11 — Code Coverage Is Rounded

The shared coverage gate selects a matching coverage report based on modification time and rounds the resulting line percentage.

It does not independently aggregate every coverage report produced by a solution.

The selected report might already represent aggregated coverage, depending on how the application configured its tests.

The framework itself doesn't guarantee that.

Rounding also means that a measured 54.6 percent can become 55 percent before threshold comparison.

The coverage department has discovered the same administrative miracle that permits a project to be approximately complete without being entirely complete.

This is not evidence that the original teams were deliberately misrepresenting test coverage.

It's simply the visible implementation of the gate.

Metrics require definitions.

The framework should know whether it is enforcing an exact threshold, a rounded one, or a formally agreed approximation.

## Finding 12 — The Framework That Tests Everything Does Not Appear to Test Itself

The surviving repository includes templates that run application tests, publish test results and enforce coverage requirements.

I did not find a dedicated automated framework-level suite in the retained tree: no visible parameter-matrix regression suite, template-expansion fixture collection, or Pester test project covering the framework's shared PowerShell utilities.

There may have been validation in consumer projects or other systems outside this archive.

But the repository itself doesn't establish it.

**The software that enforced testing across other software did not visibly subject itself to the same discipline.**

Beautiful.

And to be fair, there was another very substantial form of feedback.

People used it.

Our own applications used it from the beginning. Other consumers and contributors exercised it as the system evolved.

Dogfooding is useful.

It is not a substitute for regression coverage of unusual parameter combinations or failure paths.

The CRQ predicate and stage-dependency inconsistencies illustrate exactly why the difference matters.

## Finding 13 — A Mutable Template Version Is Both a Feature and a Risk

The original example consumers commonly referenced the shared development branch. The later export references main.

This supports central rollout: improve the framework once, and subsequent consumer runs can receive the improvement without requiring a change in every application's YAML.

That is particularly useful during an organizational standardization initiative.

It also creates a potentially large blast radius.

Two executions of the same consumer commit may expand different template content if the referenced branch has moved.

A regression introduced centrally can propagate to many consumers.

This is not evidence that branch-based adoption was an irrational decision. The architecture was solving a real rollout problem.

It is a tradeoff between immediate centralized propagation, independent consumer stability and reproducible delivery.

In a standalone demonstration, the versioning contract should be explicit.

## Finding 14 — Shared Behavior Has Drifted

The framework centralizes a substantial amount of behavior.

It does not centralize all of it.

Restore, compile, test, coverage reporting and artifact-preparation logic appear in several workload families. Shared steps and scripts reduce duplication, but implementation differences remain.

Some of those differences are necessary.

Some appear historical.

The original archive's cleanup branch is evidence that consolidation was an ongoing concern.

The public Docker stage interface even declares an agent-pool setting that is not forwarded to the relevant build job. The original Docker entry point does not expose that same parameter in the same way, so that particular mismatch should be attributed to the public snapshot rather than asserted as an original production defect.

There is no need to turn every repeated line into a universal abstraction.

But common behavior that is intended to be identical should not silently become different simply because it lives in several template families.

The A-Team had apparently encountered the ancient software-engineering problem of maintaining software.

## Finding 15 — Latest Successful Is Not an Immutable Artifact Identity

An ARM artifact helper can choose the latest successful upstream build instead of consuming a failed one.

That is an understandable operational convenience.

However, unless the upstream build is explicitly pinned, two executions of the same consumer pipeline can retrieve different versions of an infrastructure artifact.

The current state of another pipeline becomes an input to the execution.

Choosing a successful build is not the same as choosing the intended version.

A reproducible implementation needs to preserve the identity of the upstream artifact, not merely establish that it came from some successful execution.

The historical helper records useful diagnostic information, but the basic selection strategy remains dynamic.

This is another example of a reasonable operational tradeoff becoming a reproducibility concern as the framework grows.

## Finding 16 — Exporting a Framework Is Not the Same as Generalizing It

The public demonstration still has remnants of its previous environment.

Some legacy repository paths are inconsistent with the renamed checkout. Some files retain organization-associated identifiers, endpoints or service-connection assumptions. Some infrastructure artifacts are referenced but not provided.

Those values are not automatically credentials; some are placeholders. I have not validated them against any live infrastructure.

I have also deliberately not reproduced them in this article.

There are template interface and example inconsistencies in the export that require validation before the public repository can be described as a standalone demonstration.

The original source must be used carefully to recover missing architectural behavior, not blindly copied into a public repository.

The proper public demo needs generalized configuration, safe examples and a clear statement of which external dependencies have been replaced, modeled or omitted.

That work is separate from this retrospective.

The historical framework was built for a particular organization.

The demonstration needs to make sense outside that organization.

Those are different engineering requirements.

## Finding 17 — The Other Historical Risks

The wider original tree also contains runtime installation of PowerShell tooling, substantial configuration passed through pipeline variables, database-copy operations, and cross-pipeline dependencies.

Those raise the usual questions about pinned tooling, supply-chain reproducibility, logging and secret boundaries, and recoverability of state-changing operations.

They are source-level concerns, not a record of incidents.

The deployment framework was useful because it could perform substantial operations.

A framework capable of performing substantial operations is also capable of performing substantial incorrect operations.

A fact that apparently remains relevant even after the invention of artificial intelligence.

---

# The Architectural Verdict

| Area | Retrospective assessment |
|---|---|
| Consumer abstraction | Strong architectural objective and substantial implementation |
| Separation of responsibilities | Coherent across application, infrastructure and operational workloads |
| Template composition | Extensive |
| Convention-based configuration | Effective internally, with portability costs |
| Dogfooding | Central to the project's origin, according to my recollection |
| Artifact-based promotion | Sound principle, with environment-specific transformations |
| Environment orchestration | Sophisticated but inconsistent in edge cases |
| Primary/secondary delivery | Implemented for relevant workload families |
| Infrastructure/application separation | A meaningful strength |
| Quality and change-management integration | Substantial, with implementation weaknesses |
| Extensibility | Hooks and workload-specific parameters |
| Automated framework regression verification | Not evidenced in the retained repository |
| Deployment safety | Real areas for improvement |
| Reproducibility | Partial; mutable references and dynamic dependencies matter |
| Documentation | Extensive, with historical drift |
| Collaborative maintenance | Demonstrated by commits, branches, merges and changelogs |
| Scope of company-wide adoption | Approximately 430 projects, based on my recollection |
| Need for this kind of abstraction | Considerably stronger than FizzBuzz |

This is not an assertion that every pipeline worked under every configuration.

I couldn't establish that from a Git archive, and I would be suspicious of anybody claiming otherwise.

What I can establish is that the original architecture had a coherent purpose, the code evolved substantially, other developers contributed to it, and the surviving framework contains both genuinely valuable engineering and genuine defects.

Which, rather inconveniently for some of the discussions surrounding AI-generated software, is also what manually written software looks like.

---

# Lucifer Reviews the Organizational Opportunity

Lucifer has been listening to this story.

He is deeply concerned.

**Lucifer:** So you were hired as a team lead?

**Me:** Yes.

**Lucifer:** And during probation you were taking too long?

**Me:** Apparently.

**Lucifer:** What were you doing?

**Me:** Automating the deployment of the software we were building.

**Lucifer:** Why?

**Me:** Because I wasn't going to deploy it manually.

**Lucifer:** And management saw your demonstration?

**Me:** Yes.

**Lucifer:** And then you spent a year and a half building a framework used across hundreds of projects?

**Me:** That's how I remember it.

**Lucifer:** How much did you charge the other teams?

**Me:** Nothing. It was my job.

**Lucifer:** Did you at least establish an enterprise subscription?

**Me:** No.

**Lucifer:** Per-template licensing?

**Me:** No.

**Lucifer:** Premium access to YAML?

**Me:** No.

*Lucifer stares into the distance.*

**Lucifer:** I cannot fucking work with these people.

Naturally, he proposes a commercial restructuring.

| Subscription | Features |
|---|---|
| Community | Build one application |
| Professional | Build and test |
| Enterprise | Deployment to several environments |
| Enterprise Plus | Production means production, not preproduction |
| Premium Support | The slot swap checks whether it actually succeeded |
| Regulatory Compliance | The change request is completed after the change |
| Temporal Security | Temporary access expires before the next decade |
| Corporate Transformation | Replace the graphical pipelines with a graphical interface that generates YAML |
| Strategic Transformation | Replace that interface with an AI that generates YAML |
| Executive Edition | A dashboard explaining how much time everybody is saving |

The framework will be rebranded as a strategic digital transformation platform.

A CEO will be appointed.

The CEO will receive stock options.

The A-Team will receive a pizza party.

B.A. Baracus is looking at the proposed pizza budget with considerable suspicion.

Murdock is already trying to deploy the pizza.

Hannibal would like the pizza to be declared in a configuration file.

---

# Discount Store Marcus Aurelius Considers the Build Agent

> The obstacle is not the deployment. The obstacle is the man's attachment to the graphical interface.

— Discount Store Marcus Aurelius, *Meditations on Continuous Delivery*, Book VII

I could not control when an organization chose to adopt DevOps.

I could not control whether someone preferred to configure a pipeline through a graphical interface.

I could control how I built and deployed my own applications.

So I did that.

The framework developed from there.

Marcus particularly enjoys the fact that the A-Team began by using its own templates.

> Do not prescribe a deployment process to another man until you have endured the process yourself.

A reasonable principle.

Unfortunately, Marcus is experiencing some difficulty with the change-management predicate.

If the completion task is excluded when completion is requested, what is the nature of completion?

Is completion a property of the task, a judgment made by the pipeline, or an administrative fiction?

Marcus advises that we concern ourselves with what is within our control.

The software engineer advises that we invert the fucking condition.

Both proposals have been referred to the governance committee.

---

# Alan Shore for the Defence

Ladies and gentlemen of the jury, my client stands accused of taking too long during his probation period.

The prosecution has presented evidence that he refused to accept the established team designation, introduced YAML deployment configuration, developed reusable template interfaces, and subsequently participated in the development of an extensive internal software delivery framework.

Furthermore, the prosecution has presented an archive containing 922 commits reachable from the retained master branch.

Twenty-five stage-template entry points.

Twenty-four changelogs.

A regrettable number of conditional expressions.

And a storage-access expiry date that appears to have been selected by a man who believed the future was a distant and largely theoretical phenomenon.

We do not dispute the evidence.

We do, however, object to the characterization of the original demonstration as an eighteen-month probation exercise.

My client demonstrated the deployment of the team's starter applications through configuration.

The broader framework was developed afterward.

Other engineers contributed.

The team used the templates for its own applications.

The organization expanded its use of the approach.

That is the history being presented to the court.

My client did not enter the company with a master plan to reorganize hundreds of projects.

He simply didn't want to manually configure his own deployments.

I concede that this is precisely the sort of behavior that had previously resulted in an enterprise FizzBuzz application.

But this time the problem genuinely required reusable infrastructure.

The defendant is entitled to have made mistakes in the implementation without being accused of having made a mistake by implementing it in the first place.

As for his insistence that the Load and Performance team be called the A-Team, I would remind the jury that the team went wherever engineering assistance was needed.

The name was a remarkably economical description of the actual operating model.

Had management formally commissioned a consultant to establish that description, they might still be discussing the preliminary findings.

I rest my fucking case.

---

# The Seven-Thousand-Euro Spreadsheet

There is a final piece of this organizational absurdity.

As I remember it, after my time there and the work I had been involved in, the company was unwilling to offer the additional seven thousand euros a year that would have retained me.

There is no payroll spreadsheet or independently verified calculation in the source archive. This is my recollection of the employment discussion, not a financial audit.

I find the juxtaposition entertaining.

The organization had apparently been willing to undertake a substantial transformation in how software was delivered.

But seven thousand euros a year was another matter.

Perhaps we should have defined the requested salary adjustment in YAML.

```yaml
# Entirely fictional recruitment configuration.
parameters:
  retainHannibal: true
  annualAdjustmentEUR: 7000
  createCRQ: true
```

Unfortunately, the request might have been marked completed before anyone had approved it.

I don't need to turn this into a financial argument. The work happened. The repository exists. People contributed. The organization made its decisions.

I made mine.

And years later I can open a Git archive and spend an extremely entertaining afternoon examining what we built.

I rather prefer that part of the story.

---

# What I Actually Think About the Framework

The previous exhibits were things I built for interviews or relatively small demonstrations.

This was different.

It solved a real engineering problem.

A large organization has to build and deploy many different kinds of software. There are common requirements, different applications, multiple environments, shared infrastructure, change-management practices and operational responsibilities.

A reusable framework makes it possible to concentrate much of that complexity in one maintained body of software.

It also creates a responsibility to maintain that framework carefully.

The archive contains evidence of both.

I can see the design decisions. I can see the initial simplicity. I can see how the scope expanded. I can see other developers' contributions. I can see the attempts to consolidate and improve shared behavior.

I can see the mistakes.

I can see things I would implement differently today.

And I am genuinely pleased with it.

Not because it was perfect.

Not because I had planned every stage of its eventual development from the beginning.

Not because I was trying to establish that I was an exceptional engineer.

I was building software in the way I understood software should be built.

My team needed to deploy applications.

So I made the deployment declarative.

We used it.

Other people saw its value.

We expanded it.

Other developers helped build it.

The organization ended up with a substantial body of reusable infrastructure.

And the funny thing is that the original impulse was essentially the same one I had in 2007.

Describe the process.

Version the description.

Let the machine do the work.

Twelve years later, I was still doing the same thing.

Different tools.

Same engineering principle.

## Software Is Not a Finished Monument

It would be ridiculous to evaluate the historical framework as though the last retained commit represented the last possible improvement anybody could ever make.

There was unfinished work on a feature branch.

There were architectural decisions that had evolved over time.

There were defects that contemporary tooling could help identify.

There were operational assumptions that made sense inside one company but don't necessarily belong in a reusable public demonstration.

That's software.

I could improve the deployment graph.

I could improve the change-management integration.

I could establish better configuration boundaries, immutable artifact references, reproducible tooling, explicit validation and regression tests.

I could do those things today.

That doesn't mean the original architecture has ceased to be interesting.

A design doesn't become worthless simply because somebody can imagine a better implementation later.

If that were the standard, we would be throwing away most of the history of computing.

And then, presumably, building another system to automate the disposal.

## Before AI, There Was the A-Team

Looking back at these projects, one thing is increasingly clear.

I didn't need AI to do this.

I didn't need AI to put FizzBuzz into separate projects.

I didn't need AI to give a rock an inheritance hierarchy.

I didn't need AI to build two independently deployable applications for fifteen patients.

And the A-Team didn't need AI to develop the Ultimate Pipeline.

There were human developers, documentation, source control, build systems, trial and error, practical requirements and the occasional enthusiastic disagreement about what the team should be called.

There was also a good deal of collective experience.

AI makes this retrospective extraordinary because I can now use a contemporary system to review historical code, reconstruct timelines and identify defects that I may never have noticed.

It is a different kind of opportunity from having an AI build the software in the first place.

The archive is already there.

The code already existed.

The work already happened.

The decisions were made by human beings.

And now I get to look at it all again.

That is tremendous.

## The A-Team Went Wherever It Was Needed

I still like the name.

Not because we had planned to embody a television show.

Not because somebody had written a presentation about cross-functional excellence.

Because, as it happened, it described the team.

Baracus knew his domain and the load-testing work.

Murdock went on to lead the team.

I worked on the engineering infrastructure and whatever technical problems needed addressing.

The wider engineering organization contributed to the framework.

And the A-Team's own applications were the original reason the templates existed.

The starter applications will get their own investigation. There is considerably more historical software to examine before I can tell that part of the story properly.

For now, the Ultimate Pipeline has earned its own exhibit.

From nine files to twenty-five template entry points.

From deploying our own applications to helping standardize software delivery across an entire division.

From CruiseControl.NET, NAnt and XML to Azure DevOps and YAML.

And all because I was apparently taking too fucking long.

**I love it when a plan comes together.**

Even when the plan begins with:

**Why the fuck are we clicking things?**

---

*Review scope: The 2026 retrospective examined the retained original Git history and selected implementation paths, together with the public export at commit `1c7506697d7b4ef4e267cd4a3d8830fe6d6ee0ef`. Original-tree counts were independently recomputed from the retained master snapshot. Earlier approximate counts for example files and the December 2020 tree have been corrected. The original archive is not distributed with this article. The historical adoption scale, employment chronology, team story and salary discussion are personal recollections. No original pipelines were executed, no live company infrastructure was contacted and no original configuration or credentials are reproduced.*

*The starter applications are a separate future exhibit.*

*The public demonstration is not yet a complete generalized reconstruction.*

*The Ultimate Pipeline remains a historical artifact of collaborative human engineering.*

*The beer-based support agreement has not been renegotiated.*

*The A-Team is unavailable for another meeting about its name.*
