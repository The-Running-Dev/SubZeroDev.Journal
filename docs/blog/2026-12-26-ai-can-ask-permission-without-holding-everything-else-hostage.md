---
title: "AI Can Ask Permission Without Holding Everything Else Hostage"
description: "Asynchronous human decisions, durable approval state, worker capacity and the distinction between retryable work and uncertain side effects."
slug: ai-can-ask-permission-without-holding-everything-else-hostage
authors:
  - subzerodev
date: 2026-12-26T00:00:00Z
tags:
  - security
  - workflow
  - architecture
  - ai
---

One of the rather irritating things about using an AI agent is that it can ask me a perfectly sensible question and then sit there doing nothing while it waits for an answer. Now imagine five workflows running, each using one of these expensive and persistent little processes. The thing I need to answer is a decision, not an obligation to bring the entire execution system to a stop.

<!-- truncate -->

I want the machine to wait where I need to decide. I don't want every other unrelated operation to wait with it. That's a distinction worth making when I'm building a system for asynchronous jobs.

## The approval is a record, not a button

The Workflows stack separates n8n orchestration, the dispatcher and the workers. A worker driving Claude Code or Codex can encounter a tool permission request. The dispatcher records the request, its intended operation and input, and the decision lifecycle. The notification arrives in Discord. Viewing a link is not itself an authorization; submitting the decision is. A request can expire or be declined.

For a long input, the workflow provides a separately stored text artifact instead of disguising a truncated message as the full thing I'm being asked to approve. When I cannot inspect what I'm approving, I shouldn't be approving it.


```mermaid
sequenceDiagram
    participant A as AgentConsole
    participant W as Worker
    participant D as Dispatcher
    participant N as n8n
    participant H as Human
    A->>W: Request tool permission
    W->>D: Record operation and input
    D->>N: Request decision
    N->>H: Show context and approval link
    Note over W,D: Waiting state, no active execution place
    H->>N: Submit approve or decline
    N->>D: Record decision
    D->>W: Deliver decision when eligible
    W->>A: Continue or refuse operation
```

This diagram describes the intended normal flow, with the separate worker place and persistent record. It isn't a statement that an approval UI can prove an external action has happened.

The approval is meant to apply to the particular operation and input being presented, not to everything a model might decide to do next. There are still follow-up correctness issues in the private repository concerning repeat requests, form feedback and large approval inputs. Acknowledging those is part of the engineering, not a concession to the idea that protecting an action with a button is a security guarantee.

## Fifteen minutes of waiting is not fifteen minutes of work

The S12 worker implementation gives the worker two active places and six open turns. A turn waiting for an approval occupies an open slot but releases an active place. Other jobs can get useful work done. When all requests on a turn have been answered and a place is available, ready turns can continue in the order they became ready.


```mermaid
flowchart TD
    Q["Jobs assigned to worker"] --> P["Active places: up to two"]
    P --> T{"Needs a human decision?"}
    T -->|No| C["Continue work"]
    T -->|Yes| W["Open, waiting turn"]
    W --> D{"Every request answered?"}
    D -->|No| W
    D -->|Yes| R["Ready queue"]
    R --> P
    C --> F["Finish attempt"]
    F --> Q
```

The distinction isn't just a performance tweak. It changes what time is being measured. The implementation tests a four-hour approval expiry, active processing limits, orders of resumed turns and cancellation behavior. It would be ridiculous to make the amount of time I'm away from the computer equivalent to the amount of model execution the job has used.

The worker still has a finite capacity for open turns. This is backed-pressure management, not infinite agent concurrency.

## Cancellation and the unknown outcome

Before an action with effects has been approved, a failed job can sometimes be retried on another provider. Once a tool call might have run, stopping the model is not sufficient evidence that the side effect did not happen. The dispatcher uses an unknown outcome in that situation instead of automatically starting a replacement attempt.


```mermaid
flowchart TD
    I["Worker lost or cancellation"] --> A{"Approved call may have taken effect?"}
    A -->|No| R["Eligible retry or recorded failure"]
    A -->|Yes| U["Unknown outcome"]
    U --> H["Human reconciliation"]
    R --> Q["Return only when retry is appropriate"]
```

The same distinction is why I'm interested in durable identity and idempotent ledgers on the other side of a workflow. I can make repeat submissions converge on one job, but that doesn't prove an arbitrary third-party service gives exactly-once transactional effects.

## Recorded engineering evidence

| Implementation | Reported checks |
| --- | --- |
| S10 and S11: approval and full-input artifacts | Regression cases for exact decision input, competing decisions, expiration and text handling |
| S12: asynchronous worker places | 157/157 tests, 21/21 n8n stack checks, 1,000 randomized ordering cases |
| S13: cancellation and stuck-turn handling | 166 tests and 22 n8n stack tests reported passing |

The S12 proof in [PR #20](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/pull/20) used a simulated AgentConsole, and did not rerun the real CLIs or redeploy the stack. The cancellation change [PR #29](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/pull/29) records limited real-provider qualification; it doesn't justify a claim that every cancellation of every provider is safe in all contexts. The actual probe code and approval regression tests make it possible to measure the next implementation changes rather than speculate.

This is why the approval interface is the easy part to draw in a workflow diagram. The timeouts, state transitions, competing requests, incomplete records and failures between components are what make it a system.

## Two different approval problems

There is another thing I've been working on in [AgentKit](https://github.com/The-Running-Dev/SubZeroDev.AgentKit): intake of a third-party skill as untrusted reference material. That approval is deliberately not permission to execute a script, nor is it the same as approving a tool action for a running model. I'll describe the skill gate separately.

I can delegate implementation while still owning what the software is permitted to do. I am not interested in an automatic approval system that quietly becomes one more way to delegate the responsibility as well.

Implementation: [Approve workflow](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/blob/cb63790bb2f886bbc85d5a980af6e3d5281a4fa4/workflows/approve.json), [Artifact page](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/blob/cb63790bb2f886bbc85d5a980af6e3d5281a4fa4/workflows/artifact.json), [Cancel a job](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/blob/cb63790bb2f886bbc85d5a980af6e3d5281a4fa4/workflows/cancel.json), [approval tests](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/blob/cb63790bb2f886bbc85d5a980af6e3d5281a4fa4/tests/approvals.test.ts) and [worker places](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/blob/cb63790bb2f886bbc85d5a980af6e3d5281a4fa4/src/worker/places.ts) (restricted source).

## The series

- [I Built My Own AI Workflow Infrastructure with n8n](https://blog.subzerodev.com/i-built-my-own-ai-workflow-infrastructure-with-n8n/)
- [My Blog Is Now a Podcast, and Nobody Has to Read It](https://blog.subzerodev.com/my-blog-is-now-a-podcast/)
- [I Automated the Part of Job Hunting I Hate](https://blog.subzerodev.com/i-automated-the-part-of-job-hunting-i-hate/)
- [My Software Ecosystem Now Reports to Me Every Morning](https://blog.subzerodev.com/my-software-ecosystem-reports-to-me-every-morning/)
- [An Outage Is Not an Invitation to Create More Noise](https://blog.subzerodev.com/an-outage-is-not-an-invitation-to-create-more-noise/)
- **AI Can Ask Permission Without Holding Everything Else Hostage (this article)**
- [Skill Intake, Not Skill Trust](https://blog.subzerodev.com/skill-intake-not-skill-trust/)
- [I Built a Dunk Contest, Then Built a Tool to Choreograph Dunks](https://blog.subzerodev.com/i-built-a-dunk-contest-then-built-a-tool-to-choreograph-dunks/)
