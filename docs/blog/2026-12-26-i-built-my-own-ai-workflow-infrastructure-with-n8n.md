---
title: "I Built My Own AI Workflow Infrastructure with n8n"
description: "Two days of turning n8n into a local orchestration layer for durable AI jobs, human decisions and real software operations."
slug: i-built-my-own-ai-workflow-infrastructure-with-n8n
authors:
  - subzerodev
date: 2026-12-26T00:00:00Z
tags:
  - ai-assisted-engineering
  - automation
  - workflow
  - architecture
---

About two days ago I started putting n8n to work. I was interested in the position I had found at n8n, but I also wanted the damn thing for my own purposes. Two days later I have a local workflow system which gives me engineering reports, finds and ranks jobs, drafts a CV when I pick a posting, helps me make sense of infrastructure problems, and turns this Journal into a podcast I can listen to in Apple Podcasts.

<!-- truncate -->

Let me gloat for a minute. That is a ridiculous amount of ground to cover in two days. The more interesting question is why I was able to cover it at all.

## The flowchart isn't the execution system

I'd already been developing [an operating model for AI-assisted engineering](https://blog.subzerodev.com/the-agentic-team-is-the-system/) and the independent components described in [Project Atlas V2](https://blog.subzerodev.com/emergent-architecture-and-the-master-plan-i-never-wrote-v2/). I didn't need to invent another agent interface, another way to keep project data, or another way of deciding which actions need consent.

n8n is useful here because it owns the orchestration: when something happens, what information to collect, which reusable operation to call, what to do with the result, and how to notify me. There is no reason a workflow needs to understand every detail of running Claude Code or Codex inside a worker.

The implementation lives in [SubZeroDev.Workflows](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows) (private, because the repository also contains personal career configuration). The following is the actual division of responsibilities at the December 26 source snapshot, simplified to omit credentials and deployment-specific configuration.


```mermaid
flowchart TD
    N["n8n: scheduling, triggers and workflow state"]
    N --> D["GitHub digest"]
    N --> J["Job list and CV drafting"]
    N --> O["Incident triage"]
    N --> P["Podcast"]
    D --> A["Reusable Ask AI sub-workflow"]
    J --> A
    O --> A
    A --> Q["Durable dispatcher"]
    Q <--> DB[("PostgreSQL: jobs, attempts, waiters, approvals")]
    Q --> W["Worker"]
    W --> AC["AgentConsole"]
    AC --> C["Claude Code"]
    AC --> X["Codex"]
    W --> Q
    Q --> N
    N --> H["Discord and human decisions"]
    P --> V["Local voice service"]
    V --> F["Approved MP3 and public RSS"]
```

The worker uses the AgentConsole component from [SkyNetHR](https://github.com/The-Running-Dev/SubZeroDev.SkyNetHR) to drive the two command-line tools. It has its own sign-in and settings rather than inheriting my personal configuration. I can use the subscriptions I already have; the worker refuses to start with an API key in its environment. This describes the mechanism I implemented, not a promise about what a subscription provider permits in every use case.

## The boring parts matter

Ask AI submits a job with its identity and inputs. It waits, rather than holding an active execution open while the model thinks. The dispatcher owns the result and the job's state. If n8n misses the result because it was unavailable, it can recover the same job; a completed job doesn't have to be recomputed just because a delivery failed.

The dispatcher separates jobs, attempts and waiting executions. Workers take leases. A failure before an approved side effect may be retryable; an interrupted action whose outcome is uncertain is a different problem. I can ask the other provider, but I don't want two agents independently doing the same external operation.


```mermaid
stateDiagram-v2
    [*] --> Queued
    Queued --> Running
    Running --> AwaitingApproval
    AwaitingApproval --> Running
    Running --> Succeeded
    Running --> Failed
    Running --> Unknown
    AwaitingApproval --> Unknown
    Running --> Queued: retry only where safe
    Succeeded --> [*]
    Failed --> [*]
    Unknown --> [*]
```

This is a conceptual view of the dispatcher, not a claim that every transition or cancellation reduces to those arrows. The implementation has separate attempt, approval and delivery records. It is the distinction between those records that prevents a workflow from confusing a retry with a new action.

## What is actually in the repository?

There are 13 checked-in n8n definitions:

| Purpose | Definitions |
| --- | --- |
| Useful work | Digest, Job list, CV draft, Infra issues, Kuma alert, Kuma incident, Podcast |
| Shared execution | Ask AI, Approve, Cancel a job, Artifact page, Report failure |
| Basic proof | Ask AI test |

Thirteen JSON definitions does not mean thirteen independently demonstrated live production workloads. Some are sub-workflows and one is an explicit test. The digest and job-list/CV path have recorded real local runs. The podcast works and its published output is accessible by RSS URL. The incident route has local and fixture evidence; full remote-alert connectivity is later work.

The original delivery plan records S1 through S17 done. S18 through S26, including the weekly Notes-to-blog draft and pending VPS and backup/recovery work, are not done. This stack runs locally. Publishing the podcast doesn't somehow deploy the private n8n controller.

## What did we test?

The dispatcher regression suite includes twenty concurrent submissions with the same request key converging on one job and one attempt, two workers competing for one assignment, recovery after an interrupted worker and checks against accepting a result from a stale attempt. The approval and worker-capacity slices model the difficult parts instead of hoping the happy path will work.

The December 25 digest PR reports 18 of 18 real-n8n integration tests with stand-ins, plus an actual digest posted using my own account's read-only GitHub access. The jobs and CV slices subsequently report 19 of 19. The podcast publishing slice reports 23 of 23. These are counts at different revisions, not additive totals, and the fixture integrations are not equivalent to executing the real providers or external services.

This is why I care about building the engineering system around an AI tool, rather than simply handing a model a better prompt. When the components are composed, each additional workflow can use the same execution and review mechanism.

## Why this isn't a two-day miracle

The implementation took roughly two days. The underlying architectural choices, tools and experience did not appear in those two days. AgentConsole was already there. So were the repositories, the data, the publishing infrastructure and the habit of defining the contract before letting the agents build it.

I supplied the problems, the decisions and acceptance boundaries. Coding agents did a substantial amount of implementation and testing. The PRs are the trail of that work. The speed is real, but counting the output as if I had typed every line by hand would be nonsense.

The interesting thing is that I now have another independently useful component in the ecosystem. It didn't replace my development tools, and I'm certainly not suggesting that n8n is the answer to every kind of automation. I can make the next workflow use the parts it actually needs.

Implementation record: [Workflows repository](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows), [slice ledger](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/blob/cb63790bb2f886bbc85d5a980af6e3d5281a4fa4/design/30-slices.md), [workflow inventory](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/tree/cb63790bb2f886bbc85d5a980af6e3d5281a4fa4/workflows) and [dispatcher tests](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/blob/cb63790bb2f886bbc85d5a980af6e3d5281a4fa4/tests/dispatcher.test.ts) (restricted source; no private workflow export is included here). The companion articles go into what each consumer actually does.

## The series

- **I Built My Own AI Workflow Infrastructure with n8n (this article)**
- [My Blog Is Now a Podcast, and Nobody Has to Read It](https://blog.subzerodev.com/my-blog-is-now-a-podcast/)
- [I Automated the Part of Job Hunting I Hate](https://blog.subzerodev.com/i-automated-the-part-of-job-hunting-i-hate/)
- [My Software Ecosystem Now Reports to Me Every Morning](https://blog.subzerodev.com/my-software-ecosystem-reports-to-me-every-morning/)
- [An Outage Is Not an Invitation to Create More Noise](https://blog.subzerodev.com/an-outage-is-not-an-invitation-to-create-more-noise/)
- [AI Can Ask Permission Without Holding Everything Else Hostage](https://blog.subzerodev.com/ai-can-ask-permission-without-holding-everything-else-hostage/)
- [Skill Intake, Not Skill Trust](https://blog.subzerodev.com/skill-intake-not-skill-trust/)
- [I Built a Dunk Contest, Then Built a Tool to Choreograph Dunks](https://blog.subzerodev.com/i-built-a-dunk-contest-then-built-a-tool-to-choreograph-dunks/)
