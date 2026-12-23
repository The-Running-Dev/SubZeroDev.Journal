---
title: "Emergent Architecture and the Master Plan I Never Wrote — Project Atlas V2"
description: "An updated tour of the architecture that emerged across my projects, with eight diagrams, an old save, and a review by Lucifer and Discount Store Marcus."
slug: emergent-architecture-and-the-master-plan-i-never-wrote-v2
authors:
  - subzerodev
date: 2026-12-23T17:30:41Z
tags:
  - architecture
  - development
  - projects-as-code
---

*December 23, 2026 — Project Atlas V2. This is a separate follow-up to the [original December 9 article](https://blog.subzerodev.com/emergent-architecture-and-the-master-plan-i-never-wrote/).*

I asked for a map of my projects because I was losing track of what was what. I had a practical question. Which repository do I open when I want to change something?

<!-- truncate -->

*Here for the story? Read [I Asked What Was in the Shed. Apparently, I'm the Mayor.](https://blog.subzerodev.com/i-asked-what-was-in-the-shed/)*

The answer came back with **47 projects and local initiatives, six diagrams, and an identity provider.**

I read the whole thing. My first thought was, *this is fucking absurd*. Whoever designed this took the whole thing very seriously. My second thought was that I was apparently going to have to explain myself.

I remember making decisions. An updater should be reusable. A campaign should have a home of its own. If I have to set up one more Cloudflare tunnel by hand, I am going to make the machine do it.

Each decision made sense from where I was standing. The portfolio-wide architecture and design showed up later, in a document I requested because I couldn't remember where everything was.

An architecture review of this thing would require two people. Lucifer, because someone should enjoy the proceedings. And Discount Store Marcus, because someone should look at the diagram and ask who's going to carry it home.

Two weeks later, I went back through the projects, the repositories, the documentation, and the work that had happened since the first atlas.

A broader GitHub inventory identified 64 repositories. That's a different measurement from the original 47 local projects and initiatives: it includes release repositories, design repositories, infrastructure, and disposable test projects. I haven't built 17 additional finished products in two weeks.

Even so, the map needed updating.

Apparently, keeping track of the things I build is becoming an engineering discipline of its own.

---

## 1. I Wanted to Make a Game

GameEngine runs the rules and makes it possible to replay what happened. Adventures owns the browser experience and the player's saves. Adventures.Content publishes the campaigns. ServiceContract turns parts of the engine's model into schemas other processes can use. Platform's Game Service is another engine consumer.

GameOfLife pins the engine. SunTrap has plans for it. HollowMoon is its own Windows game, and the engine has an adaptation of one of its campaigns.

These are all intelligible things to do. Read them back to yourself in one breath and you'll understand why I needed six diagrams.

Since the original atlas, the development of Studio has made another part of the ecosystem much more apparent.

[Studio](https://github.com/The-Running-Dev/SubZeroDev.Studio) is a desktop application for creating and editing campaigns, balancing them, and working with the engine's content models. It includes visual authoring tools and AI-assisted authoring capabilities.

I can now look at the ecosystem and identify a distinction between the software that creates a game, the software that runs a game, the infrastructure that publishes a game, and the application through which somebody plays it.

I had originally been curious about the mechanics of an old computer game.

Somehow, I now have opinions about the distribution and authoring lifecycle of games that haven't been written yet.

```mermaid
flowchart TD
    Studio["Studio — campaign authoring"] -->|"Uses engine models and validation"| Engine["GameEngine"]
    Studio -->|"Creates and edits campaign files"| Campaign["Campaign documents"]

    Campaign -->|"Authored content"| Content["Adventures.Content"]
    Content -->|"Campaign JSON"| Adventures["Adventures"]

    Adventures -->|"Embedded engine"| Engine
    Adventures -->|"Vendored schemas"| Contract["ServiceContract"]

    Content -->|"Submodule"| Engine
    Content -->|"Schema validation"| Contract

    Hosted["Platform Game Service"] -->|"Vendored engine"| Engine
    Hosted -->|"Vendored schemas"| Contract

    Contract -->|"Schema generation"| Engine

    Life["GameOfLife"] -->|"Pinned engine"| Engine
    Sun["SunTrap"] -.->|"Planned integration"| Engine

    Engine -.->|"Adapts campaign content"| Moon["HollowMoon desktop"]
```

> **Lucifer**
>
> Darling, ordinary people decide what happens in the dungeon. You decided what happens when someone reloads the dungeon three releases later.

That is exactly the kind of question that sounds silly until somebody has a save they care about.

The current engine package is at version 0.19.6 in the inspected repository. The hosted Game Service now references that engine version alongside a newer ServiceContract. The various consumers still have their own integration and release lifecycles.

A version in a package manifest doesn't tell me that every deployment is running it. Neither does a diagram. That's why I still need the old save.

And while all this was going on, I also developed Project Air, a separate arcade basketball game with its own rendering, animation, physics, replay and control systems.

Project Air isn't part of GameEngine's dependency graph. Not everything I build needs to be attached to everything else.

I do occasionally exercise restraint.

---

## 2. The Dungeon Has an Identity Provider

A browser player goes through the Adventures edge to an API that embeds its own engine. A session API client takes a separate path through the Game API edge to Platform's Game Service.

Keycloak handles sign-in for Adventures and Dashboard. The Game API edge trusts configured realm signing keys for token verification.

The original atlas caught Adventures and the hosted Game Service carrying different ServiceContract versions. Perfectly plausible for two separate consumers.

The work since then has gone further into account admission, invitations, recovery, authorization, administrative operations, and the relationship between a player's identity and the state they own.

This is the fascinating thing about developing a game application that has to operate as an application.

At some point, I stopped spending all my time thinking about what happens inside the dungeon and started spending considerable time thinking about who is allowed into it.

```mermaid
flowchart TD
    Player["Adventures browser"] --> AdventureEdge["Adventures edge"]
    AdventureEdge --> AdventureAPI["Adventures API"]

    AdventureAPI -->|"Member sign-in"| Identity["Keycloak"]
    AdventureAPI -->|"Campaign feed"| Content["Adventures.Content"]
    AdventureAPI -->|"Embedded execution"| Engine["GameEngine"]
    AdventureAPI -->|"Player progress and saves"| PlayerState["Player-owned state"]

    CLI["Game API clients"] --> GameEdge["Game API edge"]
    GameEdge -->|"Signed assertion"| GameService["Platform Game Service"]

    GameEdge -.->|"Realm signing-key trust"| Identity
    GameService -->|"Embedded execution"| Engine
    GameService -->|"Owned sessions"| SessionState["Session persistence"]

    Dashboard["Dashboard"] -->|"Operator sign-in"| Identity
```

> **Discount Store Marcus**
>
> You have control over your actions. The release manager will need the exact revision.

Quite.

The diagram explains the separation of responsibilities. A real campaign, an authenticated session, an existing save, and an attempted operation by the wrong user explain whether the separation actually works.

---

## 3. The Same Updater Ships a Broom and a Gothic Nightmare

Cleaner, HotCorners, HollowMoon, and Media all reference the shared updater and licensing client. FileManager uses the updater and some of the Platform packages.

HollowMoon can run an open beta with activation disabled. The same piece of software can ship an update to a disk cleaner and to a game where the problems are considerably less amenable to disk cleanup.

I like this part of the design. HollowMoon gets to decide when players need a license. The updater gets to spend its entire life thinking about updates. I would happily give both of them that job again.

Then there's FileManager, a Windows file manager with desktop and browser interfaces backed by an authorized host.

And WindowManager, an extensible Windows desktop environment with themes, plugins, layouts, and the ability to coexist with or replace Explorer.

One of these applications helps me find my files.

The other can replace the software I normally use to find them.

Both are applications I started developing because I wanted something different from the tools I was already using.

```mermaid
flowchart TD
    Cleaner["Cleaner"] --> Update["Platform.Updater"]
    Cleaner --> License["Licensing client"]

    HotCorners["HotCorners"] --> Update
    HotCorners --> License

    Moon["HollowMoon"] --> Update
    Moon --> License

    Media["Media"] --> Update
    Media --> License

    FileManager["FileManager"] --> Update
    FileManager -->|"Hosting and identity"| Platform["Platform packages"]

    FileManager -.->|"Planned package-provider integration"| WinGet["WinGet library"]

    License -->|"Activation and verification"| Authority["Licensing authority"]

    FileManager -->|"Shared operation contracts"| FileHost["Authorized file-operation host"]
    Desktop["Desktop client"] --> FileHost
    Browser["Browser client"] --> FileHost

    WindowManager["WindowManager"] -->|"Manages desktop and shell lifecycle"| Windows["Windows desktop environment"]
```

> **Lucifer**
>
> I do admire the range. One minute you're sweeping out temporary files. The next you're distributing a gothic curse. Same update feed machinery. That's professionalism.

There is also a much less glamorous consequence of sharing these components.

A mistake in one update mechanism can now affect multiple applications. A licensing change can have consequences beyond the project in which I made it. An improvement to a common library has to preserve the expectations of its existing consumers.

Reuse gives me leverage.

It also gives my mistakes a distribution network.

---

## 4. I Built a Dashboard to Tell Me What I'd Built

There is a site, a reusable landing-page package, a portfolio UI, and a private Dashboard. Dashboard pulls evidence from Notes and GitHub so I can see what's going on. Journal has its own integration with GitService. MemoryKit has a planned role in the Notes setup.

I find it especially funny that the software I built to keep track of the other software occupies part of the map I needed to keep track of the software.

Since the original atlas, the public-facing side of this architecture has grown considerably.

I separated the CV, project information, portfolio content and investor presentation into structured data. The website and portfolio can consume that data without each becoming its own independent source of information.

I also developed [Masthead](https://github.com/The-Running-Dev/SubZeroDev.Platform.UI.Masthead), a reusable site header with navigation, theme integration, and accessibility verification.

I could, of course, have copied the same header into several websites.

And then changed it in several websites.

And then discovered, six weeks later, that several websites had slightly different versions of my supposedly identical header.

I've been developing software professionally for more than two decades. I already know how that particularly exciting story ends.

```mermaid
flowchart TD
    Data["Data repository"] -->|"Publishes validated JSON"| Feed["Structured content feeds"]

    Site["SubZeroDev.com"] -->|"Consumes pitch deck"| Feed
    Portfolio["Portfolio website"] -->|"Consumes CV and project data"| Feed

    Site --> Landing["LandingPage"]
    Site --> Loader["Data.Json"]
    Site --> Masthead["Masthead"]

    Landing --> Loader
    Portfolio --> Masthead

    Journal["Journal"] -->|"Pinned documentation image"| Template["Docs-Template"]
    Template --> Masthead
    Template --> Loader

    Dashboard["Dashboard"] --> PortfolioUI["Portfolio UI"]
    PortfolioUI --> Loader

    Dashboard -->|"Evidence import"| Notes["Notes"]
    Dashboard -->|"Vendored collector"| Plugin["Plugins.GitHub"]

    Journal -->|"Controlled repository integration"| GitService["GitService"]

    Memory["MemoryKit"] -.->|"Planned Notes cutover"| Notes
```

> **Discount Store Marcus**
>
> Examine your life. If the examination requires PostgreSQL, back up PostgreSQL.

What interests me here is that the public websites, the private Dashboard, the structured project data, and the publishing infrastructure serve different purposes.

The website presents the work. The Dashboard helps me manage it. The Data repository owns structured content. The UI packages render it. Notes records investigations, decisions, briefs and evidence.

The Journal remains the place where I write about the absurdity of needing all of them.

---

## 5. I Automated the Thing I Was Tired of Doing

One app needs a build and a deployment. Several apps need enough of the same steps that you start pulling them out.

Now there are reusable GitHub Actions, self-hosted runners for selected jobs, an OpenTofu module for Cloudflare and Portainer, and Uptime can send a webhook to DockerWatchDog.

Every piece has a sensible explanation.

Collectively, I've arranged for my computers to call each other when one of them is having a difficult evening.

The repository infrastructure has also become increasingly centralized. Common repository settings, branch protection, required checks and artifact policies can be defined through shared infrastructure rather than manually configured in every repository.

Build pipelines can reuse common workflows. Projects retain their own requirements and exceptions, but I don't want every project to independently invent the process of building, testing, publishing and retaining its artifacts.

I've already done that professionally, at a scale of hundreds of projects.

I have absolutely no desire to spend my remaining years clicking the same fucking checkboxes in GitHub.

```mermaid
flowchart TD
    Governance["GitHub repository governance"] -->|"Repository settings and rulesets"| Repos["Project repositories"]
    Governance -->|"Artifact retention policy"| CI["Application CI"]

    Repos --> CI

    CI --> Templates["GitHub Actions templates"]
    CI -.->|"Eligible jobs"| Runners["Self-hosted runners"]

    Runners -->|"Linux build image"| BuildAgent["Docker-BuildAgent"]

    Deploy["Application deployment roots"] --> Infra["Shared OpenTofu infrastructure"]

    Infra -->|"Reusable deployment workflows"| Templates
    Infra --> Cloudflare["Cloudflare tunnel and DNS"]
    Infra --> Portainer["Portainer stacks"]

    Uptime["Uptime monitoring"] -->|"Monitor webhooks"| Watchdog["DockerWatchDog"]

    Watchdog -->|"Health and recovery operations"| Containers["Application containers"]
```

The maintenance bill comes due when you touch something shared. A decent updater change now deserves a real upgrade test, from an installed release to the next signed build.

You can have a green pipeline and still find out something new when you click **Update**.

The person finding out should probably be me.

Which brings us to another piece of infrastructure I have apparently built.

---

## 6. The Tools for Building the Tools

Workspace sets up machines and hands off repository provisioning. AgentKit describes how work goes from an idea to a reviewed change, and there is a little proof project that exercises that process.

The GitHub collector implements a plugin contract. Architecture holds the Automator design, which would use that contract.

I appear to have developed infrastructure for the process by which I develop infrastructure.

The original atlas captured only part of this.

[AgentKit](https://github.com/The-Running-Dev/SubZeroDev.AgentKit) has become a substantial engineering workflow system. Briefs, designs, contracts, implementation slices, review findings, verification and the evidence required to determine whether work is done are maintained as project artifacts.

[MemoryKit](https://github.com/The-Running-Dev/SubZeroDev.MemoryKit) addresses another problem: an AI conversation is not a particularly good substitute for project memory. AgentKit already has integrations for exploring and selecting relevant records through MemoryKit.

[GitService](https://github.com/The-Running-Dev/SubZeroDev.GitService) provides agents with repository operations inside defined authorization boundaries.

[SkyNetHR](https://github.com/The-Running-Dev/SubZeroDev.SkyNetHR) explores a different aspect of the problem: how multiple people could work with different agents for different purposes without having to reconstruct my entire development environment.

The plugin infrastructure is also more than a contract now. [PluginKit](https://github.com/AbsoluteZeroDev/SubZeroDev.PluginKit) implements reusable host and author capabilities around plugin discovery, validation, installation, policy and execution.

And I'm experimenting with local coding models for bounded implementation tasks, with stronger models available when an attempt needs to be escalated.

I have been gradually separating the intelligence required to make an engineering decision from the machinery required to carry it out.

```mermaid
flowchart TD
    Workspace["Workspace"] -->|"Prepares environments"| AgentKit["AgentKit"]
    Workspace -->|"Project provisioning"| GitHub["GitHub governance"]
    Workspace -->|"Documentation foundation"| Docs["Docs-Template"]

    Proof["AgentKit execution proof"] -->|"Exercises lifecycle"| AgentKit

    AgentKit -->|"Browse and select context"| Memory["MemoryKit"]
    AgentKit -->|"Bounded implementation attempts"| Local["Local coding models"]

    Local -->|"Candidate changes"| Review["Independent review"]
    Review -->|"Accepted result or escalation"| AgentKit

    SkyNet["SkyNetHR"] -->|"Coordinates operator sessions"| Providers["Agent provider adapters"]

    GitService["GitService"] -->|"Authorized Git operations"| Repos["Declared repositories"]
    Journal["Journal integration"] --> GitService

    Collector["Plugins.GitHub"] -->|"Implements"| Contract["PluginContract"]
    PluginKit["PluginKit"] -->|"Reusable implementation"| Contract

    Architecture["Architecture"] -.->|"Planned design"| Automator["Automator"]
    Automator -.->|"Planned plugin protocol"| Contract
```

The solid relationships represent implemented capabilities or dependencies. The dotted lines represent plans. Several of the systems remain under development; this is not a claim that every possible integration or deployment has been completed.

> **Lucifer**
>
> You could have stopped after writing the collector. You wrote down how future collectors should introduce themselves.

The funny thing is that I haven't built these tools because I decided to build an AI engineering platform.

I've built them because I keep encountering problems while developing software with AI.

Agents forget things.

They misunderstand requirements.

They enthusiastically solve problems I didn't ask them to solve.

They produce reviews of things that don't exist.

They need access to information without necessarily needing access to everything else.

They can spend considerably more time thinking about how to perform an established operation than it takes the operation to execute.

Every time I encounter one of these problems, I examine the process and occasionally decide that the answer is more software.

This is apparently what happens when a software engineer discovers a new way to develop software.

For the longer explanation, see [The Agentic Team Is the System](https://blog.subzerodev.com/the-agentic-team-is-the-system/).

---

## 7. I Had to Test the Thing That Tests the Things

The original atlas mentioned CI/CD, reusable workflows and shared release machinery.

What it didn't adequately capture was the distinction between building software successfully and demonstrating that it behaves successfully in the environment in which somebody will actually use it.

Take WindowManager.

It's relatively easy to demonstrate that I have built something capable of displaying a desktop, launching applications and managing windows.

The interesting questions begin when I replace Explorer.

What happens when the user signs out?

What happens on the next sign-in?

What happens if the replacement shell fails?

Can I restore Explorer?

Can I uninstall the software without leaving the machine in a state that makes someone deeply regret installing it?

Then there is FileManager. What happens during an upgrade while the application has work in progress? What happens when installation is interrupted?

These aren't particularly interesting questions when everything goes well.

They become extremely interesting when something doesn't.

So I developed a shared [Automation](https://github.com/The-Running-Dev/SubZeroDev.Automation) system for exercising these applications inside disposable Windows environments.

The separate [Automation.Acceptance](https://github.com/The-Running-Dev/SubZeroDev.Automation.Acceptance) repository qualifies the shared automation infrastructure itself.

Because apparently, after building software and then building software to test the software, I needed to establish that the software testing the software was actually testing the software.

```mermaid
flowchart TD
    Cleaner["Cleaner"] --> Candidate["Pinned application candidate"]
    FileManager["FileManager"] --> Candidate
    Moon["HollowMoon"] --> Candidate
    WindowManager["WindowManager"] --> Candidate

    Candidate --> Scenario["Application-owned acceptance scenario"]
    Scenario --> Workflow["Shared Automation workflow"]

    Independent["Automation.Acceptance"] -->|"Positive and negative controls"| Workflow

    Workflow --> Runner["Windows Hyper-V runner"]
    Runner --> Fixture["Disposable Windows VM"]

    Fixture --> Install["Install and launch"]
    Fixture --> Upgrade["Upgrade and recovery"]
    Fixture --> Uninstall["Uninstall and restore"]

    Install --> Evidence["Logs, screenshots and recorded verdicts"]
    Upgrade --> Evidence
    Uninstall --> Evidence

    Evidence --> Decision["Release and acceptance decision"]

    Physical["Physical-machine acceptance"] -->|"Separate evidence where required"| Decision
```

The December 12–14 [acceptance report](https://github.com/The-Running-Dev/SubZeroDev.Automation/blob/main/docs/acceptance-report-2026-12-12.md) records real installation, upgrade and recovery tests, including deliberate failures used to qualify the evidence collection.

WindowManager's subsequent r45 qualification passed all seventeen VM acceptance stages. Physical-machine acceptance remains a separate obligation, because passing a test in a virtual machine doesn't establish every aspect of behavior on actual hardware.

I rather like that distinction.

A machine passing a test is evidence.

A machine failing a test is also evidence.

A machine producing a screenshot that looks reassuring while the test hasn't actually established the thing I wanted to establish is a rather expensive desktop wallpaper.

This is where much of the engineering effort associated with my recent work has gone.

Not just into getting things to work, but into establishing what works, under which conditions, against which revision, and what happens when it stops working.

---

## 8. Apparently, There Is a Business in Here Somewhere

When I first requested the atlas, I was attempting to understand the technical relationships between the projects.

I've subsequently been looking at the same collection of work from a rather different perspective.

Not what depends on what, but what I might actually do with it.

I've been developing a consultancy plan, putting together an investor presentation, and examining the commercial possibilities of the software.

There are three broad opportunities.

The first is engineering consultancy: architecture, modernization, delivery infrastructure, technical leadership, and helping organizations establish more effective engineering processes.

That's the closest to what I've done professionally for much of my career.

The second is a product studio. I have desktop applications, development tools, automation systems, games and reusable software components. Some may have commercial potential independently. Others may be useful in developing products with partners.

The third is the GodComplex creation ecosystem. The engine, the authoring infrastructure, the content distribution mechanism and the player applications could become the foundations of something people other than me use to create, publish and experience interactive worlds.

They're three different opportunities, with different customers, requirements, risks and degrees of maturity.

They happen to share a considerable amount of technology.

```mermaid
flowchart TD
    Experience["Engineering experience and methodology"] --> Foundations["Shared engineering foundations"]

    Foundations --> Agent["Agentic engineering"]
    Foundations --> Delivery["Build, deployment and verification"]
    Foundations --> Runtime["Shared application capabilities"]

    Agent --> Products["Existing software and product initiatives"]
    Delivery --> Products
    Runtime --> Products

    Products --> Desktop["Desktop applications"]
    Products --> Developer["Developer tools"]
    Products --> Games["Games and interactive applications"]

    Experience -.->|"Prospective services"| Consultancy["Engineering consultancy"]
    Foundations -.->|"Reusable delivery capability"| Consultancy

    Desktop -.->|"Product opportunities"| Studio["Product studio"]
    Developer -.->|"Product opportunities"| Studio
    Games -.->|"Product opportunities"| Studio

    Games --> Engine["GodComplex engine"]
    Engine --> Authoring["Authoring and creation tools"]
    Engine --> Execution["Player and hosted execution"]

    Authoring -.->|"Platform opportunity"| Ecosystem["GodComplex creation ecosystem"]
    Execution -.->|"Platform opportunity"| Ecosystem

    Portfolio["Portfolio and pitch deck"] -->|"Present capabilities"| Consultancy
    Portfolio -->|"Present opportunities"| Studio
    Portfolio -->|"Present opportunities"| Ecosystem
```

This diagram is deliberately different from the others.

It isn't a dependency graph of deployed software. It is a map of relationships between capabilities I've developed and things I'm considering doing with those capabilities.

I haven't established a successful consultancy, a profitable product studio, or a commercially validated creation ecosystem simply by drawing arrows towards them.

That's a different problem.

And, somewhat inconveniently, it's a problem that cannot be entirely resolved by opening another repository.

The [SubZeroDev website](https://subzerodev.com/) and [portfolio](https://portfolio.subzerodev.com/) are a more structured attempt to present some of this work.

They, too, have required an apparently disproportionate amount of software.

---

## The Architecture I Remember Designing

The interesting thing about all eight diagrams is that I can account for the decisions.

I remember why I wanted the engine separated from the campaigns.

I remember why I wanted the application separated from the engine.

I remember why I wanted the updater separated from the applications.

I remember why I wanted shared build infrastructure.

I remember why conceptually identical data shouldn't live in four different websites.

I remember why I stopped relying on conversations as the authoritative source of engineering decisions.

I remember why I wanted someone else, or another model, to review the design before implementation.

I remember why I wanted to test a real installation instead of trusting a successful build.

I remember why I started questioning whether the people operating AI agents should need to understand all the infrastructure I had accumulated around them.

What I don't remember is sitting down and deciding to design the entire thing.

There was no meeting in which I outlined a six-month roadmap for a software engineering consultancy, a product studio, a game creation ecosystem, and an agentic engineering platform.

There was no architectural review board.

There was no committee.

There was a succession of problems, a considerable amount of curiosity, and my apparently incurable preference for finding out whether something can be done.

The architecture emerged from attempting to solve those problems.

A capability developed for one project became useful to another.

A repeated operation became a reusable tool.

A tool acquired a contract.

A contract acquired verification.

The verification acquired infrastructure.

And four weeks later, I would be using one of those capabilities to do something I hadn't considered when I first built it.

That particular form of contamination is something I find fascinating.

I don't need every project to become part of a grand ecosystem. Sometimes a game is a game, a utility is a utility, and an experiment is an experiment.

But when two apparently unrelated problems turn out to require the same capability, I like discovering that I have already built half of the solution.

---

## Bring the Old Save

And this is the part I keep coming back to.

I can look at the atlas now and see decisions I'd defend in an architecture review.

I can also see things that need additional testing, interfaces that have evolved independently, integrations that remain proposals, and occasionally two checkouts of the same project pointing at different origins.

Both belong in the story.

You can get the boundary between a campaign and its runtime right and still sit there wondering which fucking folder to open.

I'm glad I asked for the map.

I can finally see what I built. I can also see the shape of the work ahead.

The first thing I want to do with this beautiful, ridiculous architecture is still to load somebody's old save in Adventures and see if the damn thing still plays.

The original article ended with this exchange:

> **Discount Store Marcus**
>
> Bring the old save.
>
> **Lucifer**
>
> Oh, good. I was worried we were going to draw a seventh diagram.

Well, Lucifer.

It's been two weeks.

There are eight now.
