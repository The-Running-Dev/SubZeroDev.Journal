---
title: "I Just Wanted to Apply for a Job"
description: "I found a job at n8n, started building an application platform, and decided that their own technology ought to be part of the evidence for hiring me."
slug: i-just-wanted-to-apply-for-a-job
authors:
  - subzerodev
date: 2026-12-24T10:00:00Z
tags:
  - work-career
  - absurd
  - development
  - architecture
  - automation
  - workflow
---

I found a Staff Platform Engineer, Agentic Engineering position at n8n. The sensible thing to do would have been to update my CV, write a cover letter, and submit an application. Naturally, I'm building another fucking software platform instead.

<!-- truncate -->

## In fairness, I was going to build it anyway

I'd been looking at remote jobs in Spain and elsewhere. The n8n position caught my attention because a considerable amount of what they're looking for aligns with things I've been working on: developer infrastructure, the use of AI agents in engineering, repeatable workflows, reusable integrations, and how you establish that the things those agents produce actually work.

I've been a software engineer for more than 25 years. My CV is already fairly extensive. My portfolio has become somewhat ridiculous.

And I wasn't starting from nothing with the job search itself.

I'd already developed skills to look for jobs on a schedule, and another to take a job description, compare it with my master CV in YAML, and identify the experience relevant to that particular position. The CV, the project catalog, the portfolio, and the development journal already exist. So do the architectural decisions and a considerable amount of engineering evidence behind them.

What I hadn't done was put all of those pieces together.

I'd been thinking about doing exactly that for some time. The n8n application gave me an excuse to do it now.

Which is a somewhat more accurate account than saying I saw a job advertisement and decided to build a platform to impress the company.

## The cover letter has acquired an architecture

People normally submit a CV and a cover letter. The CV tells you what they've done, and the cover letter attempts to explain why any of it is relevant to the position.

I thought, why not make the latter a page?

Not a video of me explaining why I'm wonderful. An actual page that takes the requirements of a particular job and shows how my experience maps to them. Where a claim is supported by a project, show the project. Where it's supported by a decision, show the decision. Where I have measurements or test evidence, show the evidence. And where I don't have it, don't have an LLM manufacture it for me.

I'm calling the workspace for putting these applications together Application Studio. The first application is n8n, but the platform is intended to be reusable for other roles and companies.

I also don't expect everybody to spend half an hour reading about the evolution of my development infrastructure.

The application has three intended reading depths:

- The summary: a very short read, originally envisioned as thirty seconds. Why this role, what I bring, and why it's worth looking further.
- The intermediate version: the engineering case, with the most relevant experience, projects, and supporting evidence. The current content brief aims for five to seven minutes of primary reading.
- The full fucking enchilada: the technical dossier, including architecture, development history, engineering practices, measurements, and the actual relationship between the employer's requirements and what I've done.

The important bit is that I'm putting the full version together first. The shorter versions come from that same body of evidence. They aren't three independently invented versions of my professional history.

A recruiter can skim it. A hiring manager can examine the relevant experience. Somebody interested in how the systems were actually designed and implemented can keep going.

And I can stop trying to make an entire career fit into a fucking paragraph.

## The prospective employer becomes part of the evidence

This is where it gets particularly amusing.

I started setting up n8n because I want to use their product before applying. I already have systems that collect information, manage project knowledge, execute AI-assisted tasks, and help me operate the infrastructure around my projects.

There are four initial workflow families I'm developing around n8n:

- Job discovery, ranking opportunities, and drafting tailored CVs from my existing career material.
- A digest of engineering activity, built around information my existing project-tracking infrastructure already collects.
- Operational triage, combining alerts and deployment problems into something I can actually use.
- Turning selected notes into journal drafts for review.

There is also the broader application workflow: taking a vacancy, identifying relevant evidence, keeping track of the application, and assembling the page. I want to be able to use the same orchestration capabilities in my ongoing work with project briefs and engineering handoffs.

There is no particular appeal in writing another collector for information I already collect. The interesting part is what n8n can do with it, and how it can fit into the systems I already have rather than require me to rebuild those systems.

As of writing, this is in progress. The AI-worker foundation is in the main branch of the workflow project. The next implementation branch contains the job-submission and dispatch machinery, with tests for repeated submissions and competing workers. The end-to-end n8n workflows are the work ahead, not something I'm claiming to have already completed.

When those workflows are running, I want to include their actual exports and execution evidence in my application. Not a screenshot of a workflow somebody drew because it looked nice.

You want to know whether I can work with your technology? Here's what I'm building with it.

You want examples of AI integration, automation, and software architecture? Well, here's a real problem, here's the existing infrastructure it needs to interact with, and here's how I'm using your product to solve it.

The application is the output. The platform is the portfolio project. The workflows are part of the evidence.

Their own technology is going to help produce the thing explaining why I think we should work together.

I find that fucking hilarious.

## Did you actually build all this?

Something occurred to me while putting the application together.

If a recruiter or an engineer looks at the portfolio, the journal, and the scope of the work, are they actually going to believe all of it?

I have been using AI extensively to build these systems. That's not a confession I've been saving for the interview. It's part of the engineering work itself.

I have written plenty of software manually in my life. Whether I personally typed every line of a particular implementation is a different question from whether I defined the problem, made the architectural decisions, directed the work, established the boundaries, and determined what counted as an acceptable result.

Nor does a great deal of generated code automatically constitute a good system.

That is exactly why I started developing the engineering methodology, reusable tooling, verification processes and infrastructure in the first place. A repository existing is not proof that its software works. A test written is not a test passed. Having an architecture diagram doesn't mean every box is running in production.

The point of the application is not to throw a gigantic collection of repositories at somebody and expect them to be impressed. It's to give them a way to examine the relevant work and decide for themselves.

Especially for a role concerned with agentic engineering, I find this distinction rather relevant.

## And the atlas has acquired another box

Yesterday's [Project Atlas V2](https://blog.subzerodev.com/emergent-architecture-and-the-master-plan-i-never-wrote-v2/) was an attempt to account for the architecture that has emerged across my projects.

The increasingly funny part of this is that I keep finding uses for components I originally designed to solve quite different problems.

The structured CV and project data were meant to support my portfolio. The journal was meant to document what I was doing. The project infrastructure was meant to help me develop and operate software. The agent integration was meant to let me use AI in that work. The job-search skills were meant to save me some time looking for employment.

Now those things can contribute to a platform for applying for employment.

I don't need all of them to become part of a giant inseparable system. The application workspace and the workflow orchestration have different jobs. But the ability to reuse what already exists, rather than begin every new project with an empty directory, is precisely the sort of thing I've spent years trying to achieve.

This is another example of the contamination I was describing in the Atlas. One useful thing becomes useful somewhere else.

And if n8n never responds?

I will still have the application platform I intended to build anyway, real experience of their product, reusable workflows for several things I need to do, and a considerably better way of applying for the next job.

Apparently, I can't even look for employment without accidentally starting another software project.

I was supposed to submit a cover letter.
