---
title: "The Inadmissible Evidence of Competence"
description: "A commercial network-assurance application becomes the evidence of competence that disqualified its author from a UK advertising agency interview."
slug: the-inadmissible-evidence-of-competence
authors:
  - subzerodev
date: 2026-12-16T20:19:37Z
tags:
  - throwback-thursdays
  - development
  - architecture
  - work-career
  - absurd
---

*Or how I authored an entire commercial network-assurance application, put a historical copy of my own work in my portfolio, and subsequently discovered that demonstrating my professional experience could disqualify me from a job.*

<!-- truncate -->

**Throwback Thursdays — Exhibit No. 008**

- **Exhibit:** NetAssure
- **Repository snapshot:** April 2019
- **Consulting company:** Inventive
- **Project:** An actual commercial client application
- **Application author:** Me
- **Tracked files:** 821
- **TypeScript files:** 560
- **Documented HTTP operations:** 85
- **Advertising agency interview:** United Kingdom
- **Usefulness of demonstrating the application:** Apparently rather limited

---

## This One Wasn't a Fucking Coding Exercise

It is still Wednesday, December 16, 2026.

The Archaeological Department of SubZeroDev has had a rather productive evening.

We have examined a menu I was expected to implement in sixty minutes. We have examined a small image event processor that somebody gave me a week to implement, to which I added an entire Angular application nobody had requested.

And we have established that the dog from the latter application is still available for public inspection nearly two years later.

Now I have found another repository.

This one is different.

[Demo-NetAssure](https://github.com/The-Running-Dev/Demo-NetAssure).

Despite the word *Demo* in its name, this was not something I created for an interview.

It was an actual project for a client of a consulting company called Inventive. Miguel had hired me to work for that company, which no longer exists.

I authored the entire application.

At some point, I used the archived source as a demonstration of my professional experience. Not as a live deployment that somebody could connect to. Not as an interview exercise. As an example of software I had actually written for a real client.

And, in a rather magnificent reversal of the usual technical interview process, this subsequently disqualified me from a job.

## Exhibit A — Inventive

One thing I rather enjoy about examining these old repositories is that the code provides an additional layer of context to events I remember from my career.

A repository can preserve libraries I used, project boundaries I established, tests I wrote and the ways I arranged to build and deploy the software.

It can't tell you everything that happened in the course of developing it.

The NetAssure repository on GitHub contains precisely two commits. The second commit, recorded on April 16, 2019, is entitled:

> Initial commit of all code

That is a rather substantial initial commit.

The archived tree contains 821 tracked files, of which 560 are TypeScript source files. There is a browser application, a Node.js server, a separately packaged notification service, a relational database schema and an extensive collection of integration code.

Does that mean I wrote 821 files on April 16, 2019?

No.

This was an imported snapshot of an existing project. Git records when I placed the code in this particular repository, not when I began working with Miguel, how long the client project took, or the development history that preceded the import.

But it does preserve a considerable amount of what I built.

And unlike the previous exercises, nobody had invented the underlying requirements to find out whether I knew how to write software.

There was a client. There was a system to build. There were things the application had to interact with.

That was the fucking job.

## Exhibit B — What Exactly Was NetAssure?

A network-assurance application.

It brought information about networks, circuits, hosts, devices, alerts, notifications, vendors, support cases and other operational concerns into an application somebody could actually use.

The Angular application's navigation includes dashboards, reports, network maps, devices, notifications, alerts, vendors, support and administrative functions such as billing, settings, backups and SNMP configuration.

The backend exposes resources corresponding to those areas. Its server startup registers controllers for things such as circuits, devices, hosts, graphs, history, alerts, reports, support cases and vendor files.

The preserved Swagger document is entitled *Network Assure REST API*.

A retrospective examination of that document produces the following inventory:

| HTTP method | Documented operations |
| --- | ---: |
| GET | 57 |
| POST | 18 |
| PUT | 4 |
| DELETE | 6 |
| **Total** | **85** |

These operations are distributed across 73 documented API paths.

This is a count of the retained Swagger 2.0 contract, not a claim that I have started the historical server in 2026 and tested every endpoint.

It is nevertheless a useful illustration of the extent of the application.

There is an interesting distinction here. I didn't invent the systems being monitored. I wasn't developing a proprietary new network-monitoring algorithm or inventing a networking protocol. The application interfaced with existing systems and presented their capabilities and data in a useful form.

A significant part of the work involved taking various services, establishing how to communicate with them and making the result coherent for the application user.

That is exactly what I wanted to demonstrate by showing somebody the code.

## Exhibit C — The Architecture

Looking back at the project, I am particularly amused by the fact that nearly all of it was TypeScript.

The web client was Angular 5.2, with a Node.js and Express backend written in TypeScript. The notification service was also TypeScript.

The repository separates the presentation, server and notification concerns:

| Component | Purpose |
| --- | --- |
| Angular web client | Dashboards, navigation, configuration and operational interfaces |
| Express / TypeScript REST server | API endpoints, authentication, integration services and data access |
| MariaDB / TypeORM | Relational application data, entity mappings and schema evolution |
| NotificationService | An independently packaged AWS Lambda function for routing alerts and delivering notifications |
| External services | Network monitoring, support cases, notifications, storage and operational telemetry |

At a high level, the architecture looks something like this:

```mermaid
flowchart TD
    Users["Application users"] --> UI["Angular web client"]
    UI --> API["Express / TypeScript REST API"]
    API --> DB["MariaDB / TypeORM"]
    API --> Zabbix["Zabbix"]
    API --> Salesforce["Salesforce"]
    API --> Cloud["Cloud storage and other integrations"]
    Monitoring["Monitoring events"] --> Notification["AWS Lambda notification service"]
    Notification --> API
    Notification --> SNS["AWS SNS"]
    API --> Telemetry["Application Insights"]
    Notification --> Telemetry
```

The diagram is a retrospective reading of the source, not a reconstruction of the client's precise historical production topology.

The server uses TypeDI for dependency injection and TypeORM for data access. There's JWT authentication, separate administrative protection, CORS configuration, request logging and Application Insights telemetry. Swagger exposes the documented API.

The frontend uses lazy-loaded modules for the different operational areas. There are components, services, guards, directives, models, helpers, view models and reusable controls.

The database code contains 25 entity files and 24 TypeScript migration files, alongside the SQL schema and supporting migration material.

The migrations are rather entertaining to read, incidentally. They record ordinary application development: adding feature toggles, alert groups, vendor information, release notes, time zones, SNMP configuration and invoice-related tables.

Real software changing to accommodate real requirements.

Not a cleverly disguised exercise involving fifteen patients and a CSV file.

## Exhibit D — The Things It Talked To

The application did not live in a vacuum.

For example, the Zabbix integration provides an abstraction over the monitoring system's API. The associated services deal with hosts, proxies, triggers and other network-monitoring information.

The Salesforce integration contains authentication and support-case services. The latter exposes operations for retrieving cases, obtaining case details, reading comments, creating cases and adding comments.

There is an independently deployable notification service using AWS Lambda and SNS. It receives a monitoring event, interprets its severity, obtains matching alert rules and groups through the application API, and delivers notifications to the relevant recipients.

There is also source relating to AWS S3, Cosmos DB and Application Insights.

So what exactly was the extraordinary technology I was allegedly giving away?

I had written the application that communicated with these systems.

The underlying systems were external dependencies.

A piece of code that retrieves a support case from Salesforce is not Salesforce. A wrapper around the Zabbix API is not Zabbix. A function publishing notifications through SNS does not constitute a revolutionary new communications infrastructure.

That is not a dismissal of the engineering work involved. Bringing all these things together, exposing them consistently, building usable interfaces and arranging for the resulting software to operate is substantial work.

It just isn't some mysterious proprietary algorithm that somebody could copy out of the repository and thereby acquire the client's business.

In my assessment, there was nothing particularly special about the underlying business logic in the code I retained. It was largely presentation, integration and orchestration. There are obviously application decisions in the source — things like matching an alert against configured rules and deciding which recipients to notify — but this wasn't an archive containing some secret network technology I had invented for the client.

Nor could somebody simply take that snapshot, press a fucking button and have a working copy of the original commercial system.

The application depends on the surrounding systems, their configuration and their data. The retained code is not the environment in which it originally operated.

I used it as a source-code demonstration of my own engineering work.

## Exhibit E — Ah, the Fucking Tests Again

The archaeological inventory discovers 91 files matching the TypeScript test-file naming conventions.

| Area | Test source files |
| --- | ---: |
| Web client and shared application code | 62 |
| API server | 24 |
| Notification service | 5 |
| **Total** | **91** |

These are files, not individual executable test cases. One notification-service spec is empty, so the file count should not be confused with ninety-one completed tests. I haven't executed the historical test suites as part of this retrospective.

The frontend has Jasmine and Karma test infrastructure, with Protractor end-to-end testing. The backend contains Mocha-based unit and integration test scripts, and there is a separate Mocha test arrangement for the notification service.

The various package scripts even distinguish between running the tests locally and producing output for TeamCity.

This is something I rather like about the series of old repositories I've been examining.

In Exhibit No. 006, the sixty-minute menu, I created a test project containing a test method named `Should_Test()` and did not finish writing an actual test.

In Exhibit No. 007, the image event processor, I was given a week and wrote tests for both the API and the frontend.

Here, I am looking at a commercial application containing tests at multiple levels, separately packaged components, persistence mappings and migrations, documented API interfaces and integration boundaries.

Not because somebody required me to generate a portfolio of NUnit, Jasmine and Mocha test files as part of an interview.

Because that was the work.

## Exhibit F — TeamCity, Octopus and Other Familiar Archaeological Finds

Anybody who has read about the Ultimate Pipeline or the three cats of Exhibit No. 005 will not be especially surprised by what else is in this repository.

There are Dockerfiles for the client and the server.

There are ECS task definition files for deploying the web application and its API. There are build scripts, deployment scripts, prerequisite scripts and Octopus packaging scripts.

The repository even contains Dockerfiles for a TeamCity server and agent.

There is a separate Serverless Framework configuration for the AWS Lambda notification service. Its package scripts build the package, run tests, invoke the function locally and deploy it.

The historical source refers to a Node.js 6.10 Lambda runtime. Meanwhile, the frontend's dependencies identify an Angular 5-era application.

A different generation of tools.

But the same familiar concerns: how to build it, how to test it, how to package it, how to configure it and how to get it somewhere it can run.

The presence of the source configuration describes the delivery mechanisms I put into the project; the retained snapshot does not contain a verified record of every historical deployment.

That's quite a lot of engineering evidence, however, for somebody interested in evaluating my ability to develop software.

Which brings us to the United Kingdom.

## The Advertising Agency

Sometime afterward, I was pursuing a job with an advertising agency in the UK.

I used NetAssure as a demo.

Remember, this wasn't one of the interview assignments in the preceding exhibits. This was an actual commercial application I had authored while working for Miguel's consulting company, Inventive.

I was demonstrating my ability to develop software by showing software I had developed.

Rather straightforward, I thought.

Well, the people assessing me apparently arrived at a substantially different conclusion.

They were concerned that, if I worked for them, I might subsequently share their code.

And that was sufficient to disqualify me.

I find that fucking magnificent.

The purpose of the demo was to establish what I could do. It had a web client, an API, models, services, integration code, database migrations, test infrastructure and deployment arrangements. The archived code relied on infrastructure that wasn't being supplied as part of the demonstration.

They couldn't take it and run the original system themselves.

I was showing them the implementation I authored. I wasn't offering them access to a client's operational environment.

Yet the existence of the example was interpreted as an indication of what I might do with their hypothetical future code.

I am not arguing that companies should be indifferent to confidentiality, nor does writing software automatically settle questions about its ownership. That is a different question.

What I found absurd was the conclusion they reached about me from the existence of this particular portfolio demonstration.

I didn't think their objection was justified then, and I don't think it is justified now.

I had experienced enough arrogance, condescension and discrimination in my dealings with parts of the British technology sector to have developed a fairly low tolerance for that sort of professional self-importance.

This particular incident did absolutely nothing to improve my opinion.

These were people evaluating my technical competence. I had provided them with a rather substantial example of that competence.

And now the fucking example itself was the problem.

## The Lucifer Department of Technical Recruitment

*An entirely fictional excerpt from the Department of Infernal Recruitment's assessment framework.*

| Evidence submitted | Assessment outcome |
| --- | --- |
| No code | Insufficient evidence of practical competence |
| Simple coding exercise | Insufficient evidence of commercial experience |
| Timed coding exercise | Candidate may not have had sufficient time to demonstrate quality |
| Complete coding exercise with unsolicited UI | Excellent implementation; position filled internally |
| Historical commercial application authored by candidate | Excessive evidence; concerns about potential future disclosure |

The Department recognizes that a person capable of writing software may previously have written software.

It would nevertheless like to reserve the right to regard the existence of evidence of that activity as a reason not to employ the individual.

Candidates are encouraged to demonstrate their professional experience while ensuring that no demonstrable evidence of their professional experience is presented.

The ideal submission consists of a reference to software whose existence cannot be confirmed, accompanied by a lengthy technical questionnaire designed to establish whether the candidate understands the software he is forbidden from showing.

## Alan Shore for the Defence

Ladies and gentlemen of the jury, I would like to introduce Exhibit No. 008.

Unlike the previous set of exhibits, it was not produced at the request of any party conducting an interview.

It is the retained source of a real commercial application, authored by my client.

The prosecution has suggested that its appearance in his portfolio establishes a risk that, should he be employed by the prosecution, he may in the future disclose their code.

The prosecution is entitled to consider confidentiality. We are not asking it to publish the contents of its own repository.

But let us consider what was actually submitted.

A TypeScript application comprising a browser frontend, a web API, a notification service, tests, database migrations, documentation and interfaces to various external systems.

Our client has not submitted a working copy of the original client's infrastructure. He has submitted source code as evidence of his ability to construct an application interacting with that infrastructure.

And the particular capabilities the prosecution presumably wished to establish were whether he could construct applications, implement interfaces, test software and organize the work involved in delivering it.

These are capabilities the evidence is remarkably well suited to illustrate.

Instead, the evidence was apparently deemed inadmissible on the grounds that its submission constitutes evidence of a separate, entirely hypothetical future event.

Ladies and gentlemen, my client was not convicted of being unable to write software.

He was disqualified for providing evidence that he could.

The defence rests.

## Three Exhibits, Three Rather Different Outcomes

I find the juxtaposition of these last three exhibits enormously entertaining.

First, the company that wanted me to demonstrate whether I could write code in sixty minutes.

I gave them a recursive menu structure and three projects. I nearly abandoned the interview over the time limit. Eventually they hired me, and the people I worked with there became part of one of the most memorable periods of my professional career.

Then the company that gave me a week to implement an image event processor.

I gave them an API, tests, documentation, a cloud deployment and an Angular UI they hadn't asked for. They didn't hire me. Nearly two years later, the dog still works.

And somewhere among the other episodes of my professional life, there is this UK advertising agency.

I didn't even have to invent an application for them to inspect.

I already had one.

A real commercial project. Entirely authored by me. Hundreds of files. Dozens of test files. Interfaces and integrations with a variety of actual systems.

They decided that showing them the work was sufficient reason to stop the process.

The magnificent thing about examining all of this years later is that the recruitment decisions are gone. Inventive is gone. Whatever the advertising agency was doing at the time has continued without my involvement.

The code, however, is still there.

And it is a rather interesting archaeological record of what I was doing before spending seven weeks putting cats into a distributed application.

The investigation continues.

---

*Historical evidence: the [original NetAssure repository](https://github.com/The-Running-Dev/Demo-NetAssure), its [Angular application](https://github.com/The-Running-Dev/Demo-NetAssure/tree/master/web-client/src/app), [API server](https://github.com/The-Running-Dev/Demo-NetAssure/tree/master/web-client/server), [Swagger contract](https://github.com/The-Running-Dev/Demo-NetAssure/blob/master/web-client/server/docs/swagger.json), [notification service](https://github.com/The-Running-Dev/Demo-NetAssure/tree/master/NotificationService), [database migrations](https://github.com/The-Running-Dev/Demo-NetAssure/tree/master/web-client/server/migrations) and [repository history](https://github.com/The-Running-Dev/Demo-NetAssure/commits/master/). The technical inventory comes from a static examination of the retained April 2019 snapshot, not a newly rebuilt or executed application. The Inventive engagement, authorship, interview and recruitment decision are my personal recollections. The satirical sections are fictional.*

*The Archaeological Department of SubZeroDev regrets to inform the prosecution that the evidence remains inadmissibly interesting.*
