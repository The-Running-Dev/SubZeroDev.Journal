---
title: "All This, Just to Recommend a Fucking Sweater"
description: "A hand-built 2017 interview exercise becomes an AWS Lambda service, an Angular application, a versioned NPM package, and a reminder of nine years of forgotten engineering."
slug: all-this-just-to-recommend-a-fucking-sweater
authors:
  - subzerodev
date: 2026-12-16T20:40:00Z
tags:
  - throwback-thursdays
  - development
  - architecture
  - work-career
  - absurd
---

*Or how I spent about a week building a service to tell somebody what to wear, didn't get the job, and subsequently forgot that I had ever written the fucking thing.*

<!-- truncate -->

**Throwback Thursdays — Exhibit No. 009**

- **Exhibit:** Shopping Service
- **Repository history:** July 6–19, 2017
- **Original purpose:** A job interview exercise
- **Time I remember spending on it:** Approximately one week
- **Backend:** AWS Lambda, TypeScript and Serverless Framework
- **Frontend:** Angular 4
- **Backend test cases in the surviving source:** 27
- **Number of commits:** 32
- **Job obtained:** No
- **AI-assisted development:** None whatsoever

---

## Exhibit A — Apparently I Also Did This

It is still Wednesday, December 16, 2026.

There is something fundamentally ridiculous about spending an evening examining your own professional history and continually being surprised by the things you find in it.

I have already found an enterprise FizzBuzz, a rock with an inheritance hierarchy, a distributed application involving cats, a recursive menu, a dog, and an actual commercial network-assurance application.

Now I have found this.

[Demo-ShoppingService](https://github.com/The-Running-Dev/Demo-ShoppingService).

I had completely forgotten about it.

Not that I had forgotten what AWS Lambda was, or TypeScript, or Angular, or any of the other technologies involved. Some of these things are already on my CV. I had forgotten that I had used them together to build this particular application, for this particular interview, in July 2017.

Nine fucking years ago.

And the particularly entertaining thing is that the entire application exists to make a wardrobe recommendation.

You provide a ZIP code. The system looks up the location, finds out what the weather is like and suggests something you might want to wear.

That's it.

Naturally, there is an AWS Lambda function, an API Gateway endpoint, a TypeScript service architecture, two external integrations, a separate Angular application, mocked and integration tests, a Serverless deployment configuration, Webpack bundling, a versioned NPM package and a public demonstration.

Because apparently I couldn't just recommend a fucking sweater.

## Exhibit B — The Interview Before the Interview

There is a bit of history behind this one.

I had previously worked with Miguel on a project for a company whose name I can no longer remember. It was doing something in the rather interesting domain of optimizing shelf space and related planning. I remember a senior engineer there, younger than me, with whom I occasionally disagreed.

I don't remember ever saying anything particularly nasty to the man. I do remember telling him when I thought something he was doing was technically incorrect.

And I got the impression that he didn't particularly enjoy that.

He subsequently moved to another company. I applied there, the people I spoke to seemed to like me, and they gave me this exercise to complete.

I didn't get the job.

My suspicion now is that my former colleague may have had something to say about me. I have absolutely no evidence that he did, or that anything he said affected the decision. I wasn't in the room. I'm not going to invent a conversation that I didn't witness.

What I remember is how differently people can react to being challenged about their work.

Several years later at Derivco, I worked with a division full of people with whom I could disagree, sometimes quite vigorously, and still have a tremendous professional relationship. Nikola could come to me with an idea I hadn't considered. Zsolt could challenge a decision I'd made. If it turned out that I had made the wrong decision, we'd change it.

I didn't have to have the original idea. I didn't have to be the one who knew the answer. I did have to take responsibility for the software we delivered.

I have very little interest in spending my professional life protecting somebody else's ego. Or my own, for that matter.

Whether any of this had anything to do with the outcome of that particular interview in 2017, I don't know.

What I do have, once again, is the fucking code.

## Exhibit C — The Wardrobe Recommendation Infrastructure

Here is what the exercise became.

| Responsibility | Implementation |
| --- | --- |
| Accept a request | AWS API Gateway HTTP GET endpoint and an AWS Lambda handler |
| Validate the input | A dedicated validation service, including five-digit and extended US ZIP codes |
| Resolve the location | ZipCodeAPI integration |
| Determine the weather | OpenWeatherMap integration using geographical coordinates |
| Recommend clothing | A dedicated wardrobe service with seasonal categories and randomized item selection |
| Model the data | Typed location, weather, wardrobe, validation and API response objects |
| Demonstrate the result | A separately packaged Angular 4 application |
| Package and deploy | Webpack and the Serverless Framework |
| Test the application | Mocha, Chai, Sinon, Karma and PhantomJS |
| Distribute the source | An NPM package documented in the README |

This is the arrangement of the surviving source, not a reconstruction of some grand architectural document.

```text
Angular browser application
    |
    v
API Gateway
    |
    v
Shopping Service Lambda
    |-- ValidationService
    |
    +-- WardrobeService
            |
            v
        WeatherService
            |
            v
        LocationService
```

The Lambda entry point assembles its services. The validation service concerns itself with validation. The location service concerns itself with location. The weather service obtains the weather for the location, and the wardrobe service decides what to recommend based on the returned temperature.

The StringService is shared by the external integrations for formatting their request URLs.

I didn't need a dependency injection framework to do this. The constructors take the objects they need, and the handler puts them together.

The entire [Lambda handler](https://github.com/The-Running-Dev/Demo-ShoppingService/blob/3c1a8227ce7ca198888f33c996d313fb5037f6d2/service/src/shopping-service.ts) occupies 45 lines.

It's also worth noting what it doesn't contain. It doesn't contain all the ZIP code logic, the HTTP integrations, the string formatting, the temperature classifications and the catalogue of clothing, all crammed into one function.

The reason I find it amusing isn't that a wardrobe recommendation requires some extraordinarily sophisticated architecture.

It fucking doesn't.

The reason is that I wanted to implement the thing as an actual piece of software, even though its immediate purpose was to convince somebody that I could implement a piece of software.

## Exhibit D — What Happens When It's Cold?

The [wardrobe implementation](https://github.com/The-Running-Dev/Demo-ShoppingService/blob/3c1a8227ce7ca198888f33c996d313fb5037f6d2/service/src/services/wordrobe.service.ts) sorts the temperature into four ranges.

| Temperature in the implementation | Wardrobe category |
| --- | --- |
| Below 30 | Winter |
| 30 to below 60 | Autumn |
| 60 to below 80 | Spring |
| 80 and above | Summer |

The available items live in separate enumerations. There are also seasonal item classes derived from a common wardrobe-item model.

Among the potential winter purchases are a parka, a scarf, mittens, ear muffs and wool socks. The warmer categories offer such items as shorts, T-shirts and swimming trunks.

So, yes. I implemented an actual little domain model for clothes.

The data returned from the external integrations and the resulting recommendation are carried through a payload that includes the location, weather, wardrobe item and message.

The handler constructs a friendly message for the demonstration. The successful and failed API response classes share a base class that handles JSON serialization and includes the browser's CORS header.

Why was that particularly important?

Well, I left myself a rather informative historical record in Git.

On July 8, 2017, I committed a change with the following message:

> Why would they let you set CORS there but make it not work without the lambda header?! WTF

[Exhibit C.1 — the CORS commit](https://github.com/The-Running-Dev/Demo-ShoppingService/commit/5516d82e1898ebdc3a06996634252c569fcd0903).

If there was ever any doubt as to who wrote the software, I think the commit message ought to settle that particular question.

## Exhibit E — The Tests, Because Of Course There Are Tests

When I looked at the surviving implementation this evening, one of the things that amused me was the amount of testing infrastructure I had assembled for the fucking wardrobe application.

There are seven backend specification files, with 27 declared test cases.

| Test area | Declared cases |
| --- | ---: |
| Input and coordinate validation | 10 |
| String formatting | 4 |
| Location service, mocked requests | 2 |
| Location service integrations | 2 |
| Weather service, mock and real data | 2 |
| Seasonal wardrobe recommendations | 4 |
| Lambda handler | 3 |
| **Total** | **27** |

The test files use Sinon to stub HTTP requests and service methods, and there are representative JSON fixtures for location and weather responses. The handler tests cover invalid input and a valid recommendation without having to obtain live weather in the latter test.

There are also sample payloads for the Serverless command-line invocations, including a normal ZIP code, an extended ZIP code and an invalid one.

Nobody has rerun these tests tonight. This is an inventory of what is in the repository, not a claim that the 2017 dependencies or the live API integrations can still execute in December 2026.

But they tell me something about what I was doing nine years ago.

I wasn't merely trying to establish that an HTTP call returned something that looked correct in a browser. I wanted to exercise the constituent parts of the application, to establish how they behaved in isolation and how they interacted.

And then, because I evidently thought somebody should be able to actually use the thing, I put a browser application on top of it.

## Exhibit F — There Is, In Fact, a Demo

The [original public demo](https://the-running-dev.github.io/Demo-ShoppingService/) still has a page.

![Original Shopping Service demo page as viewed on December 16, 2026, showing the ZIP code input and Suggest button, alongside links to GitHub and the NPM package](./assets/exhibit-009/shopping-service-2026-12-16.webp)

*The archaeological remains of the Shopping Service UI, nine years later. The page renders; the screenshot does not establish that the recommendation service still responds.*

The client is gloriously uncomplicated. Enter a ZIP code. Press Enter or click Suggest. Read the response.

There is even a little Angular focus directive so the input can take focus automatically, and the client attempts to handle HTTP errors.

I couldn't obtain a working recommendation when I revisited it. My assumption is that one of the old API keys has expired, or that some other dependency is no longer available. I haven't investigated it. The original interface even contains a warning about the ZIP-code provider's usage limit.

The README documents installing the package, running the tests, deploying the Lambda, invoking it with various payloads and running the Angular application locally.

The root package manifest reached version 1.0.5. The original page links to [the NPM package](https://www.npmjs.com/package/demo-shopping-service), whose current registry availability I have not established.

The commit history begins on July 6, 2017, with the backend work concentrated in the early commits. There are subsequent fixes, deployment-related changes and the Angular client, ending on July 19. I remember spending about a week on the exercise; the dates in the archive span a longer elapsed interval, without telling us how many hours I actually spent writing the software.

What strikes me looking at this now is the number of different things I built and made work in order to deliver something with such a wonderfully limited purpose.

## Exhibit G — All Done by Fucking Hand

It's 2017.

There is no ChatGPT. There is no Copilot. There isn't a coding agent sitting on the other side of a conversation to write a typed API client, generate the tests, put together the deployment configuration or explain why AWS has decided my CORS request isn't going anywhere.

I wrote this.

By fucking hand.

I find that fascinating not because I want to pretend that I never made a mistake, but because I have so thoroughly forgotten many of the things I have actually done in my professional career.

Read the CV and you might find TypeScript, Angular, serverless development, AWS and a whole collection of other things. They are names on a list.

Read the code and you find an actual implementation, with actual boundaries between components, actual tests, a build configuration, a deployment procedure and a demonstration.

And this is a project I had forgotten existed.

There is a continuity here with the other exhibits. The tools change. The technology changes. The deployment platforms change. The peculiar insistence on putting the pieces together into something testable, usable and repeatable apparently doesn't.

I didn't get the job in 2017. I don't remember the name of the company where I first encountered the colleague who may or may not have had anything to do with that decision.

I certainly wasn't planning on writing a retrospective about a nine-year-old wardrobe service on a Wednesday night in Bulgaria.

But here we are.

And if somebody wants to know whether I was capable of implementing and deploying a little serverless application before AI could help me do any of it, the repository is still there.

Unfortunately, I cannot currently establish whether the application would recommend a sweater.

The investigation continues.

---

*Historical evidence: the [original Shopping Service repository](https://github.com/The-Running-Dev/Demo-ShoppingService), [commit history](https://github.com/The-Running-Dev/Demo-ShoppingService/commits/master/), [backend source and tests](https://github.com/The-Running-Dev/Demo-ShoppingService/tree/3c1a8227ce7ca198888f33c996d313fb5037f6d2/service), [Serverless deployment configuration](https://github.com/The-Running-Dev/Demo-ShoppingService/blob/3c1a8227ce7ca198888f33c996d313fb5037f6d2/service/serverless.yml), [Angular client](https://github.com/The-Running-Dev/Demo-ShoppingService/tree/3c1a8227ce7ca198888f33c996d313fb5037f6d2/client) and [original online demo](https://the-running-dev.github.io/Demo-ShoppingService/). The technical inventory comes from the retained July 2017 source, not a newly rebuilt or executed application. The interview, previous working relationship, effort and recruitment outcome are my personal recollections. My speculation about the hiring decision remains speculation.*

*The Archaeological Department of SubZeroDev regrets to announce that the author has started remembering things from 2007.*
