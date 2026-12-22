---
title: "The Agentic Team Is the System"
description: "Patrick Farrell's process-first approach to agentic business operations has an engineering counterpart: projects as code, durable context, independent review, reusable tools, and the freedom to build more interesting things."
slug: the-agentic-team-is-the-system
authors:
  - subzerodev
date: 2026-12-22T00:00:00Z
tags:
  - ai-assisted-engineering
  - automation
  - projects-as-code
  - architecture
  - development
---

Patrick Farrell shared an article called [How to Build Your Agentic AI Team in 2027](https://www.iampatrickfarrell.com/blog/how-to-build-your-agentic-team-in-2027). I read it, looked at what he has built with [Adhara](https://adharaweb.com/), and recognized quite a few things.

Not necessarily the things he'd built. The decisions behind them.

Patrick is looking at the processes involved in running a business. I've been looking at the processes involved in building software. He has an infrastructure through which agents can manage business operations. I have been gradually assembling an infrastructure through which agents can participate in software engineering.

It occurred to me that an article about the first of those things could be a rather good introduction to the second.

<!-- truncate -->

## Before You Hire the Artificial Staff, Give Them Somewhere to Work

One of Patrick's points is that you should understand a process before asking AI to execute it. Document it, simplify it, identify the operations that require judgment, and build tools to perform the operations that don't.

Adhara is a practical expression of that idea. His public documentation describes a connected backend for contacts, content, scheduling, proposals, commerce and automation, with APIs, webhooks and MCP available to the software interacting with those capabilities. [Gravity](https://www.thegravityframework.com/) provides a starting point for the websites that can sit in front of it. The mobile app is another way of interacting with the business.

I like the relationship between those things. An agent does not need to invent a CRM every time somebody sends an inquiry. It doesn't need to invent a checkout system because a customer has agreed to buy something. It needs a meaningful business operation, permission to perform it and a way to know what happened.

I have essentially the same problem when an agent wants to release a Windows application.

Build the installer. Sign it. Run the acceptance scenario. Publish the release if the appropriate conditions are satisfied.

Why the fuck would I want a language model to reconstruct that procedure each time?

I want it to invoke an operation that somebody has already engineered, inspect the outcome and stop if something isn't as expected. I don't want it to decide that an unsigned installer is probably close enough.

This is why the most interesting part of building an agentic team, to me, isn't giving the individual agents increasingly elaborate personalities.

It's building the system in which they can be useful.

## Projects as Code

In July, I published a rather extensive [AI-assisted engineering workflow](https://blog.subzerodev.com/ai-assisted-engineering-workflow/). It was an attempt to document the operating model emerging from what I was doing, not a declaration that I had worked out the future of software development.

One of the ideas in that series was **Projects as Code**.

We already know how to keep source code under version control. We've learned to describe infrastructure and deployment declaratively. Why not extend that to the way the project itself is developed?

Consider everything an engineer needs to know when joining an existing project:

- What are we building, and why?
- What are the architectural boundaries?
- What decisions have already been made?
- What does the system promise to its consumers?
- What work remains, and what constitutes an acceptable result?
- How do we build, test, review, release and recover it?

If the answers exist primarily in the head of the person managing the project, every additional worker needs that person to explain the project again.

An AI agent makes it spectacularly easy to repeat that exercise. Open ten conversations and you can explain the same fucking thing ten times.

Alternatively, put the relevant knowledge into the project.

The July workflow covered [specialized roles and the delivery pipeline](https://blog.subzerodev.com/ai-workflow-roles-and-pipeline/), [declarative infrastructure and intelligent work](https://blog.subzerodev.com/ai-workflow-architecture/), and [how to measure the result](https://blog.subzerodev.com/ai-workflow-metrics/). The [roadmap](https://blog.subzerodev.com/ai-workflow-state-and-roadmap/) describes the direction I was trying to take: repositories that contain not only the software, but a significant portion of the system that produces and operates it.

Several months later, many of those ideas have acquired considerably more concrete shapes.

## AI Made Me Design More

One of the stranger criticisms of AI-assisted development is that apparently I'm doing less engineering because I'm typing less code.

I wrote about this in [Vibe Coding, Apparently](https://blog.subzerodev.com/vibe-coding-apparently/). The opposite has been my experience. The cost of exploring an architecture has fallen so dramatically that I find myself exploring more architectures, making more decisions explicit and experimenting with things I would previously have left alone.

Unfortunately, the cost of implementing a bad architecture has also fallen.

If I give an agent a vague idea and disappear for half an hour, it can produce a substantial implementation based on a decision I never made. What would once have been a conversation about a questionable assumption is now a repository full of perfectly functional software doing the wrong thing.

So I have progressively formalized the front end of my development process through [AgentKit](https://github.com/The-Running-Dev/SubZeroDev.AgentKit).

The way I work today is roughly this:

1. Explore the idea and interview me about what I actually want.
2. Establish the brief, including what the project is deliberately not attempting.
3. Develop the architecture and document its decisions.
4. Write the contract: the behavior, invariants, boundaries and failure conditions.
5. Where warranted, have an independent model challenge the design and adjudicate its findings.
6. Break the settled design into implementation slices, each with acceptance criteria.
7. Give an implementation agent the relevant artifacts and let it build the slice.
8. Test the behavior, review the result, resolve findings and deliver through the repository's normal gates.
9. Record useful lessons and capture repeatable operations for the next project.

There is an important separation in there.

Design is a place for ambiguity. I actively want alternatives, inconvenient questions, obscure edge cases and somebody pointing out that my two most important requirements cannot coexist.

Implementation is a considerably less interesting place to discover that we never agreed what the product does.

That's why the brief, design and contract are separate artifacts. An implementation agent should not silently turn an architectural decision into an implementation detail. If the code reveals a genuine problem with the design, that is useful evidence. It is not necessarily permission to change what the rest of the system expects.

I've written more recently about how I arrived at this rather accidentally in [I Didn't Plan Any of This](https://blog.subzerodev.com/i-didnt-plan-any-of-this/).

The methodology isn't sacred. It exists because I encountered enough failures to want a better way of working.

## The Person Reviewing the Drawing Shouldn't Still Be Drawing It

I use different models for architecture, implementation and review, although I don't particularly care what job titles they have.

Sometimes Codex prepares a design and Opus challenges it. Sometimes the direction is reversed. Sometimes there is a good reason to introduce a fresh session even when the underlying model is the same.

What matters is which context the reviewer receives and what it is supposed to examine.

If an agent has spent an evening arguing that a design is sensible, then asks itself whether the design is sensible, I haven't necessarily acquired another perspective.

I've acquired another paragraph.

The artifact is the handoff. Give the next worker the relevant brief, contract, revision and evidence rather than the previous worker's entire argument for why it did a magnificent job.

And independent review doesn't mean automatic opposition. I've already written about how entertainingly unhelpful an AI can become when it starts [red-teaming things I never said](https://blog.subzerodev.com/ai-red-teamed-things-i-never-said/).

A finding needs a claim, evidence and a consequence. A valid defect is worth addressing. An invented requirement isn't. Two models arriving at the same answer isn't proof that the answer is correct.

The review is there to improve the work.

I have no interest in establishing an administrative department whose principal output is an increasingly long conversation between two language models.

## Your Agent Is Not Your Project Memory

A similar distinction applies to memory.

In [Your AI Is Not Your Project Memory](https://blog.subzerodev.com/your-ai-is-not-your-project-memory/), I asked a question that has become something of a design principle for me: can the project survive starting a fresh conversation?

There's nothing wrong with a long discussion. Some of my most interesting ideas have emerged from conversations in which we've wandered through half a dozen possibilities I hadn't considered.

But a transcript contains discarded approaches, misunderstood questions, corrections, speculation and things I said before I discovered that I was wrong.

It is evidence of how we got somewhere. It is not necessarily an authoritative description of where we are.

The current brief, contract, decisions, code, tests and progress record need to be maintained independently of it.

That was part of the impetus for MemoryKit: durable memory with identity, provenance, scope and a lifecycle, accessible to applications and different AI hosts. It complements my Notes repository, project documentation and version-controlled design artifacts; it doesn't make any of those things unnecessary.

I want to be able to talk through a rendering-engine problem in one tool, capture the interesting findings, challenge a design in another and hand a constrained task to an implementation agent without treating the original conversation as an operating system.

The new worker still has to inspect the actual project and establish what is true. An old memory saying that a test passed is not the test result for today's revision.

This also makes replacing a model a much less dramatic proposition.

The model is not the home of the project.

## Contamination

There is another aspect of all this that I find particularly enjoyable.

The projects keep contaminating one another.

An irritation encountered while developing one application turns into a reusable capability. That capability makes another application easier to build. The second application exposes a constraint we hadn't considered in the first.

And around we go.

In December I asked for a map of my projects and got back an [architecture atlas covering 47 projects and local initiatives](https://blog.subzerodev.com/emergent-architecture-and-the-master-plan-i-never-wrote/). It contained six diagrams and, rather to my amusement, evidence of a coherent architecture that I hadn't sat down and planned as a whole.

The game engine became a foundation for multiple consumers. Adventures owns the player's experience and saves; content is published independently; service contracts let other consumers work with the same model. Desktop applications such as a disk cleaner and a Gothic game share update and licensing capabilities. Web projects consume common presentation and structured-data tooling. CI and deployment use shared automation.

Workspace helps establish the environment in which the work happens. AgentKit establishes the development process. Dashboard helps me restore the context of projects I haven't touched recently and examine their evidence.

The shared updater doesn't need to know whether the product it is updating cleans a disk or contains something unpleasant in a dungeon.

That separation is enormously valuable when the next development task goes to an agent. The agent doesn't have to design another updater. It has a component, an interface and an existing ownership boundary.

Of course, sharing a component doesn't eliminate the consequences of changing it. It makes them worth understanding. A successful unit test on an updater is not the same thing as upgrading a real installed application. A game-engine change deserves more evidence than the fact that I can still start a new game; somebody's old save needs to work as intended.

The test is the actual behavior. The beautiful diagram is merely a useful thing to have while figuring out why the behavior is broken.

## Automating the Automation

In the July article I described a practice that has continued to shape the way I work: perform a complex task successfully, examine what was actually required, and extract the repeatable part into a reusable protocol.

A protocol can then become a skill, a script, an API or a reusable workflow.

Notice the direction of travel.

I don't need to make an AI reason about something more often simply because AI is now available. If we've discovered a way of performing an operation reliably, there may be no reason to spend model capacity performing it at all.

This very Journal is a nice example. Authoring a story involves judgment. Validating its front matter, identifying an existing slug, checking the repository and confirming a deployment are mechanically verifiable operations. The Journal has its own publishing tooling to deal with those things.

I've also had some rather entertaining experiences when that boundary hasn't worked, as documented in [I Asked It to Publish a Fucking Story](https://blog.subzerodev.com/i-asked-it-to-publish-a-fucking-story/).

I like to think of the tools themselves as a growing record of the things I got tired of doing manually.

That's the part of Patrick's approach I recognized immediately. Every capability you make reusable gives the entire environment another operation it can perform without reinventing it.

## I Don't Need an AI Management Department

There is a danger in the idea of an agentic team.

It's possible to automate a task and create more work coordinating the automation than the task originally required.

I wrote a slightly less diplomatic account of this in [I Don't Need Another Fucking Job Managing AI](https://blog.subzerodev.com/i-dont-need-another-fucking-job-managing-ai/).

I want to design things. I want to experiment. I want to see whether a ridiculous idea can become a useful thing. I don't want to spend the evening persuading an agent to follow instructions that are already documented.

That changes how I think about metrics.

How long did it take to get an accepted outcome? How many interventions were needed? Did the reviewer find a real defect? Did we spend more time restoring context than doing the work? What was the cost, including failed attempts and rework?

I'm now experimenting with local-first development, where suitably constrained implementation tasks can be attempted by smaller locally hosted models and escalated to more capable models when justified. The expensive reasoning should have a useful role. The cheaper implementation should still have to satisfy exactly the same contract.

I'm interested in the evidence from those experiments, not in declaring one model superior to another on the strength of a conversation.

If bringing another agent into the team gives me another employee to supervise, I haven't necessarily acquired another useful capability.

## The Part of Adhara That I Haven't Needed Yet

There are obvious things in Patrick's ecosystem that I haven't built in mine.

A unified record of customer relationships. A commercial lifecycle from an inquiry to a proposal, a sale and delivery. A business dashboard that can tell me which relationships or opportunities require my attention.

At present I haven't reached the point where I need customers managed by an entire system.

That's not a philosophical objection to building it. I simply prefer building solutions to problems I actually have.

What intrigues me is what could happen when those business processes eventually meet the engineering processes I already have.

Suppose someone approaches SubZeroDev about modernizing their delivery infrastructure. The information needed for a useful proposal is already distributed through my CV, portfolio, project documentation, architecture decisions, published articles and evidence of previous work.

An agent could help retrieve the relevant material, distinguish supported claims from things that need my confirmation, and prepare a proposal for a real discussion.

If an engagement follows, its agreed scope becomes the engineering brief. The brief feeds into the same design, contract and delivery process I already use. Acceptance evidence becomes part of the record of what was delivered.

The sales process and the development process become connected without requiring a model to remember six months of conversations or invent an agreement neither party made.

I can see the value of that. It's one of the interesting things I'm taking away from Patrick's article.

I can also see no particular reason to build every piece of it tomorrow morning.

## What Are We Actually Building?

I wrote in [AI Is Coming for My Job. Good.](https://blog.subzerodev.com/ai-is-coming-for-my-job-good/) that I don't feel a particular need to defend some shrinking territory of work that only a human is allowed to perform.

If these tools develop another capability that lets me attempt something interesting, wonderful. I'll examine it and see what I can do with it.

The fact that I now spend more time designing systems than manually implementing every line of them doesn't mean that design must forever remain exclusively human. It means I'm enjoying what I can do with the tools available today.

Patrick describes becoming the architect of your business. I've been discovering something analogous while engineering software: the development process itself has become another system I can examine, design, test and improve.

These systems can grow in different directions. One may support an entrepreneur operating a business. Another may support a developer building an operating framework, a desktop utility or a game engine.

They don't have to be the same system.

But the ideas travel remarkably well.

Document what matters. Give decisions an authoritative home. Build repeatable tools. Provide the right context. Check the actual outcome. Capture the lessons. Let the next project benefit from the previous one.

Then go and do something interesting with the time and capability you've acquired.

For me, that remains the point of all this.

Well, why not?
