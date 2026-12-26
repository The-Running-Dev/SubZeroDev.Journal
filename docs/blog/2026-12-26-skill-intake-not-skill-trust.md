---
title: "Skill Intake, Not Skill Trust"
description: "Turning inspection-first third-party skills into a concrete AgentKit reference-only intake gate without pretending that review is a sandbox."
slug: skill-intake-not-skill-trust
authors:
  - subzerodev
date: 2026-12-26T00:00:00Z
tags:
  - security
  - development
  - architecture
  - ai
---

A few days ago I wrote about [AI skills, malware and the art of not panicking](https://blog.subzerodev.com/ai-skills-malware-and-the-art-of-not-panicking/). I don't want to install some random package of instructions and scripts just because it has an interesting name and somebody on the internet says it's useful. I also don't want to pretend that I can fix the entire supply-chain security problem by having an LLM read a file.

<!-- truncate -->

The engineering problem seemed rather more concrete: how can I acquire material for inspection without implicitly installing it, record what I reviewed, and make sure a later revision isn't approved merely because the earlier one was?

This is now implemented in [AgentKit](https://github.com/The-Running-Dev/SubZeroDev.AgentKit) as a third-party skill intake gate. I have deliberately not called it a skill trust system.

## Separate acquisition, inspection and authority

Three different things are often conflated. I can obtain a collection of bytes to examine. I can form a judgment about those bytes. I can authorize a bounded operation using them. The third thing does not follow automatically from the first two.

AgentKit captures input that I have supplied locally, whether from a local Git object store or directory. It fingerprints the snapshot and analyzes it as data without checking out or running the candidate. It rejects material outside the supported reference-only scope, including scripts, executable files, dependency manifests, submodules, host configuration, unresolved link conditions and requests for additional capabilities.

There is deliberately no operating mode where a skill's own text can make itself trusted.


```mermaid
flowchart TD
    C["Locally supplied candidate"] --> S["Stage exact snapshot and fingerprint"]
    S --> I["Inspect as untrusted data"]
    I --> B{"Blocking findings?"}
    B -->|Yes| X["Refuse activation"]
    B -->|No| R["Review findings"]
    R --> A["Deliberate approval of exact snapshot"]
    A --> V["Activate for reference reading only"]
    V --> Q["Verify integrity on each read"]
    Q --> T["Return text labelled untrusted"]
    V --> Z["Revoke: later read refused"]
    N["New revision"] --> D["Stage and diff"]
    D --> I
```

The candidate is not registered in the agent host as executable instructions. The entire currently supported capability is reading approved reference text. The tool can't grant a candidate the ability to run commands, access credentials or make network requests, and it doesn't attempt to prove that instructions in the returned text are benign.

## A pinned revision tells me what, not who

I can inspect some content, record a decision about it, and later check that the exact content hasn't changed. A hash can tell me whether the content corresponds to a fingerprint. It can't tell me that its publisher is who they claim to be, that their account hasn't been compromised, or that a deceptively worded instruction is going to be safe.

Likewise, a terminal approval is deliberate interaction, not proof of the identity of the human. Someone who has the underlying operating system privileges might be able to modify the stored approval state. A revoked artifact can't be fetched again through the gate, but nobody can magically recall a copy of the text an agent already consumed. The [actual documentation](https://github.com/The-Running-Dev/SubZeroDev.AgentKit/blob/main/docs/skill-security.md) names those limitations instead of concealing them.

A revision update is therefore a new intake. The diff shows changed content and relevant recorded metadata, but the upstream tag moving doesn't itself change what is approved. The automatic update policy for AgentKit isn't permission to automatically approve new third-party content.

## From a principle to three merged implementation slices

| Slice | Implementation | Reported checks |
| --- | --- | --- |
| [S66](https://github.com/The-Running-Dev/SubZeroDev.AgentKit/pull/653) | Capture, quarantine and inspect a candidate | 222 passed, 3 skipped |
| [S67](https://github.com/The-Running-Dev/SubZeroDev.AgentKit/pull/655) | Review, approve, activate, verify, read and revoke | 257 passed, 3 skipped |
| [S68](https://github.com/The-Running-Dev/SubZeroDev.AgentKit/pull/657) | Compare a revision and enforce the intake policy through installation/update procedures | 522 passed, 3 skipped |

These are counts from each PR's changed-test suite, not three disjoint test sets. The S68 record includes an independent review and targeted re-review resolving eight findings. The S67 PR explicitly says no human typed a real approval in its test; the tool used controlled terminal tests. The subsequent [design reconciliation](https://github.com/The-Running-Dev/SubZeroDev.AgentKit/pull/659) brought the documented implementation into line and left an executable-bit metadata question as a follow-up. There are still known false positives and limitations in the capture and parsing rules.

The concrete entry point is [skill-intake.ts](https://github.com/The-Running-Dev/SubZeroDev.AgentKit/blob/main/tools/skill-intake.ts). The documentation has the exact inspect, review, approve, activate, verify, read, diff and revoke commands. I am much more interested in making those operations observable and testable than in putting a green 'safe' badge on a skill.

## Approval is not transitive

A third-party skill allowed to be read as reference text does not acquire permission to operate my computer. It does not get to transfer that permission to another skill, to a model or to a workflow. If an AI subsequently proposes an external tool action, that is a different decision, handled by the execution boundary.

That same principle applies to the n8n system I've been building, but it does not mean AgentKit's intake gate is already integrated with the Workflows runtime. I can use the two as independently useful capabilities. The contracts have distinct jobs.

I want to be able to make an informed decision about using a skill. Inspection produces evidence, not trust. Approval grants a bounded scope, not authority to invent new privileges. A receipt is not a sandbox.

That is a much smaller problem than guaranteeing semantic safety. It's also a problem I can actually implement and test.

## The series

- [I Built My Own AI Workflow Infrastructure with n8n](https://blog.subzerodev.com/i-built-my-own-ai-workflow-infrastructure-with-n8n/)
- [My Blog Is Now a Podcast, and Nobody Has to Read It](https://blog.subzerodev.com/my-blog-is-now-a-podcast/)
- [I Automated the Part of Job Hunting I Hate](https://blog.subzerodev.com/i-automated-the-part-of-job-hunting-i-hate/)
- [My Software Ecosystem Now Reports to Me Every Morning](https://blog.subzerodev.com/my-software-ecosystem-reports-to-me-every-morning/)
- [An Outage Is Not an Invitation to Create More Noise](https://blog.subzerodev.com/an-outage-is-not-an-invitation-to-create-more-noise/)
- [AI Can Ask Permission Without Holding Everything Else Hostage](https://blog.subzerodev.com/ai-can-ask-permission-without-holding-everything-else-hostage/)
- **Skill Intake, Not Skill Trust (this article)**
- [I Built a Dunk Contest, Then Built a Tool to Choreograph Dunks](https://blog.subzerodev.com/i-built-a-dunk-contest-then-built-a-tool-to-choreograph-dunks/)
