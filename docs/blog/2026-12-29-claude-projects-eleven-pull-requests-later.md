---
title: "Eleven Pull Requests Later, I Was Still the Coordinator"
description: "A real two-day test of Claude Projects beta with Opus coordinating Sonnet across three repositories, and why AgentKit's delivery controls still matter."
slug: claude-projects-eleven-pull-requests-later
authors:
  - subzerodev
date: 2026-12-29T00:00:00Z
tags:
  - ai-assisted-engineering
  - development
  - architecture
  - automation
  - game-engine
---

Yesterday I decided to give the new Projects beta in Claude a proper test. Not by asking it to write a to-do application or generate some impressive-looking demonstration, but by giving it a real project with existing code, existing design decisions, and dependencies on software that I had already built. I put Opus in charge of coordinating the work and let it delegate discovery and implementation to Sonnet. It looked fucking promising. By the following day, I was spending rather more time than I had intended deciding which pull requests could merge, which ones needed another review, and which ones were waiting for something else.

<!-- truncate -->

## The Actual Project

The project is [GameOfLife](https://github.com/The-Running-Dev/SubZeroDev.GameOfLife), the life simulation that originally sent me down the game-engine rabbit hole. I wanted to build a modern, initially grounded and satirical game in the spirit of *Jones in the Fast Lane*, not spend another six months building infrastructure before I could play anything.

This was not a blank canvas. I already had an experimental game called *Ogre in the Slow Lane*, built on ChatGPT's site. It is a considerably more ridiculous interpretation of the idea, but it contains actual gameplay and design decisions worth examining. I exported its source as a reference. I also had Hollow Moon as an example of a game using my engine's choices and consequences, playable both on the web and locally.

The assignment was to reconcile the existing GameOfLife design with the Ogre prototype, reuse the engine where possible, extend it where necessary, and build a playable initial release with a browser client and a Windows host. The AI rival was deferred for the initial slice, not removed from the game.

There were three repositories involved:

- **GameOfLife:** the campaign, its rules, the content, and the game-specific clients.
- **[GameEngine](https://github.com/The-Running-Dev/SubZeroDev.GameEngine):** reusable simulation and game-state mechanisms, including deterministic replay and planning.
- **[ServiceContract](https://github.com/The-Running-Dev/SubZeroDev.ServiceContract):** shared, versioned schemas that describe the content and operations the other software understands.

Is that a particularly complicated software project? In the context of what I normally work on, I don't think so. It is a fairly ordinary cross-repository engineering problem. It does, however, require an understanding of which change depends on which other change, which versions have actually been integrated, and when something is finished.

That is exactly what I wanted to test.

## The Part That Was Impressive

Opus understood the assignment well enough to start coordinating separate sessions. Some investigated the design and existing implementation; others carried out the implementation or verified the results. Sonnet did much of the practical engineering while Opus occupied the coordinating role.

And a substantial amount of engineering happened.

The existing game's engine submodule was pinned roughly 188 commits behind the engine's main branch when we looked at it. That was my repository's existing state, not a mistake made by Claude Projects. Updating it exposed useful work that had accumulated in the engine, as well as gameplay and integration defects that needed to be corrected.

The agents implemented the planning view, employment and financial rules, event handling, a browser interface and a Windows host. They addressed save integrity, compatibility and deterministic continuation. The client work eventually included automated full-year playthroughs, including a winning game played through keyboard controls.

One particularly instructive piece of gameplay was a pickpocket. The initial implementation allowed the loss to depend on money the player held later, when the event was answered. A player could avoid the loss by spending the money first; a theft in the game's final week could disappear completely. The correction made the theft occur when it fired and allowed a later answer to recover only the appropriate portion of the money that was actually taken.

That is not a cosmetic correction. It changes the accounting, event timing, save state, terminal goal evaluation, and information the client must show the player.

There was another defect when the same event fired twice in a week. Both pending responses had the same identifier, so answering one removed both. That was corrected in the shared engine, with separate deterministic identities and regression tests for historical saves and replay.

And yes, the tests actually ran. In one inspected GameOfLife CI run there were 253 passing campaign tests, including 38 theft-related tests. The corrected engine's [Linux and Windows CI](https://github.com/The-Running-Dev/SubZeroDev.GameEngine/actions/runs/52497215653) passed 4,437 and 4,436 tests respectively, with a handful of skipped tests. The earlier combined [client CI](https://github.com/The-Running-Dev/SubZeroDev.GameOfLife/actions/runs/52499583399) included 82 passing browser end-to-end tests, 56 passing Windows core tests and 12 passing Windows application end-to-end tests. Those numbers belong to particular revisions; they are not a claim that every final integration or manual acceptance check had been completed. At the point of review, the Windows native import/export dialogs, the close-confirmation buttons, operation with the network adapter actually disabled, and a complete game played by hand were still outstanding.

That is rather a lot of software to have worked through between yesterday and today.

So this is not an article about how Opus can't code, or how agent delegation doesn't work. Quite the opposite.

## Eleven Pull Requests Later

The problem emerged as increasingly many of these sessions began producing work that depended on work being produced by other sessions.

I went back through the actual GitHub record on December 29. These are the eleven relevant pull requests involved in the experiment that I tracked with Codex, not an attempt to count every unrelated change in my ecosystem.

| Repository | Pull requests | Count |
| --- | --- | ---: |
| GameOfLife | [#161](https://github.com/The-Running-Dev/SubZeroDev.GameOfLife/pull/161), [#162](https://github.com/The-Running-Dev/SubZeroDev.GameOfLife/pull/162), [#163](https://github.com/The-Running-Dev/SubZeroDev.GameOfLife/pull/163), [#165](https://github.com/The-Running-Dev/SubZeroDev.GameOfLife/pull/165) | 4 |
| GameEngine | [#837](https://github.com/The-Running-Dev/SubZeroDev.GameEngine/pull/837), [#839](https://github.com/The-Running-Dev/SubZeroDev.GameEngine/pull/839), [#842](https://github.com/The-Running-Dev/SubZeroDev.GameEngine/pull/842), [#843](https://github.com/The-Running-Dev/SubZeroDev.GameEngine/pull/843), [#844](https://github.com/The-Running-Dev/SubZeroDev.GameEngine/pull/844) | 5 |
| ServiceContract | [#37](https://github.com/The-Running-Dev/SubZeroDev.ServiceContract/pull/37), [#38](https://github.com/The-Running-Dev/SubZeroDev.ServiceContract/pull/38) | 2 |
| **Total** | **Three repositories** | **11** |

At that snapshot, eight had merged and three remained open. GitHub reported 52 commits on GameOfLife #162, 64 on #165 and 120 on the client PR, #163. Those are the branch commit counts presented by GitHub; stacked branches can contain one another's history, and I am deliberately not adding those numbers together as if they were unique implementation commits.

The fact that there were eleven pull requests is not itself a problem. There are legitimate reasons for making separately reviewable changes across independent repositories. I create plenty of pull requests myself.

The problem was the sequence in which I kept having to deal with them.

The game needed an engine correction. The engine change was waiting on a contract correction. The client was being built against an unmerged engine revision. The campaign was ready in isolation but could not merge until the engine was corrected and its submodule repinned. Meanwhile another session was working on borrowing limits, which required a new optional campaign field and another ServiceContract change.

After an independent review, I'd send a consolidated correction back to Opus. A new commit would arrive. I'd ask for another review. Then another dependency or another finding would appear.

I would get a report saying that something was implemented and verified, followed by a qualification that it couldn't merge yet. Then there would be a different session working on the next thing.

At one point the client CI was genuinely green, but it had checked out an engine development commit that predated the duplicate-event correction. This is precisely why I care about commit identities. All the tests passing on the earlier combination doesn't tell me that the eventual combination passes.

The game itself was moving forward. The management of all the fucking moving parts was not giving me the same confidence.

## I Was Supposed to Have a Coordinator

To be clear, some of the interruptions were entirely legitimate. I deliberately used Codex to red-team and independently review the work. Real defects were found. I wanted to make decisions about consequential gameplay changes, not have the model silently make every decision on my behalf. I also retained merge approval during the experiment.

I am not blaming the Projects beta for complying with those constraints. Nor would I want to remove independent review because it produces inconvenient findings.

But there is an enormous difference between being asked to make an important engineering decision and being repeatedly asked to manage the transitions between engineering tasks.

By the second day I was effectively keeping the release sequence in my head and in the conversation with Codex. Which version of the engine had passed? Which game PR depended on it? Could the campaign merge without the new borrowing mechanic? Had the client tested the final campaign? Was an issue a release blocker, a legitimate follow-up, or something we were simply discovering because we kept looking?

I had to give Opus a new handoff, not for building the game, but for improving the coordination itself: consolidate the sessions, establish one record of dependencies and ownership, classify findings, freeze the initial release's scope, and present a coordinated merge sequence instead of another isolated merge question.

I had employed an AI coordinator and found myself coordinating the fucking coordinator.

## This Is Why I Built AgentKit

There is a reason [AgentKit](https://github.com/The-Running-Dev/SubZeroDev.AgentKit) looks the way it does.

I did not build it because I thought Claude Code or Codex needed more elaborate prompts telling them how clever they should be. I built it because, after spending months building software with them, I kept encountering the engineering consequences of a missing process.

In AgentKit, I put my effort into the brief, the architecture, the contract and the plan. The design artifacts are versioned in the repository. The decisions have a durable home. A deliverable has acceptance criteria and an identity independent of whichever model or session happens to implement it.

The `/next` workflow takes the next unfinished, dependency-ready slice and is intended to carry it through implementation, tests, a pull request, CI, review resolution, a guarded merge and branch cleanup before moving on. The point of the workflow is that a completed slice is progress within the assignment, not a reason to hand the assignment back to me.

AgentKit also has an explicit [review budget](https://github.com/The-Running-Dev/SubZeroDev.AgentKit/blob/main/AGENTS.shared.md): where independent review is warranted, the normal cycle is one review, a consolidated correction, and one targeted re-review. The budget belongs to the deliverable, not the session. Opening a new session or switching models does not reset it. A genuine evidenced blocker is never waved through just to satisfy that budget.

That is not an attempt to make reviewers stop finding bugs. It is an attempt to separate fixing demonstrated defects from endlessly expanding the definition of the work.

And the merge operation is not merely a sentence in a prompt. There is a [merge tool](https://github.com/The-Running-Dev/SubZeroDev.AgentKit/blob/main/tools/merge-pull-request.ts) that checks the exact head revision, successful checks and unresolved review threads. If it cannot establish that the gate is satisfied, it refuses. The user can delegate the routine merge operation without asking the model to invent its own interpretation of readiness.

These are fairly boring features. I find them considerably less boring when the alternative is spending an afternoon asking which fucking PR can merge.

| Concern | What I experienced in Projects beta | How I address it in AgentKit |
| --- | --- | --- |
| Assignment | Sessions delegated successfully | Work defined as versioned, bounded slices |
| Dependency readiness | I repeatedly reconciled upstream merges and downstream pins | Dependency-ready slices; exact dependency and verification evidence |
| Review | Repeated reviews and handoffs as heads changed | A deliverable-scoped review budget and explicit finding classification |
| Merge | I kept adjudicating readiness and sequencing | Delegated, fail-closed merge tooling where authorized |
| Project context | I reconstructed status across sessions and reports | Repository artifacts and a decision log; durable evidence rather than conversation |
| Completion | Several kinds of green checks, not always on the final combination | Explicit acceptance criteria, verified gates and an actual completion state |

AgentKit is not a magical general-purpose multi-repository scheduler. Its slice machinery is primarily repository-oriented. Shared dependencies still have to be designed, declared and integrated correctly. It also cannot force a model to exercise good judgment merely by installing instructions. Some of its controls are executable tooling; others are conventions that agents must follow.

That distinction matters. I also did not establish that the beta project environment had the same AgentKit installation and permissions that I use elsewhere. This was not a controlled experiment running the same assignment through two identically configured environments with measured token consumption, agent time and human intervention time.

It is a comparison between what I experienced in this actual run and the engineering workflow I have been developing and using. I am obviously not a disinterested observer. I built the fucking alternative.

## Promising, but Not There Yet

I can see the value of Claude Projects beta. For a self-contained assignment, or a few truly independent assignments, the ability to delegate work and carry context between sessions may be genuinely useful. The rate at which it made progress on this game was impressive.

But for the kind of cross-repository development I do every day, what I experienced came nowhere near the coordination discipline I get from my existing AgentKit workflow. I am not referring to the intelligence of the models. I am referring to the amount of project state, ownership, dependency sequencing, review control and delivery I still had to manage myself.

Spawning six sessions is not inherently better than spawning one. Integration costs something. Parallel work also produces more states that can be individually correct and collectively incompatible. A coordinator needs to manage that cost, not distribute it back to the person who assigned the work.

Maybe future versions of Projects will do a much better job of this. I hope so. There is a considerable amount of potential in what I've seen.

In the meantime, the result of the experiment is somewhat ironic. I started it to see whether I could hand over a real project to an agentic coordinator. It delivered a great deal of real engineering, and in the process reminded me why I wrote my own engineering coordination tooling in the first place.

I want to spend my time deciding what the game should be. I don't want to spend it deciding which session is supposed to tell which other session that somebody's pull request is now ready to merge.

That is the distinction between an impressive demo of autonomous development and an engineering delivery system I actually want to use.
