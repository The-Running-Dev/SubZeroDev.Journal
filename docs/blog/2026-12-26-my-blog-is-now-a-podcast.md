---
title: "My Blog Is Now a Podcast, and Nobody Has to Read It"
description: "From a Journal article to a locally generated, reviewed and published podcast episode, with real measurements of narration quality and publishing reliability."
slug: my-blog-is-now-a-podcast
authors:
  - subzerodev
date: 2026-12-26T00:00:00Z
tags:
  - blog-publishing
  - automation
  - workflow
  - development
---

Yesterday I wanted this blog to read itself. Today I can open the podcast in Apple Podcasts using its RSS address. I am now fiddling with the voice instead of wondering whether I can generate a recording and publish it. That's a rather lovely change in the nature of the problem.

<!-- truncate -->

[The Contamination Effect](https://blog.subzerodev.com/the-contamination-effect/) describes what happened when one narration experiment infected several other projects. This is the follow-up about the thing that actually works: a local n8n workflow that turns an article into a reviewed, published audio file.

The [podcast RSS feed](https://podcasts.subzerodev.com/blog/feed.xml) is the way I access it. I added it by URL in Apple Podcasts; this is not a claim that it already appears in Apple's podcast directory.

## The pipeline

The article itself is still the source. I don't need the system to rewrite my voice into a generic podcast script just to read it aloud. The text preparation code preserves what is to be spoken, removes things that don't belong in a spoken episode such as source-code blocks and tables, and treats headings, lists and paragraphs differently.


```mermaid
flowchart TD
    J["Journal articles and source text"] --> S["List recent posts or select older article"]
    S --> T["Prepare readable text"]
    T --> V["Local Pocket TTS voice service"]
    V --> M["MP3, text and metadata"]
    M --> D["Discord preview"]
    D --> A{"Keep this recording?"}
    A -->|No or expires| X["Decline"]
    A -->|Yes| L["Local approved artifact"]
    L --> U["Publish audio to staging"]
    U --> C["Verify public audio"]
    C --> F["Update RSS feed"]
    F --> R["Public podcast player"]
```

This is not a general-purpose Narration service yet. It is a concrete implementation with its own local speech container, an actual Podcast workflow and a publisher. I described other consumers in the previous article because the repetition is beginning to suggest what could be extracted, not because they have already been integrated.

Run the workflow and it lists the 15 newest eligible articles. I choose one (or provide an older article), let it render, and get the audio and spoken text back in Discord. If the file is too large to attach, the workflow gives me a link. I approve or discard it. An unanswered review expires after seven days. The approved MP3 lives locally before publishing the media.

## The voice is an engineering problem too

There is a tremendous difference between producing speech and producing something worth listening to. The initial evaluation in [PR #31](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/pull/31) used two actual posts and three voices. The reported results:

| Observation | Result |
| --- | --- |
| Audio recordings | 6 |
| Recording duration | 3:13 to 11:27 |
| Generation throughput | 1.7–2.7 times real-time playback |
| Long silence | No silence over 3 seconds in those samples |
| Loudness | -17 to -19 LUFS |

That was a sample experiment, not a guarantee of how every future episode will sound. Nobody had checked every word by hand.

I found the reading needed work. The implementation went through controls for speech rate, silence, sentence boundaries, pitch outliers and loudness. At one stage the reader sped up every sentence by the same amount, which was not what I wanted. A dense sentence and a short item in a list shouldn't be treated alike.

The December 26 pacing change in [PR #41](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/pull/41) compares identical Pocket TTS takes, isolating the processing change rather than comparing two independently generated performances.

| Measurement for Even Genies Require Explicit Wishes | Before | After |
| --- | ---: | ---: |
| Total pauses of at least 140 ms | 47.9 s | 32.3 s |
| Full recording | 212.2 s | 208.7 s |

The final line also gained about 1.2 seconds. Reducing the sum of long pauses while preserving a useful ending matters more than simply reading everything faster. The change retained wording across all 34,920 compared parts of 320 posts; that is a text-preservation check, not 320 audio recordings audited by an independent listener. The PR reports 168 tests passing and additional audio checks in the publishing test suite. Existing recordings are not silently replaced when I tweak the voice.

## Publishing without exposing the workflow runner

My n8n stack is still local. Listeners don't need to reach it, and they certainly don't need to use my AI agent or local voice model.

The publishing step stages an MP3, verifies its bytes, promotes it into public storage, checks that the actual public media is retrievable, and only then updates the feed. A failed transfer must not advertise an episode that nobody can play. This is why the RSS update is not simply another parallel node after synthesis.


```mermaid
sequenceDiagram
    participant W as Podcast workflow
    participant P as Publisher
    participant M as Public media store
    participant R as RSS
    W->>P: Approved episode
    P->>M: Stage, verify and promote audio
    P->>M: Check retrievable media
    alt Media verified
        P->>R: Publish feed entry
    else Media unavailable
        P-->>W: Report failure, retain prior feed
    end
```

In [PR #38](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/pull/38) the publisher moved from a never-configured object-store plan to SFTP publication and read-only serving by the website. I need the transfer/rename and publication verification properties, not another storage product merely for a podcast. That PR reports ten checks with a real test SSH server and nginx, and 23 of 23 integration tests using real n8n with stand-ins. It explicitly had not tested the public VPS in that test run. My own subsequent Apple Podcasts playback is real usage, not that fixture test.

The [apex serving change](https://github.com/The-Running-Dev/SubZeroDev.com/pull/196) documents the public serving boundary. Details of the local setup and private credentials aren't part of the public distribution.

## What comes next is a different project

I'm still tuning voices. The newer proposed show identity, artwork and disclosure metadata are tracked separately in [PR #42](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/pull/42) at this writing; it is not necessary to claim those changes already went live to demonstrate the working feed.

A provider-neutral narration service, word-level timing, multiple fictional voices, reading along in BibleStudy and talking to Adventures are interesting because there is an actual working audio pipeline to build upon. They remain proposed integration work, not capabilities of this episode generator. Voice rights and clearly disclosed synthetic performance also matter independently of whether a voice model can make a sound.

I started with an article, got a working podcast, and now I have choices about how much of the infrastructure can be reused. That's the same thing I keep finding in [Project Atlas](https://blog.subzerodev.com/emergent-architecture-and-the-master-plan-i-never-wrote-v2/). A useful component creates opportunities that didn't have to be predicted when I first built it.

Implementation: [Podcast workflow](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/blob/cb63790bb2f886bbc85d5a980af6e3d5281a4fa4/workflows/podcast.json), [speech processing](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/blob/cb63790bb2f886bbc85d5a980af6e3d5281a4fa4/voice/server.py), [publisher](https://github.com/AbsoluteZeroDev/SubZeroDev.Workflows/blob/cb63790bb2f886bbc85d5a980af6e3d5281a4fa4/voice/publish.py) (restricted source). The feed is the public output.

## The series

- [I Built My Own AI Workflow Infrastructure with n8n](https://blog.subzerodev.com/i-built-my-own-ai-workflow-infrastructure-with-n8n/)
- **My Blog Is Now a Podcast, and Nobody Has to Read It (this article)**
- [I Automated the Part of Job Hunting I Hate](https://blog.subzerodev.com/i-automated-the-part-of-job-hunting-i-hate/)
- [My Software Ecosystem Now Reports to Me Every Morning](https://blog.subzerodev.com/my-software-ecosystem-reports-to-me-every-morning/)
- [An Outage Is Not an Invitation to Create More Noise](https://blog.subzerodev.com/an-outage-is-not-an-invitation-to-create-more-noise/)
- [AI Can Ask Permission Without Holding Everything Else Hostage](https://blog.subzerodev.com/ai-can-ask-permission-without-holding-everything-else-hostage/)
- [Skill Intake, Not Skill Trust](https://blog.subzerodev.com/skill-intake-not-skill-trust/)
- [I Built a Dunk Contest, Then Built a Tool to Choreograph Dunks](https://blog.subzerodev.com/i-built-a-dunk-contest-then-built-a-tool-to-choreograph-dunks/)
