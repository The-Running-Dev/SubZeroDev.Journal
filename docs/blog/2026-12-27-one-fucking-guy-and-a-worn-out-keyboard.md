---
title: "One Fucking Guy and a Worn-Out Keyboard"
description: "Twenty-six pull requests in two days, a website that looks like it has a company behind it, and the keyboard I barely use anymore."
slug: one-fucking-guy-and-a-worn-out-keyboard
authors:
  - subzerodev
date: 2026-12-27T18:39:00Z
tags:
  - ai-assisted-engineering
  - development
  - absurd
  - work-career
---

This is what happens when you give a fucking maniac access to almost unlimited AI. Almost unlimited, because I managed to run out of that too. I was looking at SubZeroDev.com today, trying to remember what I'd had built in the last two days, and genuinely couldn't remember all of it. I had published an update to Project Atlas four days earlier. I think I'll wait another week before attempting the next one.

<!-- truncate -->

## What the Fuck Did I Build This Weekend?

I asked an AI to look at the actual source repository rather than try to reconstruct the last two days from our conversations. If I can't remember what has changed, at least Git can.

Here is what happened in the [SubZeroDev.com repository alone](https://github.com/The-Running-Dev/SubZeroDev.com/compare/51163bd...9c36b13) on December 26 and 27:

| Measurement | Result |
| --- | ---: |
| Merged pull requests | 26 |
| Saturday | 12 |
| Sunday | 14 |
| Files changed | 112 |
| Lines added | 7,352 |
| Lines removed | 2,149 |

This includes tests, specifications, design decisions and changes to existing functionality, not seven thousand lines of brand-new application code. Nor is the number of lines a measure of how good the software is. It is, however, an indication of why I am having trouble keeping my own website straight in my head.

The Contact page has a working email form backed by a Cloudflare Worker and Turnstile. There is now a self-hosted Chatwoot integration, and the repository supports WhatsApp and appointment booking through Cal.com or Calendly. The chat configuration has been enabled; WhatsApp and booking are deliberately still switched off until their real-world checks are done. The contact form is not dependent on those channels.

There is an entire [Consulting section](https://subzerodev.com/consulting/) now: sixteen routes, eight service areas, four ways of engaging with me, three commercial case studies and examples of the engineering behind the SubZeroDev projects. The commercial case studies describe work from my previous employment, not imaginary clients of SubZeroDev.

The [investor presentation](https://subzerodev.com/investors/) now uses the reusable Presentation package, with content from a separately maintained, version-pinned data source.

The website also has a [catalogue of 24 published projects](https://subzerodev.com/in-the-wild/), added on Christmas Day, with screenshots and links to the actual sites. The [Echo System](https://subzerodev.com/ecosystem/) and [Contamination](https://subzerodev.com/contamination/) sections continue to explain the relationships between those projects.

Then there is the job-application publishing system. One structured dossier per role, three levels of detail, evidence linked to actual projects, diagrams, and an isolated publication workflow that pins the reviewed document by commit and checksum. n8n and Ashby are pinned; Grafana is in preparation.

And because apparently the website needed a podcast server too, its infrastructure now supports a dedicated hostname, RSS, MP3 episodes, artwork and listening-platform listings. The publisher belongs to the Workflows repository.

The contact-channel pull request alone reported 910 passing unit tests, plus build and link verification. That does not establish that every external integration works perfectly in production. It establishes considerably more than a collection of screenshots and optimistic intentions.

This is not a report on what happened across the entire ecosystem. This is the fucking website.

## The Testimonials

I was reading the [Testimonials page](https://subzerodev.com/testimonials/) today and started laughing. There are forty of them now, organized into Clients, Colleagues, Famous Names, and Things and Creatures. They even have their own filtering interface.

These are deliberately fictional testimonials, not endorsements.

> I requested a minor website change. Three days later they had built a game engine.
>
> — Former Client

> They refactored the invoice.
>
> — Accounts Payable

> The documentation is excellent. It is also longer than the software.
>
> — Technical Writer

> Please stop putting me in JSON. I have a family.
>
> — The Concept of a Weekend

I don't know how the weekend is going to feel about this article being another artifact in a publishing pipeline.

The heading above the entire page is:

**You Can Absolutely 1,000% Believe Something Written on a Page of Internet.**

It amused me that the fictional testimonials were beginning to sound suspiciously like descriptions of actual engineering activity.

## Nobody Is Going to Believe This Shit

Some time ago, a recruiter looked at my CV and expressed disbelief that one person could have done all the things listed on it. That was just the CV. There was no Project Atlas in front of this person, no collection of live products to explore, no set of repositories to inspect.

Now imagine somebody from n8n, or any other company, finding the website and following the links. There are game and simulation systems, developer tooling, Windows applications, shared application infrastructure, publishing infrastructure, licensing and update components, build and deployment systems. There are separate documentation sites, design documents, contracts, tests, release histories and a Journal explaining how this whole thing got out of hand.

I wonder how many people they would assume work here. Ten? Twenty? Thirty?

It's one fucking guy.

And no, I did not personally sit down and type every line of code in those repositories. That would be an absurd claim. The ideas, architectural decisions, engineering constraints, reviews and direction are mine. I work with LLMs to implement them, and I don't particularly care to hide that.

Can the products be better? Fucking always. Do they all have every feature an enterprise customer might require? I certainly wouldn't claim that. The maturity varies by project, and the fact that an application is deployed does not prove that it is ready for every possible use.

But these are real implementations. You can go to the deployed products and use them. You can inspect the publicly available source and see how the systems are designed and how they have evolved. You can evaluate whether any of it is useful or well engineered independently of what I put on my CV.

I find it hilarious that the amount of evidence might itself become the next credibility problem.

## The Human Interface Layer

Earlier today I was talking to a friend about keyboards. Some of his colleagues buy fancy keyboards, use Emacs, and spend time learning shortcuts. We got onto the subject of IDEs.

I realized that for much of the last week or two, I haven't been bothering much with the keyboard at all.

I just fucking talk to the thing.

I have Visual Studio, VS Code, JetBrains Rider and WebStorm. I still install them whenever I install Windows. It is almost a reflex after a couple of decades as a software engineer.

I haven't actually opened them in something like eight months, possibly a year.

And here is the highly sophisticated piece of engineering equipment behind this apparent software company.

![My five-year-old Logitech keyboard, with numerous letters worn completely off the keys.](./assets/one-fucking-guy-keyboard.jpg)

The keyboard is about five years old. A good number of the keys no longer have labels. They have been worn off through use.

I used to need those keys constantly. These days, the keyboard isn't even the primary interface through which I do much of my engineering work.

For a considerable amount of it, I speak. I describe a feature, explain how I want the components to relate, talk through a contradiction, ask for a design or challenge the results. The actual work still requires precision, review, test evidence and judgment. That hasn't disappeared because I stopped physically typing much.

The keyboard has simply become less important.

## Another Week Before Atlas

The SubZeroDev website has acquired the appearance of an organization. It has a consulting operation, an investor presentation, customer communications, a publishing system, a portfolio of independently accessible software and infrastructure connecting all these things.

Meanwhile, I am sitting here with a five-year-old Logitech keyboard missing half its useful letters, four IDEs I install and don't open, and an AI subscription whose limit I somehow managed to reach.

I think I will give Project Atlas another week.

Although, judging by the last two days, that may turn out to be a fucking terrible idea.

Well, why not?
