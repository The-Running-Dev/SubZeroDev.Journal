---
title: "The Contamination Effect: I Just Wanted the Blog to Read Itself"
description: "How a working n8n narration workflow contaminated BibleStudy, Adventures, and the rest of my architecture—and why LLMs changed what I can afford to build."
slug: the-contamination-effect
authors:
  - subzerodev
date: 2026-12-25T21:35:21Z
tags:
  - ai-assisted-engineering
  - architecture
  - automation
  - llm
  - absurd
---

I got an n8n workflow working that takes a story from this blog and reads it out loud. I already have at least five n8n workflows, so this wasn't my introduction to automation. It was simply the latest thing I got working. The obvious next step was to turn the recordings into a podcast, put together an RSS feed, and get on with my life. But, of course, here comes the fucking contamination.

<!-- truncate -->

## Wouldn't it be nice if I could read along?

The first question was innocuous enough. If I come to my blog and play the audio of an article, wouldn't it be nice if the words were highlighted as they were being read?

I have a fair amount of written material already. I don't need AI to come up with something for the narrator to say. It's sitting right here on the blog. What I need is a way of turning that text into audio, knowing which words are being spoken at which point in the recording, and following them in the original article.

I can listen, read along, or do both. If I lose my place, I can see where I am. If I want to go back to a particular passage, I should be able to select it and have the audio go there.

And then I remembered that I already have an application in which this would be rather useful.

## Bible study

I have a BibleStudy application. It already has audio playback and verse synchronization for available recordings. I've wanted to extend the narration capabilities there, and suddenly I was looking at the same underlying problem from an entirely different direction.

The blog is an article. The Bible is organized into books, chapters and verses. Those are different kinds of content, with different rules about what can be narrated and how it can be distributed. But once I have audio, text and a reliable relationship between the two, the mechanism for following the words doesn't particularly care whether the text came from Genesis or a story about one of my ridiculous adventures in Bulgaria.

BibleStudy already has group playback and offline functionality that I don't want to break. It would be particularly silly to implement an entirely separate word-highlighting mechanism for the blog, and then turn around and implement another one for BibleStudy.

So the question changed. It was no longer how do I make my blog talk? It was how do I make narration a reusable capability?

At which point I thought of Adventures.

## Now the fucking game talks

Adventures is my text-driven game platform. A scene contains a description of what's happening, characters can have dialogue, and the player is offered choices that determine what happens next.

Why not let the game read that scene to me?

Why not have the characters speak in different voices?

And if the game can talk to me, why can't I talk back to it?

Instead of reading the screen and clicking an option, I could listen to a scene and say what I want to do. Speech recognition could map what I said to one of the choices the game actually offers. The game engine would still determine the consequences. I don't want a language model inventing game state because it misunderstood something I said.

I could, in principle, play an entire adventure without looking at the screen. The game would narrate what happened, offer my choices, listen for a response, and carry on.

That is not a feature I've shipped. It's a possibility that became apparent while discussing how to listen to a fucking blog post.

## What if I have guests?

Now let's return to the podcast, because by this point I'd completely contaminated the original idea.

I have written stories that are effectively conversations. One of them involves Alan Watts, Lucifer and God. They are imagined conversations, not interviews. In written form I can make the distinction between the speakers quite easily. In audio, having the same narrator read every part seems like a missed opportunity.

What if each character had a voice of their own? Lucifer could be charming, theatrical and sarcastic. God could sound calm and patient. The philosopher could have a more contemplative delivery. A recurring character would retain a voice across stories, so that the listener comes to recognize the character.

Then I thought it would be even funnier if every ordinary podcast episode had a different narrator, selected at random from a collection of synthetic voices and celebrity-inspired performances. Different accents, cadences, levels of energy and dramatic delivery. The voice itself would be the surprise. I have no interest in advertising that a famous person has read an article or suggesting that I've interviewed them.

Imagine listening to a perfectly serious article about software architecture in the style of an action-film narrator. The following episode might be a philosophical reflection delivered by someone who sounds as though they're addressing a stadium. Or a story about buying groceries might receive the gravitas normally reserved for the end of civilization.

I want the listener to have no fucking idea what they're going to get when they press play.

And then it occurred to me that the whole podcast should open with a disclaimer in the spirit of South Park. Something along the lines of: the voices are synthetic, any resemblance to a celebrity is an impression of questionable quality, and imaginary guests are imaginary.

You chose to press play.

That became a requirement in the design. Every new episode starts with the disclaimer, spoken by its selected narrator or host. The remainder of the episode can then be as serious as the original material warrants.

The joke, incidentally, needs to coexist with the engineering. If generation fails and I retry the workflow, I don't want a different narrator halfway through the episode, three disclaimers at the start, and an approval that accidentally applies to a different recording.

This is why I now have an actual design for what started as a joke.

## One capability, several consumers

The technical part of this is interesting precisely because none of the applications has to become the other.

The common pieces are fairly easy to identify:

- The source text, the spoken script and a mapping between them.
- Speech synthesis, with a registry of voices, delivery profiles and character assignments.
- Alignment of words, sentences, verses or other text segments against the finished audio.
- Audio assembly, storage and a reusable player that follows the actual playback position.
- Speech recognition for applications that need input as well as output.

The particular application decides what to do with those capabilities. The blog wants to highlight an article. BibleStudy wants to follow verses and preserve synchronized group playback. Adventures wants to narrate a scene and submit a valid player choice. The podcast wants an episode, a cast, an approval process and a feed.

n8n can orchestrate the batch operations: ingest content, resolve a cast, generate and align the audio, prepare an exact recording for approval, and publish the approved artifacts. The individual workflows can call shared operations instead of each implementing its own version of speech generation. Interactive gameplay doesn't have to go through the podcast workflow to recognize a choice.

The random narrator selection belongs in the audio presentation, not in the deterministic simulation of the game. The timed highlighting belongs in playback, not in the podcast's RSS generator. The ridiculous disclaimer belongs in podcast composition, not in every Bible chapter.

I don't need a grand unified application. I need pieces that know what they do, and compositions of those pieces that do something useful.

This is another example of what I described in [Project Atlas V2](https://blog.subzerodev.com/emergent-architecture-and-the-master-plan-i-never-wrote-v2/). I didn't design BibleStudy or Adventures as part of a future podcast platform. I didn't introduce n8n because I had a master plan to make all of my applications talk to me. The opportunity appears because independently useful components can be combined.

The conversation now exists as an architecture brief, an implementation handoff, a voice registry design, proposed regression tests and an Opus prompt. I'm not claiming that the whole thing exists in running software. The narration workflow is working; the broader reusable design is what I want to implement next.

There's an additional bit of absurdity here. I've been preparing an application for the Principal Software Engineer (AI) role at n8n. As the narration workflows mature, I intend to make some of them public and include actual workflow exports and execution evidence in that application.

Apparently, this is also what happens when I apply for a job.

## The problem I've had for years

There is a personal reason I find all of this so tremendous.

For most of my career, I could come up with ideas considerably faster than I could do anything about them. I could think of a ridiculous application, see a dozen ways of using the infrastructure from another project, and work out a reasonable architecture for it. But I still had to sit down and write the fucking software.

And the next idea would show up while I was still implementing the previous one.

Before this year, there was an enormous practical difference between an idea I thought was worth exploring and an idea I was prepared to spend my time implementing. Even something I was perfectly capable of building could demand an amount of work that made it unreasonable. I would never have dared to undertake the breadth of things I'm doing now by hand.

LLMs have tremendously changed that equation for me.

Not because they've suddenly made me capable of coming up with ideas. I didn't exactly have a shortage of those. And not because they have made all ideas trivial, or removed the need to know what the hell you're building. I still have to define the problem, decide where the responsibilities belong, identify what can be reused, review the implementation and determine whether it actually works.

What has changed is how much of the implementation I have to do myself.

I can take a conversation like this, turn it into a brief, get another model to examine the assumptions, refine the contracts, and have an implementation agent work through the agreed pieces. Where appropriate, I can test the result with another model or the existing verification machinery. I can spend more of my time deciding what I want to build and less of it manually translating every decision into code.

That doesn't mean I personally wrote every line of the software. It also doesn't mean that a model has built something merely because it produced a convincing document about it. Those are rather important distinctions when you're building systems that are supposed to work.

But quite honestly, the change in what I'm willing to attempt is what I find extraordinary.

## And it keeps happening

The thing about reusable architecture is that the effort I spent on it before LLMs made large-scale implementation more practical hasn't become irrelevant. It has become more useful. A new component can contaminate several projects. An old component can make a new idea feasible. And when the cost of implementing the next composition falls, the number of ideas that seem worth trying increases.

I still come up with too many ideas. I don't expect that problem to disappear.

It's just that now, when I say, "Wouldn't it be fucking hilarious if the game talked to me?" I don't immediately have to follow that with, "Yeah, but who's going to find the time to write all of that?"

There was no narration master plan here. I was trying to get a story on my blog read out loud.

Now I'm designing a reusable voice system, thinking about talking to my games, and writing a disclaimer for imaginary podcast guests.

And this article, naturally, is another thing the podcast will eventually be able to read.
