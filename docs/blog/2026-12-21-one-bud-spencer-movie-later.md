---
title: "One Bud Spencer Movie Later, I'm Building an Audiobook Package"
description: "A 1977 comedy, a basement cinema, Karl May, and the completely unreasonable progression from childhood nostalgia to an ebook translation and audiobook package."
slug: one-bud-spencer-movie-later
authors:
  - subzerodev
date: 2026-12-21T00:00:00Z
tags:
  - absurd
  - well-why-not
  - reading-list
  - development
  - bulgaria
---

I put on a fucking Bud Spencer movie.

It was *Crime Busters*, from 1977, with Terence Hill and Bud Spencer. I don't think I'd seen this particular one. What I did not intend to do, when I put it on, was come up with yet another piece of software to build.

Naturally, that's where we ended up.

<!-- truncate -->

## The basement

Somewhere in the eighties, in a place where we lived at the time, there was a basement in a movie theatre with this enormous old-school projector. They would show Westerns on certain days. I cannot even remember exactly how old I was. Ten, maybe younger. We were left to our own devices quite a bit, and some of the ridiculous things we did probably deserve a story of their own.

But I remember the movies.

I still have copies of *They Call Me Trinity* and *Trinity Is Still My Name*. I loved them as a kid. As an adult I can appreciate just how fucking ridiculous they are, which somehow makes them even better.

There is a scene I remember with some settlers, somebody slapping Bud Spencer, and Bud responding by hammering the guy on top of the head. The guy goes down flat on his face.

Of all the things to remember forty years later.

That particular maneuver reminded me of Old Shatterhand.

## Karl May

I must have devoured dozens of Karl May books in Bulgarian as a teenager. The American West, the Sahara, the Ottoman Empire. All these places I'd never been.

The absurd thing is that the man managed to write so much about places he hadn't seen at the time he was writing many of those adventures. And there I was, a kid in Bulgaria, reading about all these places too. I still haven't visited his hometown in Germany, which is one of the places I would like to go.

I've considered buying the Bulgarian collection. Something like seventy books. I move around a lot, though, and the prospect of carting around another enormous collection of physical books is not particularly appealing.

There's a second problem. Reading Bulgarian is difficult for me now. I can do it, but I have to read things over and over. English is much more comfortable. I was interested in the books in English, and I don't expect to find good English editions of everything I read as a kid.

Which was when I remembered Project Gutenberg.

Why the fuck hadn't I looked for the German ebooks?

## The entirely predictable escalation

Get the German books. Translate one into English. See whether the result is any good.

That was the plan. A fairly straightforward experiment with something I actually wanted to read.

Except I already have a script in one of my Adventures projects that uses Codex to do translation. Why would I invent another translation system? The existing script was written for different kinds of text, so I'd have to adapt it for a novel, but the mechanism is already there.

And then I remembered [Pocket TTS](https://github.com/kyutai-labs/pocket-tts), which can generate speech locally.

Oh, for fuck's sake.

I could translate the books, produce English ebooks, and then listen to them as audiobooks. I have a perfectly good machine at home on which to do the narration. I don't need to build a text-to-speech model, and I don't need to spend the afternoon debating which locally hosted language model ought to replace the translation script I already wrote.

At which point I made the entirely reasonable observation that none of this is specific to Karl May.

An ebook is an ebook. Extract its text without destroying the book, translate it chapter by chapter with enough context to keep things coherent, rebuild the ebook, feed the translated text into Pocket TTS, and assemble an audiobook with proper chapters. Make it resumable, because finding out seventeen hours into something that I have to start over would be an excellent way to ruin my evening.

Of course, translating a novel without turning it into wooden prose, keeping characters and terminology consistent, and making the result pleasant to listen to are not trivial. I don't have a finished literary translation or audiobook to show for it yet. I'll start with one book and see how it goes. If it works, try a different book. The package should not care who wrote it.

## Well, why not?

So now there is a plan for a reusable ebook translation and audiobook generation package. There wasn't one when I started watching the movie.

I did not go looking for a new software project today. I went looking for Terence Hill and Bud Spencer. That made me remember the books I read as a kid, and all I wanted was to read them again, in a language I find comfortable now.

Apparently, the most Ben-like solution to this problem is to build the bloody thing.

Fucking Bud Spencer.
