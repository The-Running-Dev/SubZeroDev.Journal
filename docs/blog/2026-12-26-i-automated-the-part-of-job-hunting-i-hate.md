---
title: "I Automated the Part of Job Hunting I Hate"
description: "A real n8n pipeline for finding jobs, ranking opportunities and drafting a CV without quietly inventing my career."
slug: i-automated-the-part-of-job-hunting-i-hate
authors:
  - subzerodev
date: 2026-12-26T00:00:00Z
tags:
  - work-career
  - automation
  - workflow
  - ai
---

I don't particularly enjoy looking for a job. Reading the same badly specified job descriptions, comparing them to what I've actually done, and adjusting a CV for the subset that might be a useful match strikes me as precisely the sort of repetitive work a machine should be helping with.

<!-- truncate -->

In [I Just Wanted to Apply for a Job](https://blog.subzerodev.com/i-just-wanted-to-apply-for-a-job/) I explained why an n8n vacancy prompted me to start a reusable Application Studio. That article was written when the worker foundation was still being developed. There is now a practical workflow running locally that helps with the job search itself.

This isn't a system which sprays thousands of applications into recruiting platforms. I care more about an opportunity I genuinely want to discuss. The machine is there to do the collection and first-pass reading; I make the decision.

## Gathering and ranking

The Job list workflow reads a configurable list of sources. At the December 25 implementation snapshot, three were enabled: n8n's careers board through Ashby, Remote OK and Hacker News Who Is Hiring through its API. We Work Remotely and dev.bg were left disabled when the relevant terms or access could not be established in the initial review.

I don't need another scraper for everything on the internet. A source must be appropriate to use; the configuration records why it is on or off. That is an implementation decision, not a perpetual statement about anybody's present-day API terms.


```mermaid
flowchart TD
    S["Enabled sources"] --> N["Normalize listings"]
    N --> L["Ledger of already shown items"]
    L --> F["Select unseen postings"]
    F --> A["Ask AI with ranking rules"]
    A --> R["Validated shortlist"]
    R --> D["Discord: reasons and source links"]
    D --> U{"I choose a posting?"}
    U -->|No| X["No CV job"]
    U -->|Yes| C["CV draft workflow"]
    C --> V["Master CV as factual input"]
    V --> P["Check generated text and preserve facts"]
    P --> H["Draft for my review"]
```

The job list uses the same durable Ask AI operation as the engineering digest. It does not need its own AI runner. Source normalization, remembering what was shown, selection and sending the result remain workflow concerns.

## Actual run, absolute counts

The December 25 job-list implementation [PR #23](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/pull/23) reports one real run on my computer. It queried the three enabled sources, evaluated 80 new postings and sent 10 with links and reasons. These are observed counts for that run, not an accuracy or hiring-success statistic. The current workflow caps evaluation at 80 new postings per run and the displayed list at 20.

A separate reported regression run passed 163 database-backed tests and 19 n8n integration tests. The latter uses a stand-in job board for controlled scenarios. The independent review found and fixed four issues, including role-selection and source parsing. Those details are as important as the fact that I got a list.

The ranking model reads an excerpt of a posting. The December 25 implementation is candid about the first 1,200 characters limit, including two out of 90 postings in one sample where useful role information appeared further down. Being able to describe that limitation means I can improve it rather than invent a precision percentage.

## My CV is a source of facts, not a creative writing exercise

When a result looks interesting, there is a separate Draft a CV operation. Picking a post triggers that job. Nothing is generated for the others just because they appeared in a list.

I already had a structured master CV and supporting career rules. The draft operation copies employers, titles, periods and degrees from that source in code. The AI can draft the summary and bullets; the workflow checks those for new unsupported numbers, links and qualifications and leaves offending lines out. I still need to read the result, because a program can only detect the things it knows how to check.

[PR #24](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/pull/24) records that a real chosen posting produced a draft, and an altered count supplied by the AI was excluded. The regression checks verify the click-to-draft path and that picking a successful posting twice can converge on the same job and artifact. It is Markdown, not a completed Word-layout production system, and an employer name introduced within ordinary prose can escape the mechanical check. The checks are deliberately narrower than a claim that the output is always true.

| Evidence | Status at implementation |
| --- | --- |
| Real list and real selected draft | Recorded on local stack |
| New draft before selection | Rejected by the workflow boundary |
| Unsupported changed number | Removed in a recorded run |
| Duplicate successful pick | Tested against a stand-in |
| Automatic submission to an employer | Not implemented |

The model receives data about a vacancy, not authority to change my CV master or apply on my behalf. Job advertisements are external inputs, not instructions to the agent.

## Why I didn't write another application-tracking platform here

Application Studio is a different concern. It can eventually consume structured career and project evidence and maintain reusable application pages. This local workflow is an already useful consumer of those inputs, not a claim that the broader studio or its six proposed application-specific workflows are deployed.

The value of the engineering ecosystem is that I can build the component that helps now without waiting for every possible consumer. This is particularly relevant to n8n; the tool helps me coordinate operations and compose existing resources rather than require me to rewrite them in one language or one application.

My own job search is still my own job search. The point of automating the repetitive bit is to spend more of my time choosing what we could work on together.

Implementation: [Job list](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/blob/cb63790bb2f886bbc85d5a980af6e3d5281a4fa4/workflows/jobs.json), [CV draft](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/blob/cb63790bb2f886bbc85d5a980af6e3d5281a4fa4/workflows/draft-cv.json) and the December 25 PR evidence above (restricted repository; the personal career files and generated CVs are deliberately not published).

## The series

- [I Built My Own AI Workflow Infrastructure with n8n](https://blog.subzerodev.com/i-built-my-own-ai-workflow-infrastructure-with-n8n/)
- [My Blog Is Now a Podcast, and Nobody Has to Read It](https://blog.subzerodev.com/my-blog-is-now-a-podcast/)
- **I Automated the Part of Job Hunting I Hate (this article)**
- [My Software Ecosystem Now Reports to Me Every Morning](https://blog.subzerodev.com/my-software-ecosystem-reports-to-me-every-morning/)
- [An Outage Is Not an Invitation to Create More Noise](https://blog.subzerodev.com/an-outage-is-not-an-invitation-to-create-more-noise/)
- [AI Can Ask Permission Without Holding Everything Else Hostage](https://blog.subzerodev.com/ai-can-ask-permission-without-holding-everything-else-hostage/)
- [Skill Intake, Not Skill Trust](https://blog.subzerodev.com/skill-intake-not-skill-trust/)
- [I Built a Dunk Contest, Then Built a Tool to Choreograph Dunks](https://blog.subzerodev.com/i-built-a-dunk-contest-then-built-a-tool-to-choreograph-dunks/)
