---
title: "Emergent Architecture and the Master Plan I Never Wrote"
description: "A tour of the architecture that emerged across 47 projects and local initiatives, with six diagrams, an old save, and a review by Lucifer and Discount Store Marcus."
slug: emergent-architecture-and-the-master-plan-i-never-wrote
authors:
  - subzerodev
date: 2026-12-09T21:51:00Z
tags:
  - architecture
  - development
  - projects-as-code
---

I asked for a map of my projects because I was losing track of what was what. I had a practical question. Which repository do I open when I want to change something?

*Here for the story? Read [I Asked What Was in the Shed. Apparently, I’m the Mayor.](https://blog.subzerodev.com/i-asked-what-was-in-the-shed/)*

<!-- truncate -->

The answer came back with **47 projects and local initiatives, six diagrams, and an identity provider.**

I read the whole thing. My first thought was, *this is fucking absurd*. Whoever designed this took the whole thing very seriously. My second thought was that I was apparently going to have to explain myself.

I remember making decisions. An updater should be reusable. A campaign should have a home of its own. If I have to set up one more Cloudflare tunnel by hand, I am going to make the machine do it. Each decision made sense from where I was standing. The portfolio-wide architecture and design showed up later, in a document I requested because I couldn’t remember where everything was.

An architecture review of this thing would require two people. Lucifer, because someone should enjoy the proceedings. And Discount Store Marcus, because someone should look at the diagram and ask who’s going to carry it home.

## I Wanted to Make a Game

GameEngine runs the rules and makes it possible to replay what happened. Adventures owns the browser experience and the player’s saves. Adventures.Content publishes the campaigns. ServiceContract turns parts of the engine’s model into schemas other processes can use. Platform’s Game Service is another engine consumer. GameOfLife pins the engine. SunTrap has plans for it. HollowMoon is its own Windows game, and the engine has an adaptation of one of its campaigns.

These are all intelligible things to do. Read them back to yourself in one breath and you’ll understand why I needed six diagrams.

```mermaid
flowchart TD
    Adventures["Adventures"] -->|"Campaign JSON"| Content["Adventures.Content"]
    Adventures -->|"Submodule"| Engine["GameEngine"]
    Adventures -->|"Vendored schema"| Contract["ServiceContract"]
    Content -->|"Submodule"| Engine
    Content -->|"Schema submodule"| Contract
    Hosted["Platform Game Service"] -->|"Vendored engine"| Engine
    Hosted -->|"Vendored schema"| Contract
    Contract -->|"Schema generation"| Engine
    Life["GameOfLife"] -->|"Submodule"| Engine
    Sun -.->|"Planned integration"| Engine
    Engine -.->|"Adapts Wick Coast"| Moon["HollowMoon desktop"]
```

> **Lucifer**
>
> Darling, ordinary people decide what happens in the dungeon. You decided what happens when someone reloads the dungeon three releases later.

That is exactly the kind of question that sounds silly until somebody has a save they care about.

## The Dungeon Has an Identity Provider

A browser player goes through the Adventures edge to an API that embeds its own engine. A session API client takes a separate path through the Game API edge to Platform’s Game Service. Keycloak handles sign-in for Adventures and Dashboard. The Game API edge trusts pinned realm keys for token verification.

The atlas even caught Adventures and the hosted Game Service carrying different ServiceContract versions. Perfectly plausible for two separate consumers. To find out what I can safely change, I’d still trust a run with a real campaign and an old save over my confidence while looking at the arrows.

```mermaid
flowchart TD
    Browser["Adventures browser"] --> Pass["Adventures edge"]
    Pass --> App["Adventures API"]
    App -->|"Member sign-in"| IDP["Keycloak"]
    App -->|"Campaign feed"| Feed["Adventures.Content"]
    CLI["Game API clients"] --> Term["Game API edge"]
    Term -->|"Signed assertion"| Service["Platform Game Service"]
    Term -.->|"Pinned realm keys"| IDP
    Dashboard["Dashboard"] -->|"Operator sign-in"| IDP
```

> **Discount Store Marcus**
>
> You have control over your actions. The release manager will need the exact revision.

## The Same Updater Ships a Broom and a Gothic Nightmare

Cleaner, HotCorners, HollowMoon, and Media all use the shared updater and licensing client. FileManager uses the updater and some of the Platform packages. HollowMoon can run an open beta with activation disabled. The same piece of software can ship an update to a disk cleaner and to a game where the problems are considerably less amenable to disk cleanup.

I like this part of the design. HollowMoon gets to decide when players need a license. The updater gets to spend its entire life thinking about updates. I would happily give both of them that job again.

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
    FileManager -.->|"Planned package provider"| WinGet["WinGet"]
```

> **Lucifer**
>
> I do admire the range. One minute you’re sweeping out temporary files. The next you’re distributing a gothic curse. Same update feed machinery. That’s professionalism.

## I Built a Dashboard to Tell Me What I’d Built

There is a site, a reusable landing-page package, a portfolio UI, and a private Dashboard. Dashboard pulls evidence from Notes and GitHub so I can see what’s going on. Journal has its own integration with GitService. MemoryKit has a planned role in the Notes setup.

I find it especially funny that the software I built to keep track of the other software occupies part of the map I needed to keep track of the software.

```mermaid
flowchart TD
    Site["SubZeroDev.com"] --> Landing["LandingPage"]
    Site --> Data["Data.Json"]
    Engine["GameEngine"] --> Landing
    Engine --> Data
    Landing --> Data
    Dashboard["Dashboard"] --> Portfolio["Portfolio UI"]
    Portfolio --> Data
    Dashboard -->|"Evidence import"| Notes["Notes"]
    Dashboard -->|"Vendored collector"| Plugin["Plugins.GitHub"]
    Memory["MemoryKit"] -.->|"Planned cutover"| Notes
    Journal["Journal"] -->|"Console integration"| GitService["GitService"]
```

> **Discount Store Marcus**
>
> Examine your life. If the examination requires PostgreSQL, back up PostgreSQL.

## I Automated the Thing I Was Tired of Doing

One app needs a build and a deployment. Several apps need enough of the same steps that you start pulling them out. Now there are reusable GitHub Actions, self-hosted runners for selected jobs, an OpenTofu module for Cloudflare and Portainer, and Uptime can send a webhook to DockerWatchDog.

Every piece has a sensible explanation. Collectively, I’ve arranged for my computers to call each other when one of them is having a difficult evening.

```mermaid
flowchart TD
    CI["App CI workflows"] --> Templates["GitHub Actions templates"]
    CI -.->|"Selected jobs"| Runners["Self-hosted runners"]
    Runners -->|"Linux base image"| BuildAgent["Docker-BuildAgent"]
    Deploy["App deploy roots"] --> Infra["OpenTofu Infra module"]
    Infra -->|"Deploy workflow"| Templates
    Infra --> Cloudflare["Cloudflare Tunnel and DNS"]
    Infra --> Portainer["Portainer Git stacks"]
    Uptime -->|"Monitor webhooks"| Watchdog["DockerWatchDog"]
```

The maintenance bill comes due when you touch something shared. A decent updater change now deserves a real upgrade test, from an installed release to the next signed build. You can have a green pipeline and still find out something new when you click **Update**. The person finding out should probably be me.

## The Tools for Building the Tools

Workspace sets up machines and hands off repository provisioning. AgentKit describes how work goes from an idea to a reviewed change, and there’s a little proof project that exercises that process. The GitHub collector implements a plugin contract. Architecture holds the Automator design, which would use that contract.

I appear to have developed infrastructure for the process by which I develop infrastructure.

```mermaid
flowchart TD
    Workspace["Workspace"] -->|"Project setup"| GitHub["GitHub provisioning"]
    Workspace -->|"Docs template"| Docs["Docusaurus template"]
    Proof["AgentKit execution proof"] -->|"Exercises workflow"| AgentKit["AgentKit"]
    Collector["GitHub collector"] -->|"Implements"| Contract["PluginContract"]
    Architecture["Architecture"] -.->|"Design"| Automator["Automator spec"]
    Automator -.->|"Planned plugin protocol"| Contract
```

> **Lucifer**
>
> You could have stopped after writing the collector. You wrote down how future collectors should introduce themselves.

And this is the part I keep coming back to. I can look at the atlas now and see decisions I’d defend in an architecture review. I can also see two checkouts of HollowMoon pointing at two different origins. Both belong in the story. You can get the boundary between a campaign and its runtime right and still sit there wondering which fucking folder to open.

I’m glad I asked for the map. I can finally see what I built. I can also see the shape of the work ahead. The first thing I want to do with this beautiful, ridiculous architecture is load somebody’s old save in Adventures and see if the damn thing still plays.

> **Discount Store Marcus**
>
> Bring the old save.
>
> **Lucifer**
>
> Oh, good. I was worried we were going to draw a seventh diagram.
