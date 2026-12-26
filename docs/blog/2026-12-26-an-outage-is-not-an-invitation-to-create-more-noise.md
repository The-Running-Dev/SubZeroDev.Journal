---
title: "An Outage Is Not an Invitation to Create More Noise"
description: "How Uptime Kuma and infrastructure issues share a stateful incident-triage workflow with AI-assisted explanations and recovery notices."
slug: an-outage-is-not-an-invitation-to-create-more-noise
authors:
  - subzerodev
date: 2026-12-26T00:00:00Z
tags:
  - automation
  - workflow
  - development
  - architecture
---

There is something thoroughly unhelpful about getting an endless succession of notifications telling me that the same thing is still broken. A monitoring system has done its job when it detects the problem. My workflow should turn that detection into something I can act on, rather than invent a new problem consisting of notifications.

<!-- truncate -->

I have Uptime Kuma monitoring services and an infrastructure repository that tracks some operational conditions as issues. I now have an n8n path that uses both kinds of input. The system can produce a short account of a persistent incident and a separate recovery notice without asking the AI to restart anything.

## Two inputs, one incident concept

An Uptime Kuma webhook and a GitHub infrastructure issue are not the same kind of event. They have different identity and recovery semantics. A failed monitor reports a condition; a stalled deployment tracked as an issue has an open/closed state. I want to preserve those differences while sharing the downstream incident processing.

The Kuma alert workflow recognizes an authorized alert, identifies its monitor and records the incident in a durable ledger. The infrastructure issues workflow polls certain tracked conditions every five minutes and associates new or closing issues with the corresponding operational event. Both can call the incident sub-workflow, which waits and requests a short explanation from the AI.


```mermaid
flowchart TD
    K["Uptime Kuma alert"] --> A["Validate alert, normalize outage"]
    G["Infra issue poll"] --> B["Normalize open or closed issue"]
    A --> L["Durable incident ledger"]
    B --> L
    L --> C{"New outage?"}
    C -->|Yes| W["Wait five minutes"]
    W --> Q["Ask AI for likely cause"]
    Q --> D["Discord report"]
    D --> R["Record reported state"]
    L --> E{"Recovered?"}
    E -->|Yes| S["Record and report recovery"]
    C -->|Already known| N["Avoid repeating alert"]
```

The wait is intentional. A short interruption that resolves during the wait belongs with the same incident rather than a new barrage of messages. An incident which persists benefits from a report with a monitor or issue, the time and a likely cause. The workflow rechecks recovery and reported state; notification delivery and ledger recording also have to be considered when they happen separately.

The description of cause is an AI-generated hypothesis from the information given, not a diagnosis proved by inspecting the affected machine. A message telling me what might be going on is not authority to change infrastructure.

## State is not the same as a Discord message

Consider a monitor that goes down, keeps sending reminders, then recovers. I care about the outage, not the number of callback deliveries. If sending the report fails, marking it as reported first can lose the alert altogether. If the report arrives but the state write fails, a retry might send a duplicate. Keeping an explicit ledger gives the system a way to reason about that trade-off instead of pretending that message delivery and persistence form one atomic transaction.


```mermaid
stateDiagram-v2
    [*] --> Detected
    Detected --> Waiting
    Waiting --> Reported: persistent incident, explanation
    Waiting --> Recovered: recovery observed
    Reported --> Recovered: recovery observed
    Recovered --> [*]
```

This is the incident lifecycle at a conceptual level. The implementation uses separate records and branches for down, recovered and reported state, not a single magical transaction covering the outside world. It is still possible to encounter retries or stale events. The review record keeps the remaining edge cases explicit.

## What was proven and what wasn't

The Kuma path arrived in [PR #25](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/pull/25). Its report records 163 of 163 database-backed tests and 20 of 20 n8n fixture integration tests passing after fixes; a synthetic local alert posted before those final fixes. The independent review found five issues and the targeted re-review confirmed the corrections, with remaining fringe cases made into follow-up work.

The infrastructure issues path followed in [PR #27](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/pull/27), with 21 of 21 n8n stack tests reported passing. It can reuse the incident workflow without a new dispatcher implementation. That matters more architecturally than the fact that I added a few more nodes on a canvas.

| Capability | Evidence |
| --- | --- |
| Local Kuma alert processing | Synthetic local alert and controlled stack tests |
| Repeated alert and recovery handling | Ledger and workflow branch tests, remaining edge cases tracked |
| Infrastructure issue triage | Fixture integration and reported implementation |
| Remote Kuma access to the local controller | Not established; separate deployment slice |
| Autonomous remediation | Not implemented |

The local controller isn't deployed to the VPS. The release plan for the actual remote alert path is separate. The current review also keeps remaining issues around repeated long outages and transient infrastructure polling/report delivery visible; I haven't declared that every possible failure pattern is handled.

## I want assistance, not another layer of infrastructure maintaining itself

There might be cases where restarting a service makes perfect sense. There are also cases where doing so hides the actual problem, corrupts state or causes more noise. The purpose of this workflow is to provide context and let me make that decision.

The implementation leans on the same components as the digest and job search. The alert feeds have domain-specific inputs, but AI execution and result recovery are shared. The existing [SubZeroDev.Infra](https://github.com/The-Running-Dev/SubZeroDev.Infra) and [monitoring project](https://github.com/The-Running-Dev/SubZeroDev.Uptime) retain their own responsibilities. That is the relationship I'm interested in: composing a small capability without another project having to become a feature of it.

Implementation: [Kuma alert](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/blob/cb63790bb2f886bbc85d5a980af6e3d5281a4fa4/workflows/kuma.json), [Kuma incident](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/blob/cb63790bb2f886bbc85d5a980af6e3d5281a4fa4/workflows/incident.json), [Infra issues](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/blob/cb63790bb2f886bbc85d5a980af6e3d5281a4fa4/workflows/infra-issues.json) (restricted source; no actual monitor configuration or private incident data is included).

## The series

- [I Built My Own AI Workflow Infrastructure with n8n](https://blog.subzerodev.com/i-built-my-own-ai-workflow-infrastructure-with-n8n/)
- [My Blog Is Now a Podcast, and Nobody Has to Read It](https://blog.subzerodev.com/my-blog-is-now-a-podcast/)
- [I Automated the Part of Job Hunting I Hate](https://blog.subzerodev.com/i-automated-the-part-of-job-hunting-i-hate/)
- [My Software Ecosystem Now Reports to Me Every Morning](https://blog.subzerodev.com/my-software-ecosystem-reports-to-me-every-morning/)
- **An Outage Is Not an Invitation to Create More Noise (this article)**
- [AI Can Ask Permission Without Holding Everything Else Hostage](https://blog.subzerodev.com/ai-can-ask-permission-without-holding-everything-else-hostage/)
- [Skill Intake, Not Skill Trust](https://blog.subzerodev.com/skill-intake-not-skill-trust/)
- [I Built a Dunk Contest, Then Built a Tool to Choreograph Dunks](https://blog.subzerodev.com/i-built-a-dunk-contest-then-built-a-tool-to-choreograph-dunks/)
