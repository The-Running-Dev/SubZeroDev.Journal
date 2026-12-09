---
title: "I Asked What Was in the Shed. Apparently, I’m the Mayor."
description: "Forty-seven projects, six diagrams, and one imaginary architecture review with Lucifer and Discount Store Marcus."
slug: i-asked-what-was-in-the-shed
authors:
  - subzerodev
date: 2026-12-09T21:52:00Z
tags:
  - absurd
  - lucifer
  - architecture
---

I asked for a map of my projects because I kept forgetting which folder to open.

*Want the geek version? Read [Emergent Architecture and the Master Plan I Never Wrote](https://blog.subzerodev.com/emergent-architecture-and-the-master-plan-i-never-wrote/).*

<!-- truncate -->

The answer came back with **47 projects and local initiatives, six diagrams, and an identity provider.**

I asked what was in the shed. Apparently, I’m the mayor.

I remember making these things. I remember wanting to play a game, clean a disk, ship an update, and go one fucking evening without configuring the same thing twice. I designed whatever was in front of me. While I was doing that, the pieces found each other, formed a government, and started issuing credentials.

The atlas made it look like somebody had chaired a series of very productive meetings. So I imagined the first one. Lucifer took the head of the table. Discount Store Marcus brought a folding chair from home because he’d seen the price of the ones in the lobby.

## One Game, Several Government Departments

I wanted to make a game. There’s now an engine that runs the world, a browser app where you play it, and a separate place where campaigns are written and published. Parts of it can be reused for another game. Parts of it argue, very precisely, about what shape the data is supposed to be.

A monster can bite you in the woods. Where the monster came from depends on which department you ask.

```mermaid
flowchart TD
    Adventures["Adventures"] -->|"Runs games with"| Engine["GameEngine"]
    Adventures -->|"Gets campaigns from"| Content["Adventures.Content"]
    Adventures -->|"Reads shared schemas"| Contract["ServiceContract"]
    Content -->|"Uses campaign schemas"| Contract
    Contract -->|"Generates schemas from"| Engine
    Hosted["Hosted Game Service"] --> Engine
    Life["GameOfLife"] --> Engine
    Sun["SunTrap"] -.->|"Planned"| Engine
```

> **Lucifer**
>
> Darling, you gave the dungeon a publishing department. I ran Hell for millennia and we wrote the screams in-house.

> **Discount Store Marcus**
>
> The wise man asks what he can control. In this case, he can control the skeleton. For the rights to its backstory, he has to open another repository.

## The Dungeon Has a Reception Desk

The browser game has a front door. The separate Game API has another front door. The Dashboard has a sign-in too. Some of them use the same identity provider.

This is how you end up in a fantasy world where a man can rise from the dead, but before we discuss your progress, we need to establish that you are in fact the man.

```mermaid
flowchart TD
    Browser["Browser player"] --> Entry["Adventures edge"]
    Entry --> App["Adventures API"]
    App -->|"Sign-in"| Identity["Keycloak"]
    App -->|"Campaigns"| Content["Adventures.Content"]
    Client["Game API client"] --> Gate["Game API edge"]
    Gate --> Game["Hosted Game Service"]
    Gate -.->|"Trusts realm keys"| Identity
    Dashboard["Dashboard"] -->|"Sign-in"| Identity
```

> **Lucifer**
>
> I sent someone to a lake of fire once. Remarkably smooth onboarding. He was expected.

> **Discount Store Marcus**
>
> Waiting at the gate is an opportunity to practice patience. I have been patient for twenty minutes. Send the fucking code.

## The Same Updater Ships a Broom and a Gothic Nightmare

Cleaner removes junk from Windows. HollowMoon puts a gothic nightmare on Windows. The same updater helps deliver both. It also serves a photo browser, a file manager, and a utility that does things when you put the mouse in a corner.

I’m particularly proud of that last one. I managed to give a corner of the screen a release pipeline.

```mermaid
flowchart TD
    Cleaner["Cleaner"] --> Update["Shared updater"]
    Moon["HollowMoon"] --> Update
    Corners["HotCorners"] --> Update
    Media["Media"] --> Update
    Files["FileManager"] --> Update
    Cleaner --> License["Licensing client"]
    Moon --> License
    Corners --> License
    Media --> License
    Files -.->|"Planned package support"| WinGet["WinGet"]
```

> **Lucifer**
>
> We used to spend an entire evening getting a curse into somebody’s house. You’ve given it automatic updates.

> **Discount Store Marcus**
>
> Check that it opens after the upgrade.

> **Lucifer**
>
> The curse?

> **Discount Store Marcus**
>
> Anything, at this point.

## I Built a Project to Keep Track of My Projects

This is my favorite. At some point I looked at the number of things I was building and thought, *you know what would help? Another thing.*

So I built Dashboard. It reads Notes and GitHub evidence and tells me what’s going on. Dashboard is now on the list of things Dashboard can tell me about. I assume it’s saving its opinion of itself for my annual review.

```mermaid
flowchart TD
    Site["SubZeroDev.com"] --> Landing["Landing-page toolkit"]
    Landing --> Data["Data.Json"]
    Dashboard["Dashboard"] --> Notes["Private Notes"]
    Dashboard --> GitHub["GitHub collector"]
    Dashboard --> Portfolio["Portfolio UI"]
    Portfolio --> Data
    Memory["MemoryKit"] -.->|"Planned cutover"| Notes
    Journal["Journal"] --> Git["GitService"]
```

> **Lucifer**
>
> A mirror that files a report on how much time you spend looking in it. I’ll take two.

> **Discount Store Marcus**
>
> I saw a habit tracker at the discount store. I left it on the shelf. I’ve done that twice now. I’m considering tracking it.

## The Computers Can Call Each Other Now

I used to build things and deploy them. I now have shared workflows, a runner pool, and infrastructure that helps put apps on the server. Uptime can call DockerWatchDog when something goes wrong.

A container can have a bad night, get reported by a colleague, and be back at its desk before I finish brushing my teeth.

```mermaid
flowchart TD
    CI["App builds"] --> Templates["Shared workflows"]
    CI -.->|"Selected jobs"| Runners["Self-hosted runners"]
    Apps["App deployments"] --> Infra["Shared Infra"]
    Infra --> Templates
    Infra --> Cloudflare["Cloudflare"]
    Infra --> Portainer["Portainer"]
    Uptime["Uptime"] -->|"Sends alerts"| Watchdog["DockerWatchDog"]
```

> **Lucifer**
>
> You’ve reproduced middle management in YAML. This is the first time I’ve seen management called in specifically to make something start working again.

> **Discount Store Marcus**
>
> A man can sleep peacefully knowing the machine will restart itself.

> **Me**
>
> Unless it keeps restarting.

> **Discount Store Marcus**
>
> Yes. I bought the short edition of *Meditations*. It ends before the second alert.

## There’s a Project That Proves I Can Do a Project

Workspace helps set up the machine and hand off repository creation. AgentKit describes how work goes from an idea to a reviewed change. There’s even a little proof project that exercises AgentKit. Its job was to demonstrate that I could take a piece of work and deliver it using the process I’d built for taking a piece of work and delivering it.

Somewhere in there, a small file-statistics program did an honest day’s work and went home.

```mermaid
flowchart TD
    Workspace["Workspace"] --> GitHub["Repository setup"]
    Workspace --> Docs["Docs template"]
    Proof["Small proof project"] --> AgentKit["AgentKit"]
    Collector["GitHub collector"] --> Contract["PluginContract"]
    Architecture["Architecture"] -.->|"Design"| Automator["Automator"]
    Automator -.->|"Planned"| Contract
```

> **Lucifer**
>
> A project whose deliverable is proof you can deliver a project. Darling, you could invoice a ministry for that.

> **Discount Store Marcus**
>
> Did it work?

> **Me**
>
> Yes.

> **Discount Store Marcus**
>
> Shit. I had a whole speech.

---

Here’s the part that gets me. Looking at the atlas, I can see a bunch of decisions I’d defend in front of another architect. The campaigns have a life of their own. The updater can serve five apps without knowing what any of them do. The game has a way to remember what happened and play it back. I remember why I wanted each of those things. Seeing what they add up to is the surprise.

I can also see two folders for HollowMoon pointing at two different repositories. After all this, I am still capable of sitting down at my computer and asking which fucking folder to open.

Anyway, I think the next thing I want to do is load an old save in Adventures and see if it still plays. Somewhere in there, a person made it halfway through a story. They’d probably like to get back to it.

> **Discount Store Marcus**
>
> Bring the save.
>
> **Lucifer**
>
> And if it loads?
>
> **Me**
>
> We play the game.
>
> **Lucifer**
>
> Can we do that without opening another repository?

I looked at the diagrams. I wanted to say yes.
