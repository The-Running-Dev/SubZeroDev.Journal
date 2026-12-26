---
title: "My Software Ecosystem Now Reports to Me Every Morning"
description: "A GitHub engineering digest with verified links, recoverable AI jobs and useful morning context instead of another dashboard to check."
slug: my-software-ecosystem-reports-to-me-every-morning
authors:
  - subzerodev
date: 2026-12-26T00:00:00Z
tags:
  - workflow
  - automation
  - development
  - ai
---

I have a reasonably large collection of repositories, and I don't need to spend the first half hour of the day opening each one to find out what the agents did, which changes are waiting for review, or which CI run fell over. I want a useful engineering report, not a morning ritual involving fifty browser tabs.

<!-- truncate -->

The Digest workflow is the first completed use case for the local n8n infrastructure I describe in the main article in this series. It is also an example of a rather unglamorous but consequential difference: a report should tell me where its information came from.

## The actual inputs

The implementation reads GitHub with a read-only token, gathers open pull requests, open issues and failing CI, then prepares a compact brief for an AI worker. The worker turns that data into a short operations report. I don't want the AI inventing the GitHub project list or guessing the URL of an issue. I already have source records for those things.


```mermaid
flowchart TD
    S["Morning schedule or manual run"] --> G["Read GitHub records"]
    G --> C["Collect open PRs, issues and failing CI"]
    C --> F{"Data available?"}
    F -->|No| E["Report missing or incomplete information"]
    F -->|Yes| Q["Ask AI using collected brief"]
    Q --> R["Validate result"]
    R --> L["Resolve links from collected records"]
    L --> D["Send short digest to Discord"]
```

I had initially planned to call a stored brief from Dashboard. The actual implementation changed to read GitHub directly when the owner-only Dashboard access boundary made that integration unsuitable for the intended service account. That's an ordinary architectural correction, not evidence that the earlier Dashboard project was unnecessary.

The current sources include the organization's repositories and the public repositories under my individual account. Private repositories under the latter aren't in scope for the token. CI collection is constrained to repositories with recent pushes and a bounded set of runs. A report that doesn't tell me about an omitted scope is misleading, however well it is written.

## Don't let the model make up the link

A real run on December 25 produced the digest in Discord. One of the initially reported problems was a correct item pointing to a different item's URL. The text looked convincing; the destination was wrong. It is the sort of thing that's easy to miss if verification means looking for a nicely formatted message.

The implementation now maps displayed numbered items back to their actual brief records, rejects links missing from the source brief, handles titles that look like URLs without turning them into source links, and counts items that don't fit. The tests include corresponding negative cases. A partial GitHub response is surfaced rather than silently treated as a complete picture.


```mermaid
flowchart LR
    B["Collected records"] --> A["Model's summary"]
    A --> V["Resolve and validate reference"]
    B --> V
    V -->|Known matching item| M["Display genuine link"]
    V -->|Unknown or incorrect link| X["Do not emit invented link"]
```

The important architectural choice is that the model isn't the authority on the address of a GitHub item. It performs the useful linguistic work; the code retains the connection to the source.

## What the qualification actually says

The December 25 implementation [PR #22](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/pull/22) records:

| Check | Reported result |
| --- | --- |
| Real manual run using my token | Digest delivered to Discord |
| Unit suite | 67 passed |
| n8n fixture integration | 18 of 18 passed |
| Schedule | Active at 08:00 local configured time |
| Observed scheduled run at that PR | Not yet observed |

The README describes the morning digest as part of my running local stack. The actual run in the PR is the evidence for end-to-end delivery. I am not going to turn a configured schedule into a manufactured record of a month's punctual reports, nor is the full estate covered by the token.

The dispatcher retains answers, and the result can be recovered after n8n is unavailable rather than spending another model turn to ask the same question. The job identity makes one daily digest distinct from a new day's request. Failed jobs and incomplete data have a report path. A morning when the local machine is switched off is skipped; the wider VPS deployment and recovery stages are not done yet.

## Another way of looking at developer infrastructure

This could be implemented as a small standalone script. That's not the point. I was already building an execution and approval layer for multiple consumers. Letting this one reuse it meant I didn't need to implement job persistence, provider access, error reporting or result delivery again.

The digest is useful on its own, even if the jobs pipeline or podcast stops working tomorrow. That is exactly the sort of relationship I keep describing in [Project Atlas](https://blog.subzerodev.com/emergent-architecture-and-the-master-plan-i-never-wrote-v2/) and [The Agentic Team Is the System](https://blog.subzerodev.com/the-agentic-team-is-the-system/). I don't need the output of one program to be the founding principle of the rest of the ecosystem.

Implementation: [Digest workflow](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/blob/cb63790bb2f886bbc85d5a980af6e3d5281a4fa4/workflows/digest.json), [digest regression tests](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/blob/cb63790bb2f886bbc85d5a980af6e3d5281a4fa4/tests/digest.test.ts) and the recorded delivery in [PR #22](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/pull/22) (restricted source). No personal digest contents or private repository names from its output are published here.

## The series

- [I Built My Own AI Workflow Infrastructure with n8n](https://blog.subzerodev.com/i-built-my-own-ai-workflow-infrastructure-with-n8n/)
- [My Blog Is Now a Podcast, and Nobody Has to Read It](https://blog.subzerodev.com/my-blog-is-now-a-podcast/)
- [I Automated the Part of Job Hunting I Hate](https://blog.subzerodev.com/i-automated-the-part-of-job-hunting-i-hate/)
- **My Software Ecosystem Now Reports to Me Every Morning (this article)**
- [An Outage Is Not an Invitation to Create More Noise](https://blog.subzerodev.com/an-outage-is-not-an-invitation-to-create-more-noise/)
- [AI Can Ask Permission Without Holding Everything Else Hostage](https://blog.subzerodev.com/ai-can-ask-permission-without-holding-everything-else-hostage/)
- [Skill Intake, Not Skill Trust](https://blog.subzerodev.com/skill-intake-not-skill-trust/)
- [I Built a Dunk Contest, Then Built a Tool to Choreograph Dunks](https://blog.subzerodev.com/i-built-a-dunk-contest-then-built-a-tool-to-choreograph-dunks/)
