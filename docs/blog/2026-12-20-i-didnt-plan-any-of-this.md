---
title: "I Didn't Plan Any of This"
description: "How a question about an old computer game turned into a game engine, and how developing with AI forced me to build an entirely new engineering methodology."
slug: i-didnt-plan-any-of-this
authors:
  - subzerodev
date: 2026-12-20T00:00:00Z
tags:
  - ai-assisted-engineering
  - development
  - architecture
  - automation
  - game-engine
  - philosophy
  - well-why-not
---

Today I spent most of the fucking day getting authentication, account invitations, email notifications and administrative approval working for an adventure game that nobody currently uses except me.

And somewhere toward the end of the day, I realized that I had built considerably more than I remembered building.

<!-- truncate -->

## Apparently, I'm a Game Developer Now

A year ago, if you had told me that I would be developing computer games, I would have told you that you were out of your goddamn mind.

If you had told me that I would be developing a game engine, I probably would have questioned your understanding of both my interests and my willingness to undertake unnecessary amounts of work.

My former mentor, Herb, used to tell me that I should write a game.

I had three objections.

First, I didn't think I was smart enough.

Second, it seemed like an enormous amount of work.

Third, and most importantly, I didn't want to do that enormous amount of work.

I had deliberately avoided game programming throughout my career. I understood that games were complicated, involving mathematics, graphics, physics, animation and a whole collection of other disciplines that I had never particularly wanted to explore.

And then, approximately six months ago, I opened ChatGPT and asked a question.

What would it take to build something like *Jones in the Fast Lane*?

It was an old computer game I loved. I was curious about how it worked.

The model proceeded to give me considerably more information than I had anticipated: mechanics, data structures, state management, decisions, consequences and various implementation possibilities.

And that was the beginning of a rather spectacular rabbit hole.

Because once I understood some of the mechanics, I started wondering why I would implement them for only one game.

And if those mechanics could be reusable, why couldn't other types of games use the same underlying infrastructure?

Well, why not?

Six months later, I have a fucking game engine.

## What the Hell Happened to This Project?

Today, [Adventures](https://adventures.subzerodev.com/) has an actual account onboarding system integrated with Keycloak.

Somebody can request an account, confirm their email address, and I receive a notification. Their request appears in the administration interface, where I can review and approve it.

All of that works end to end.

While looking through the administration interface, I discovered functionality I didn't even remember implementing.

I can upload campaigns, paste campaign definitions, configure external content sources, moderate submissions, synchronize the published content repository and capture sessions for deterministic reproduction.

Apparently, I built a rather substantial debugging facility somewhere along the way.

There is also a browser-based campaign-authoring wizard. There are achievements, player profiles, rankings, discussions, offline play and persistent sessions.

And there is [Studio](https://github.com/The-Running-Dev/SubZeroDev.Studio), a desktop application for visually editing campaigns, examining their graphs, validating them, configuring their worlds and playtesting them.

The [GameEngine](https://github.com/The-Running-Dev/SubZeroDev.GameEngine) itself supports multiple fundamentally different kinds of simulations.

And then there is the separate [content repository](https://github.com/The-Running-Dev/SubZeroDev.Adventures.Content), which validates, versions and publishes campaigns independently of the application.

Today I started thinking about adding a separate rendering engine.

Not because this was the next milestone on some grand roadmap I had established six months ago. There was no such roadmap.

It simply occurred to me that the engine already has most of the information necessary to present its simulations graphically.

Why not build another reusable component?

And why not integrate that component with Studio so somebody could visually author a graphical adventure?

And why limit that authoring environment to games? Surveys, interactive guides, training scenarios and decision-support systems could use the same underlying mechanics.

At some point, I started contemplating whether the eventual combination of these components could compete with something like Godot.

I am not saying I have built Godot. I wasn't particularly familiar with Godot before this adventure began.

I am saying that I can now imagine a direction in which these projects might evolve into something that serves a similar purpose through a substantially different architecture.

Ask me where this will be in another year.

I have absolutely no fucking idea.

## The AI Did Not Steal My Ideas

I wouldn't have undertaken any of this without AI.

Pretending otherwise would be absurd.

Herb, who remains one of the smartest people I know, once told me that he didn't want to use AI because it might steal his ideas.

He has talked about game development, rendering, Blitz3D, archives and all sorts of interesting technical possibilities for years.

Some of his ideas may well be brilliant.

But ideas that never become anything remain extraordinarily difficult to evaluate.

He could spend another twenty years protecting those ideas and eventually die with them.

I find that sad.

Most of the things I build aren't founded on original ideas. Rendering engines exist. Game engines exist. Memory systems exist. Automation exists. Software architecture is not something I invented.

What interests me is how these things can be combined.

Much of my work is publicly available on GitHub. Somebody can examine the source code, learn from it, identify shortcomings or build something better.

Good.

I don't deliberately share my work for the purpose of training AI, but I'm also not particularly concerned that somebody will discover that I have implemented a state machine, a content registry or a graph editor.

The interesting part is what those components enable when they are assembled together.

And even that is not something I feel entitled to keep to myself.

I have a million ideas.

Having them is the easy part.

## Nobody Taught Me Agentic Development

Approximately twenty-five years ago, I took C++ and data structures in college.

That gave me some useful foundations.

Most of what I have learned since then, I learned through my work: reading source code, examining examples, encountering problems, trying to solve them and occasionally discovering that I had solved the wrong problem altogether.

AI-assisted development has been no different.

A year ago, I knew practically nothing about agentic development.

Initially, I used AI for relatively small tasks. Change this component. Add this functionality. Fix this particular problem.

Then I discovered agents.

That changed the scale of what I could undertake.

Instead of asking an AI to implement an isolated function, I could give an agent a substantial implementation task and allow it to work through the repository.

But the more I used agents, the more I encountered their shortcomings.

And I did what I have always done when working with software.

I started building tools to address the shortcomings.

I didn't take a course on this. I didn't follow some influencer's methodology. I didn't receive a certificate declaring me an exceptionally sophisticated user of artificial intelligence.

I just started doing shit.

When something didn't work, I tried to understand why.

When something repeatedly didn't work, I started wondering whether I could automate the solution.

## Lesson One: Never Trust a Single Model

Perhaps the most important thing I have learned is that trusting one AI model is a remarkably effective way to introduce problems into a software project.

Opus will confidently make assumptions, infer requirements, invent decisions and occasionally proceed as though I personally authorized every one of them.

And if I'm not paying sufficient attention, I won't notice.

Then, somewhere later in the development process, I discover an architectural decision that makes absolutely no sense to me.

When the fuck did we decide this?

Sometimes we didn't.

Sometimes the model inferred it.

Sometimes I simply failed to notice it while reviewing something else.

I have made plenty of those mistakes.

This is why I now regularly use two independent models to challenge each other's work.

I might have ChatGPT create a proposed design and give it to Opus for a red-team review. Then I bring the findings back to ChatGPT for adjudication.

Sometimes we go through this process ten times.

A finding isn't automatically valid because a different model produced it. It has to be investigated against the actual code, the existing contract, the intended behavior and whatever evidence is available.

The purpose isn't to manufacture agreement between two machines.

The purpose is to expose unsupported assumptions and defects before they become implementation.

And even after both models agree, they could still be wrong.

I remain responsible for the decisions.

Interestingly, I have started applying this same technique outside software development.

I can use an AI to challenge my own reasoning, present counterarguments and expose assumptions I might not have considered.

That was not something I anticipated when I started asking ChatGPT to write code.

## Lesson Two: Implementation Is Not the Difficult Part Anymore

I never used to develop projects through the elaborate sequence of briefs, contracts, implementation slices and agent handoffs that I use today.

AI made the necessity of that process abundantly clear.

If I give an agent an ambiguous problem, it can produce an enormous amount of code based on an interpretation I never intended.

And because it generates that code so quickly, an architectural mistake can become a substantial implementation before I have even finished examining the original assumption.

So now, increasingly, my development process looks something like this:

1. Explore the idea.
2. Conduct an interview to clarify what I actually want.
3. Produce a brief.
4. Develop the architecture and design.
5. Establish the contracts and invariants.
6. Red-team the design.
7. Adjudicate the findings.
8. Break the work into implementation slices.
9. Prepare the acceptance criteria and agent handoff.
10. Implement and verify the individual slices.
11. Record anything worth reusing.

This is not a guarantee of excellent software.

There are plenty of things I have built that I haven't reviewed sufficiently and that could probably be implemented better.

But the difference between giving an agent an unstructured request and giving it a carefully designed implementation slice is enormous.

By the time I get to implementation, I want the important architectural questions already answered.

The implementation agent should not be discovering what product it is supposed to build.

That is my fucking job.

## Lesson Three: Stop Solving the Same Problem

One of my recurring frustrations was AI memory.

Conversations became too long. Context was lost. Decisions had to be explained again. Agents would encounter problems that another agent had already solved elsewhere.

I became sufficiently frustrated with existing memory tooling that I decided to build my own.

That became MemoryKit.

The same applies to the agent tooling, AgentKit, shared repository conventions, automation and the Notes repository.

Whenever I encounter something that I can potentially reuse somewhere else, I try to capture it.

Sometimes that is a note.

Sometimes it is a skill.

Sometimes it becomes an automation script, a contract, a reusable workflow or an entirely separate project.

I now have skills that can take a conversation, consolidate it into a brief, create a handoff and store the result in the appropriate repository.

I can discuss a rendering engine here in ChatGPT, have the design recorded in Notes, pass it to another agent for review, and eventually hand the implementation slices to whichever coding agent is appropriate for the work.

I don't have to reconstruct the entire conversation every time.

And the next project benefits from tooling that emerged while developing the previous project.

The NOTES repository becomes useful because the information is actually used. AgentKit becomes useful because the conventions are actually applied. Automation becomes useful because it removes work I would otherwise have to repeat.

The components aren't independent intellectual exercises.

They exist because something annoyed me enough to build a solution.

## Apparently, I Am Not in the Top 0.1%

Occasionally, I watch a video explaining how to become an elite AI user.

Usually, within a few minutes, I find myself wondering what exactly I am supposed to be learning.

Some of the concepts are familiar. Some are useful. Others describe things I have already encountered and implemented in my own way.

I don't claim that I invented any of them.

I simply arrived at them independently by doing development and experiencing the consequences of doing it badly.

What I often find missing from the material I encounter is the architecture connecting those individual techniques.

How do you preserve decisions?

How do you manage context across multiple repositories?

How do you establish acceptance criteria?

How do you prevent a model from silently changing an established contract?

How do you make a lesson learned in one project available to every subsequent project?

How do you turn all of that into something repeatable?

I once submitted my agent tooling to an AI content creator who had acknowledged that experienced developers would probably approach things differently.

I thought it might be useful to show him what one experienced developer had actually put together.

I never received a response.

Fair enough.

But I am increasingly less interested in declarations about who belongs to the top percentage of AI users and considerably more interested in examining what people have actually built.

Show me your source code.

Show me your architecture.

Show me what went wrong and what you changed because of it.

That is something I can learn from.

## On AI Slop and Other Useful Technical Classifications

I have encountered people who dismissed the game engine as AI slop.

As far as I could tell, they hadn't bothered examining the implementation beyond looking at the website.

Somebody explained to me that this wasn't how game engines worked.

Says who?

I understand that conventional game engines have a particular collection of capabilities. I haven't claimed to have implemented all of them.

But I have no particular obligation to start with the rendering engine simply because other engines did.

I started with decisions, rules, consequences and deterministic state.

Now I might build a rendering engine around that foundation.

Then I might combine the components to produce something else.

This is how I have always approached software architecture.

I also attempted to share the engine in an open-source community on Reddit. My submission was rejected on the grounds that it wasn't open source, without an explanation of what specifically they considered problematic.

I guessed that the issue might be the license, so I updated it.

I received no clarification.

Eventually, my suggested course of action for the moderators involved a quantity of dicks that would have required industrial-scale transportation.

This resulted in a permanent ban.

I somehow managed to survive the experience.

I am not particularly interested in defending the legitimacy of my work to strangers who have no interest in examining it.

The code is available.

If somebody discovers a genuine architectural problem, I would love to understand it. If somebody has implemented something better, I would like to examine how they did it.

But I don't need their approval to continue building.

## The Effortless Part of All This Fucking Effort

There is something about this whole experience that reminds me of the Taoist concept of *wu wei* and the related ideas I encounter in Zen.

Not because software development requires no effort.

After spending most of today getting an account invitation system working, I can assure you that it requires fucking effort.

But I haven't been trying to force these projects toward some predetermined destination.

I encounter a problem.

I explore it.

I build something.

That something reveals another possibility.

And the process continues.

The game engine emerged from curiosity about an old computer game.

Studio emerged from wanting better tools to author content.

Adventures emerged as a way to play the content.

The content repository emerged from wanting to publish campaigns independently.

MemoryKit emerged from frustration with AI memory.

AgentKit emerged from wanting a repeatable development process.

Now a rendering engine seems like an interesting next possibility.

None of this was my plan.

And that is perhaps the most interesting part of it.

## I Am Still Figuring This Shit Out

I don't consider myself an elite AI user.

I don't particularly care whether somebody considers me a great software developer.

I certainly don't claim that everything I have produced is exceptional software.

I am an experienced developer who discovered a new set of tools, became fascinated with their possibilities, encountered their limitations and started engineering solutions around them.

It feels a little like the Wild West.

The tools keep changing. The capabilities keep expanding. The established practices are still catching up.

And here I am, wandering around this ridiculous landscape, occasionally shooting myself in the foot, figuring out why it happened, and probably building an automated foot-protection system so it doesn't happen again.

I will probably continue doing this.

I will keep building things, examining other people's implementations, challenging my own ideas and recording the knowledge I acquire along the way.

Maybe somebody else will eventually find some of it useful.

Maybe nobody will.

Either way, I have spent the past several months doing something I never imagined I would be doing, and having a tremendous amount of fun discovering what might be possible.

Six months ago, I asked a question about an old computer game.

Today, I am contemplating building a rendering engine.

What the actual fuck happened?

Well, why not?
