---
title: "They Didn't Even Ask for a Fucking UI"
description: "A 2025 interview exercise becomes a .NET API, an unsolicited Angular UI, and a dog still making appearances nearly two years later."
slug: they-didnt-even-ask-for-a-fucking-ui
authors:
  - subzerodev
date: 2026-12-16T19:55:00Z
tags:
  - throwback-thursdays
  - development
  - architecture
  - work-career
  - absurd
---

*Or how a 2025 job interview turned into an ASP.NET Core API, an Angular application, two cloud-hosted interfaces, and a dog wearing spectacles, only for the company to give the job to somebody else.*

<!-- truncate -->

**Throwback Thursdays — Exhibit No. 007**

- **Year:** 2025
- **Repository:** January 22–23
- **Assignment:** Implement an image event processor
- **Time allowed:** One week
- **User interface requested:** No
- **User interfaces delivered:** One Angular application and one interactive API interface
- **Git commits:** Fifteen
- **Job offers received:** Zero
- **Dog still available for demonstration in December 2026:** One

---

## Apparently, It's Wednesday

It is Wednesday night, December 16, 2026.

I have just spent a rather entertaining amount of time examining my old coding exercises, including a menu I was expected to implement in sixty minutes, and I have found another one.

This particular piece of evidence dates from January 2025. I was given a week to complete it.

A fucking week.

Not an hour. Not a conference call with somebody watching me type. Not an online examination designed to establish whether I could remember the appropriate way to reverse a linked list while somebody stared at a clock.

A week in which I could actually do some software development.

And the particularly magnificent part of this story is that I didn't get the job.

## Exhibit A — The Assignment

The repository is still public: [Demo-ImageEventProcessor](https://github.com/The-Running-Dev/Demo-ImageEventProcessor).

The exercise involved processing image events. The application receives an image URL and a textual description, makes the event available for retrieval, associates a timestamp with it and maintains a count of received events within an hourly interval.

There is nothing particularly exotic about the problem.

We are not manipulating the pixels in an image, training a machine-learning model to establish whether the image contains a dog, or building a distributed image recognition platform for the CIA.

We receive some information about an image. We process that information. We make it available to somebody who wants to retrieve it.

The actual API has two principal operations:

| Operation | Purpose |
| --- | --- |
| `POST /Image` | Receive an image URL and description, record the event and increment the count |
| `GET /Image/last-image` | Retrieve an available image event, consume it and return the event count |

The original implementation keeps its events in an in-memory collection and resets the hourly counter using a timer.

A fairly small application, really.

So naturally, I built a web application around it.

## Exhibit B — The UI That Nobody Asked For

I want to establish something before anybody looks at the repository and assumes that the company requested a full-stack application.

They didn't.

They wanted me to implement the image event processor.

The Angular application was my own doing.

I could have provided them with an endpoint, a JSON payload and the means necessary to interrogate the API. In fact, I did provide them with those things.

But I also provided them with an application where a human being could enter an image URL, enter a description, click a button and see the result.

No Postman installation. No terminal. No need to understand the internal structure of the application in order to see what the fucking thing does.

The frontend contains precisely what is useful for demonstrating this particular system:

- A field for the image URL.
- A field for the description.
- A button to submit an event.
- An image display.
- The URL, description and timestamp of the retrieved event.
- The count of events received during the current hourly interval.

It uses Angular 19, Angular Material and RxJS. A separate service handles communication with the API. The application polls for an available event every five seconds, and submits a request to retrieve it after posting a new one. There is a little loading indicator. The timestamp is formatted for local display.

It even focuses and selects the URL field when the application opens.

None of this is exceptionally complicated software.

That's rather the point.

The exercise was small enough that I could spend some time on the experience of the person examining it. The API remained the API. The browser application was an additional way of interacting with it.

I didn't have to make the underlying event processing more elaborate to make the demonstration more useful.

And I didn't have to explain to the interviewer what an image event processor would look like if somebody eventually decided to put a UI on it.

There was a fucking UI.

[Open the original Image Event UI](https://the-running-dev.github.io/Demo-ImageEventProcessor/).

## Exhibit C — From a Controller to Something You Can Actually Use

The repository contains three principal components:

| Component | Responsibility |
| --- | --- |
| ImageEventProcessor | ASP.NET Core 8 web API, event handling, validation, models and API documentation |
| ImageEventProcessor.Tests | NUnit and FluentAssertions tests |
| ImageEventUI | Angular frontend, HTTP service, presentation components and frontend tests |

The ASP.NET Core application has a conventional local hosting arrangement, as well as an AWS Lambda entry point that uses the same application startup configuration.

The backend includes validation of the submitted image URL and description, typed API responses and a Swagger interface with documentation and an example payload.

There is an AWS Serverless Application Model template for deploying the API through Lambda and API Gateway. There is a Dockerfile for running the .NET application as a container. There is an Angular build configuration, a deployment script and a GitHub Actions workflow for publishing the UI to GitHub Pages.

The architecture of the hosted demonstration is approximately this:

```mermaid
flowchart LR
    Browser["Browser"]
    UI["Angular UI<br/>GitHub Pages"]
    Gateway["AWS API Gateway"]
    Lambda["AWS Lambda<br/>ASP.NET Core API"]
    Events["In-memory events<br/>and hourly counter"]
    Browser --> UI
    UI -->|"Post and retrieve events"| Gateway
    Gateway --> Lambda
    Lambda --> Events
```

GitHub Pages hosts the compiled frontend. AWS hosts the API that the frontend calls. The browser presents the result.

And if somebody wants to interact with the underlying API directly rather than use my unsolicited Angular application, there is Swagger.

The API's address is recorded in the [original README](https://github.com/The-Running-Dev/Demo-ImageEventProcessor/blob/main/README.md), alongside instructions for deployment and running the backend tests.

This wasn't a massive architecture. There was no reason for it to be. This was an interview demonstration of a relatively small application, delivered in a form somebody could interact with.

I rather like that distinction.

## Exhibit D — What Happened to the Tests?

Those of you familiar with Exhibit No. 006 might remember an NUnit test method named `Should_Test()`.

It contained no assertions.

An admittedly optimistic name for a method that was still becoming a test when an arbitrary sixty-minute deadline arrived.

Well, the archaeologists investigating this particular repository found something more substantial.

The backend source defines eighteen active NUnit cases, counting parameterized cases individually. They cover such things as adding and retrieving image events, the empty-event response, updating and resetting the counter, consuming events, constructing response objects and validating model constructor arguments.

The frontend defines another seven Jasmine tests across the application component and its HTTP service. There are tests for posting an event, retrieving an event and displaying application data.

Twenty-five defined test cases across two sides of the application.

There is also a file containing unfinished, commented-out Lambda-specific test experiments, which I have not counted as active tests.

The historical source has not been rebuilt and the automated tests have not been independently executed as part of this retrospective. The count is a count of the tests written, not a claim about their current results.

What interests me here is not a retrospective examination of every possible problem in the code.

I am looking at what I actually did with the time I was given.

I had time to build the interface, establish the boundaries between the API and frontend, write tests on both sides, document the API and make the thing available for somebody to use.

That is a rather different exercise from spending an hour trying to establish whether I possess the elementary capacity to write software.

## Exhibit E — Ah, the Fucking Deployment Pipeline

Of course there is a deployment pipeline.

Why wouldn't there be a deployment pipeline?

By the time I wrote this application, I had already spent years working with CI/CD. The historical connection to the previous exhibits is particularly amusing.

In 2019, I was spending seventy-seven commits trying to get a probation exercise deployed because certain things could only be tested by committing and trying the deployment again. That experimentation eventually became part of the work that led to the Ultimate Pipeline.

In January 2025, I was apparently still following the same basic procedure for an Angular interview demonstration.

The original main branch contains fifteen commits. The first commit is dated January 22, 2025, at 04:01 UTC. The final commit is dated January 23, at 14:23 UTC.

The repository initially receives the application code and documentation. Then the recorded history becomes remarkably familiar:

| Selected commit messages |
| --- |
| UI Workflow and Readme |
| Fixing UI Workflow |
| Fixing Path to Built App |
| Added Installing Missing Dependency |
| Fixing Path to Distribution App |
| Adding Debug Info to GitHubPages Deploy |
| Moved Build-Deploy to Own Script |
| Adding Step for Setting Script Permissions |
| Setting the UI Directory in the Build Script |
| Fixing Build Script |
| Adding Write Permissions for Push |

There is a certain beauty to that last entry.

The people evaluating a job application might never appreciate the significance of correctly configuring the permissions on a GitHub Actions workflow. But anybody who has spent an afternoon watching a deployment fail because of something remarkably pedestrian will appreciate the historical evidence.

Once again, commit, try, commit, try.

The first and last recorded commits are separated by a little over thirty-four hours. That doesn't establish how long I spent developing the application before committing it, nor does it mean I was working continuously throughout that period. I had a week available for the exercise; the public Git history records only part of that work.

And the [gh-pages branch](https://github.com/The-Running-Dev/Demo-ImageEventProcessor/tree/gh-pages) still contains the compiled application's HTML, JavaScript and CSS.

The unrequested frontend had acquired its own actual deployment pipeline.

## Exhibit F — The Dog Is Still There

This is where this particular evening became substantially more entertaining.

It is December 16, 2026. Nearly two years have passed since I completed the interview exercise.

I opened the demo.

The original frontend still comes pre-populated with a sample image URL and the following remarkably eloquent description:

> This is a one funny dog!

I submitted the image.

And there, in the right-hand pane of the Angular application, appeared a dog wearing an exceptionally distinguished checked hat, glasses and a magnificent set of teeth.

I mean, look at that fucking dog.

Underneath him, the application displayed the URL, the original description, a fresh timestamp from this very evening and:

> Events in Last Hour: 1

I have screenshots of the application before and after the submission. The returned event is timestamped December 16, 2026.

**Exhibit F.1 — Before submission, December 16, 2026.** The original UI with the sample image URL and description filled in, and no image returned yet.

![Image Event UI before submitting the sample dog image, showing the input fields and No Images Found](./assets/exhibit-007/before-submission-2026-12-16.webp)

**Exhibit F.2 — After submission, December 16, 2026.** The dog appears, with a recorded update at 9:51:57 PM and an hourly event count of one.

![Image Event UI after submitting the sample dog image, showing the dog in glasses and a checked hat, the timestamp 12/16/2026 9:51:57 PM, and Events in Last Hour: 1](./assets/exhibit-007/after-submission-2026-12-16.webp)

[Exhibit F — Original demo, still available for inspection](https://the-running-dev.github.io/Demo-ImageEventProcessor/).

Almost two years after the interview, I can still interact with the application I built to demonstrate my work to a company that ultimately didn't employ me.

In 2019, I put three cats into a distributed application.

Apparently, six years after the cats, I had progressed to deploying a dog through Amazon Web Services.

And the dog is fucking tremendous.

## The Interview

The person who examined the implementation told me that he loved it.

According to what I remember him saying afterward, it was exactly what they would have done themselves.

They then informed me that they had decided to give the position to an internal employee.

Maybe they did.

Maybe that was simply the explanation they offered a candidate they weren't going to hire.

I didn't particularly believe the explanation, and I wasn't especially convinced by the other comment about this being exactly what they would have implemented themselves, either.

I don't know how the decision was made. I don't have their internal discussions, the other candidate's implementation, or any particular desire to invent a more elaborate conspiracy to explain it.

What I have is an interview exercise, the implementation I delivered, the feedback I remember receiving, and the fact that I didn't get the job.

And tonight, I have a dog.

The dog is demonstrably more accessible than the recruitment process.

## Lucifer Reviews the Recruitment Process

*An entirely fictional product specification, prepared by the Department of Infernal Recruitment.*

**Product:** Technical assessment as a service

**Inputs:** Candidate's time, source code, professional experience and whatever additional effort the candidate elects to provide.

**Optional features:**

- Automated tests.
- A functioning demonstration.
- An API documentation interface.
- An independently deployed Angular application.
- A cloud-hosted dog.

**Guaranteed outcome:** An assessment will have taken place.

**Employment:** Not included in the standard package.

The Department would like to emphasize that the acquisition of a functioning software artifact does not imply the acquisition of an employee.

Feedback may be supplied independently of the hiring outcome.

The Department assumes no responsibility for the continued operation of the candidate's voluntarily implemented demonstration applications.

## Alan Shore for the Defence

Ladies and gentlemen of the jury, I would like to draw your attention to an interesting distinction between the last two pieces of evidence submitted to this court.

In Exhibit No. 006, our client was given sixty minutes in which to establish that he could write software. He delivered a recursive menu structure and the beginnings of an automated test suite.

In Exhibit No. 007, our client was given a week to implement an image event processor. He delivered the API, tests, documentation, deployment arrangements and an additional application that was not requested.

The latter remains capable of retrieving a rather peculiar dog nearly two years after the proceedings.

We are not asking the court to award our client the position. We do not know why the company elected to employ another individual, nor is the company obliged to employ our client simply because he completed a technical exercise.

We are merely submitting the software itself as evidence of what was delivered.

The defence would further like to submit that the dog, although not a party to the original proceedings, has an exceptionally convincing smile.

The defence rests.

## The Difference Between an Hour and a Week

These were different companies, different exercises and different points in my career.

I'm not suggesting that a complex application takes exactly seven times as much effort as a simple application, or that the appropriate duration of an interview exercise can be established by comparing these two repositories.

I am looking at two actual examples of my work.

In 2019, I was trying to persuade myself that I could implement a hierarchical menu to a standard I was comfortable with before an arbitrary hour expired.

In 2025, I had an opportunity to develop something in a way that was considerably more representative of how I work. I could consider the person using the API, the person examining the application, the way the software was going to be deployed and the ways it could be tested.

I wasn't trying to win a competition for how many projects I could create.

In this example, I actually added a project nobody asked for.

I created something that could be demonstrated without a technical explanation of every component. And then I made it publicly accessible.

The rather amusing thing, looking back over all these repositories, is that the outcome of an interview and the engineering work I did for the interview are two different things.

The menu led to a job, a remarkable team, three cats and several hundred deployment pipelines.

The image event processor led to no job at all.

But here I am, on a Wednesday night nearly two years later, still looking at that ridiculous dog and finding the whole thing fucking magnificent.

This particular Throwback Thursday is being written on a Wednesday.

I suppose the archaeologists have been given a flexible deadline.

---

*Historical evidence: the [original repository](https://github.com/The-Running-Dev/Demo-ImageEventProcessor), its [API controller](https://github.com/The-Running-Dev/Demo-ImageEventProcessor/blob/main/ImageEventProcessor/Controllers/ImageController.cs), [Angular application](https://github.com/The-Running-Dev/Demo-ImageEventProcessor/blob/main/ImageEventUI/src/app/components/app.component.ts), [backend test project](https://github.com/The-Running-Dev/Demo-ImageEventProcessor/tree/main/ImageEventProcessor.Tests), [AWS deployment template](https://github.com/The-Running-Dev/Demo-ImageEventProcessor/blob/main/template.yaml), [GitHub Actions workflow](https://github.com/The-Running-Dev/Demo-ImageEventProcessor/blob/main/.github/workflows/deploy.yml), [compiled frontend](https://github.com/The-Running-Dev/Demo-ImageEventProcessor/tree/gh-pages) and [Git history](https://github.com/The-Running-Dev/Demo-ImageEventProcessor/commits/main/). The technical description and test inventory are based on the retained source; the December 2026 demonstration is documented in my screenshots. The hiring feedback and decision are my recollections, and the satirical sections are fictional.*

*The Department of Infernal Recruitment has not yet offered the dog a position.*
