---
title: "I Built a Dunk Contest, Then Built a Tool to Choreograph Dunks"
description: "Project Air's versioned Dunk Studio, deterministic simulation, timing guidance and the difference between a verified recipe and a playable dunk."
slug: i-built-a-dunk-contest-then-built-a-tool-to-choreograph-dunks
authors:
  - subzerodev
date: 2026-12-26T00:00:00Z
tags:
  - game-engine
  - determinism
  - development
  - architecture
---

I wanted a basketball game with dunk contests. At some point I decided it needed more than a collection of predefined dunks. Rather than add a few more routines to a list, I wanted to be able to design the routine, see if it could work, save it and then try to perform it myself. So now I have a dunk-authoring tool inside a basketball game.

<!-- truncate -->

[Project Air](https://projectair.subzerodev.com/) is a playable browser prototype with dunk contests, three-point shootouts and slow-motion replay. It is listed in my [In the Wild inventory of published project sites](https://subzerodev.com/in-the-wild/). The product and the current development revision aren't interchangeable: this is an account of the latest development work, not a claim that every change described below is in the currently served release.

The editable code was exported out of the original project with 52 commits preserved, converted from JavaScript to TypeScript, and moved into a conventional tested release pipeline. The latest source at the December 26 snapshot still has a standalone simulation, not a dependency on my GodComplex GameEngine. It has its own game-specific rules, renderer, controls and content.

## A dunk is a little program

Here is the challenge with designing a dunk. The player runs, jumps, has the ball, performs actions with the ball and body, reaches the rim, and has to finish. Those actions have durations and physical constraints. You can have a rotation and a ball move happening together, but you can't put an arbitrary collection of them into the same short jump and claim they all happened.

The simulation uses a fixed 120 Hz physics step. The game already separates its 30 predefined routines, and the Dunk Studio adds a versioned recipe representation, scheduling, simulation and a usable visual builder.


```mermaid
flowchart TD
    B["Built-in routine or new draft"] --> R["Versioned dunk recipe"]
    R --> P["Run and jump parameters"]
    R --> A["Timed turn and ball move lanes"]
    R --> F["Finish timing"]
    P --> S["Scheduler and feasibility simulation"]
    A --> S
    F --> S
    S --> V["Preview and actual move timing"]
    S --> C["Constraint and feasibility report"]
    C -->|Adjust| R
    C -->|Verified or tight timing| G["Guided court controls"]
    G --> L["Live fixed-step simulation"]
    L --> X["Outcome, scoring and replay"]
    R --> D["Save, versions, import and export"]
```

A recipe stores what is supposed to be done, while the simulator determines what was done at a particular input timing. The authoring UI doesn't get to declare a successful dunk simply because all the requested operations are in the file.

The move lanes matter. A turn and a ball move can overlap; actions in the same lane must respect their own timing. Weak jumps reduce the room in which moves are available. Passes have to be caught, the ball has to be in the right place, and the finish still obeys the actual rules of the attempt. The player may miss.

## The builder became a product of its own

The December 24–26 delivery sequence implemented versioned recipes, a visual builder, feasibility analysis, keep/move variations and takeoff and finish controls. Passes, elbow hang and doubled moves were added later, followed by new trick moves. A versioned recipe can be saved, reloaded, undone, redone, imported and exported.

The [latest Lab redesign](https://github.com/AbsoluteZeroDev/SubZeroDev.ProjectAir/pull/30) organizes the builder around three steps: Run & jump, Moves, Finish. The preview and play controls stay visible. Turns and ball moves have separate timeline lanes. A how-to card describes the presses in order, and the court presents the instructions one at a time instead of requiring a player to memorize a cryptic sequence.


```mermaid
flowchart LR
    R["Run and jump"] --> T["Turns lane"]
    R --> M["Ball moves lane"]
    T --> F["Finish"]
    M --> F
    F --> P["Preview and feasibility"]
    P --> L["Replay or live cues"]
```

I can rehearse at half speed, then 65%, then 80%, then full speed. That supports learning the routine without changing the saved physical intent or silently giving a missed move credit.

## The simulator can be right and the game can be wrong

This is where it gets interesting. Earlier, the doubled-move overlap report used the full individual duration of a move even when the real doubled version took less time. The queue checks could also refuse a second press which would have fit. The [overlap correction](https://github.com/AbsoluteZeroDev/SubZeroDev.ProjectAir/pull/28) reports regression tests that failed before the actual durations were used.

More recently, the authoring preview could correctly simulate a three-move dunk while the live guide waited too long to say DUNK NOW. In the 360, Windmill and Tomahawk example, waiting for the last move to finish meant the player received the press cue around 650 ms into the flight, too late to reach the rim. The [December 26 playtest correction](https://github.com/AbsoluteZeroDev/SubZeroDev.ProjectAir/pull/31) moves the instruction earlier, evaluates a late jump and delayed presses, and labels marginal recipes Tight timing rather than pretending they are easy to perform.

That PR records the following scripted attempts using fixed reaction delays after each cue:

| Recipe and cue timing | Reaction delay | Successful attempts |
| --- | --- | ---: |
| Original cue | 0.1 s | 0 of 11 |
| Corrected cue, initial timing | 0.1 s | 3 of 5 |
| Corrected cue, initial timing | 0.2 s | 0 successful |
| Suggested timing with more room | 0.1 s | 9 of 15 |
| Suggested timing with more room | 0.2 s | 6 of 15 |

The sample counts differ; these are scripted runs, not a statistically controlled human playtest. But the defect is concrete and the improved schedule is demonstrably more tolerant in the reported conditions. A recipe that works at exactly one timing is qualitatively different from a recipe a human can realistically execute.

The latest PR reports 315 unit tests and 22 browser tests passing, with only the three affected browser tests rerun after the final landscape CSS change. The earlier redesign reports 312 unit and 19 Studio browser checks. These are revision-specific reported numbers, not added test totals or a claim that all mobile hardware has been tested.

## What I still don't know

The accepted test plan requires 50 consecutive interactive attempts, physical iPhone and Android checks and installed-offline manual acceptance. Those are still outstanding in the [acceptance checklist](https://github.com/AbsoluteZeroDev/SubZeroDev.ProjectAir/blob/b387011190604b10b67fbda4500bb419f196f69f/DUNK-STUDIO-ACCEPTANCE.md). Scripted input in a Chromium phone viewport is useful. It isn't the same as putting both thumbs on an actual phone and playing. I have no intention of declaring a game fun because every mechanical test is green.

The architecture makes those kinds of verification possible without hiding the outcome in an animation. I can compare the requested and actual timing, inspect the move sequence and replay the result. The authoring model, simulation, rendering and live guidance have different responsibilities, so a bug in one doesn't necessarily require rewriting the others.

If this sounds a lot like what I've been writing about in [Project Atlas V2](https://blog.subzerodev.com/emergent-architecture-and-the-master-plan-i-never-wrote-v2/), well, it is. I wanted to make a dunk contest and ended up needing a small domain-specific authoring environment. I keep finding the same pattern in very different software.

Implementation: [Project Air repository](https://github.com/AbsoluteZeroDev/SubZeroDev.ProjectAir) (restricted source), [gameplay and acceptance](https://github.com/AbsoluteZeroDev/SubZeroDev.ProjectAir/blob/b387011190604b10b67fbda4500bb419f196f69f/GAMEPLAY.md), [Dunk Studio redesign](https://github.com/AbsoluteZeroDev/SubZeroDev.ProjectAir/pull/30), [playtest-derived timing correction](https://github.com/AbsoluteZeroDev/SubZeroDev.ProjectAir/pull/31). The public game link is separate from the exact latest source revision.

## The series

- [I Built My Own AI Workflow Infrastructure with n8n](https://blog.subzerodev.com/i-built-my-own-ai-workflow-infrastructure-with-n8n/)
- [My Blog Is Now a Podcast, and Nobody Has to Read It](https://blog.subzerodev.com/my-blog-is-now-a-podcast/)
- [I Automated the Part of Job Hunting I Hate](https://blog.subzerodev.com/i-automated-the-part-of-job-hunting-i-hate/)
- [My Software Ecosystem Now Reports to Me Every Morning](https://blog.subzerodev.com/my-software-ecosystem-reports-to-me-every-morning/)
- [An Outage Is Not an Invitation to Create More Noise](https://blog.subzerodev.com/an-outage-is-not-an-invitation-to-create-more-noise/)
- [AI Can Ask Permission Without Holding Everything Else Hostage](https://blog.subzerodev.com/ai-can-ask-permission-without-holding-everything-else-hostage/)
- [Skill Intake, Not Skill Trust](https://blog.subzerodev.com/skill-intake-not-skill-trust/)
- **I Built a Dunk Contest, Then Built a Tool to Choreograph Dunks (this article)**
