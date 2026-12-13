---
title: "Enterprise FizzBuzz: An Architectural Crime Committed in 2015"
description: "Eleven years later, an architectural audit of a ten-line interview exercise turned into an enterprise application, complete with dependency injection, events, tests, and spectacularly incorrect FizzBuzz."
slug: enterprise-fizzbuzz
authors:
  - subzerodev
date: 2026-12-13T15:37:00Z
tags:
  - throwback-thursdays
  - development
  - architecture
  - work-career
  - absurd
---

*Or how I turned a ten-line programming exercise into an enterprise software solution, confused an interviewer, violated several principles of common sense, and still didn't get the job.*

**Original implementation:** October 8, 2015  
**Architectural review:** December 13, 2026  
**Architect responsible:** Unfortunately, me.  
**Business value:** Under investigation.  
**Production readiness:** Let's not get carried away.

---

Eleven years ago, I committed an architectural atrocity.

Nobody died. No production databases were harmed. No international treaties were violated. Nevertheless, what I did to FizzBuzz probably warranted a hearing before an international tribunal of software engineers.

Today, I found the original source code.

And I have questions.

Mostly for myself.

Who authorized this? Who approved the architecture? Where was the adult supervision?

Unfortunately, I was the adult supervision.

<!-- truncate -->

*The inaugural entry in [Throwback Thursdays](/series/throwback-thursdays/) — on a Sunday, because even the calendar is apparently subject to architectural discretion.*

## The Interview

Somewhere around 2015, a friend recommended me for a position at an insurance company and, rather helpfully, told me that the technical interview would involve FizzBuzz.

For the uninitiated, FizzBuzz is a programming exercise designed to establish whether a candidate possesses approximately the intellectual capacity required to operate a microwave.

The requirements are devastatingly simple:

- Count from one to one hundred.
- If a number is divisible by three, print Fizz.
- If divisible by five, print Buzz.
- If divisible by both, print FizzBuzz.
- Otherwise, print the number.

That's it.

Civilizations have collapsed over more complicated problems.

A perfectly reasonable developer might write:

```csharp
for (int i = 1; i <= 100; i++)
{
    Console.WriteLine(
        i % 15 == 0 ? "FizzBuzz" :
        i % 3 == 0 ? "Fizz" :
        i % 5 == 0 ? "Buzz" :
        i.ToString());
}
```

A perfectly reasonable developer would then close Visual Studio and go have a beer.

I was apparently not a perfectly reasonable developer.

## The Unnecessary Architectural Intervention

Having been informed of the exercise in advance, I decided to prepare.

What I should have prepared was a simple solution.

What I actually prepared was an enterprise-grade architectural response to the emerging global crisis of integers being divisible by three and five.

I knew it was ridiculous at the time. I was laughing at myself while putting it together.

But I kept going.

Because apparently, once you've decided to make something unnecessarily complicated, the only thing worse than continuing is demonstrating restraint.

## The Interviewer Meets the Enterprise

The gentleman asked me to implement FizzBuzz.

I opened Visual Studio.

And off I went.

I already knew what I was going to build, and I was sufficiently comfortable with C# and Visual Studio that I started flying through the implementation.

Projects. Interfaces. Classes. Configuration. Dependencies. Events. Tests.

At some point, the poor bastard asked me to slow down because he couldn't follow what I was doing.

I still remember that moment eleven years later.

He had asked me to demonstrate that I could divide numbers.

I was establishing an engineering division.

Imagine interviewing someone for a driving position, asking them to demonstrate parallel parking, and watching them construct a municipal transportation authority.

That was approximately the situation.

And I was thoroughly enjoying myself.

---

## December 2026: The Architectural Audit

Eleven years later, I have recovered the original ZIP archive and subjected this magnificent piece of engineering to a contemporary source-code review.

The core business logic, interfaces, bootstrapper, configuration and automated tests carry timestamps from October 8, 2015.

The archived project files currently target .NET Framework 4.8, and some files have timestamps from 2025, so the archive isn't an entirely untouched historical snapshot.

Nevertheless, the original architectural crime remains remarkably well preserved.

Let's examine the evidence.

### Exhibit A: The Solution Structure

Three separate Visual Studio projects.

| Project | Responsibility |
|---|---|
| `FizzBuzz` | Console application and presentation layer |
| `FizzBuzz.Business` | Business logic, contracts, configuration and dependency injection |
| `FizzBuzz.Tests` | NUnit automated tests |

Yes.

**FizzBuzz.Business.**

I gave FizzBuzz a fucking business layer.

What business?

Who were our customers?

What was our revenue model?

Were we planning to disrupt the integer divisibility market?

Nobody knows.

Not even the architect.

And unfortunately, the architect was me.

### Exhibit B: The Engineering Capabilities

The review identified the following architectural and engineering features:

- Separation of concerns.
- Interface-based programming.
- Constructor dependency injection.
- StructureMap inversion-of-control container.
- Automatic assembly scanning.
- Convention-based dependency registration.
- Configurable execution boundaries.
- Event-driven architecture.
- Custom event arguments.
- LINQ-based enumeration.
- Four automated NUnit tests.
- A dedicated application bootstrapper.

For FizzBuzz.

I would like everyone to take a moment to appreciate that list.

This was not an insurance platform, an international banking system or a distributed financial transaction processor.

This was an application concerned with the divisibility of fucking integers.

### Exhibit C: The Architecture

Naturally, a system of this complexity requires an architectural diagram.

```mermaid
flowchart TD
    A[Console Application] --> B[Bootstrapper]
    B --> C[StructureMap IoC Container]
    C --> D[IFizzBuzzService]
    D --> E[FizzBuzzService]
    E --> F[IFizzBuzzConfiguration]
    F --> G[FizzBuzzConfiguration]
    E --> H[FizzFound Event]
    E --> I[BuzzFound Event]
    E --> J[FizzBuzzFound Event]
    H --> K[Console Output]
    I --> K
    J --> K
    L[NUnit Tests] --> D
```

There it is.

An actual architectural diagram for FizzBuzz.

Eleven years later, we can finally visualize the complex relationships between our enterprise integer-processing components.

We have an application composition root, a dependency injection container, service contracts, configuration abstractions, an event-producing business service, event consumers and an automated testing layer.

The number fifteen has to navigate an organizational structure.

I'm surprised I didn't make it fill out a timesheet.

### Exhibit D: Dependency Injection

Naturally, the console application couldn't simply instantiate the FizzBuzz service.

That would have been dangerously straightforward.

We needed StructureMap.

And not merely StructureMap. We needed automatic assembly discovery and convention-based dependency registration.

Here is the actual bootstrapper (with namespace and imports omitted):

```csharp
public class Bootstrapper
{
    public static Container IoC { get; set; }

    public static void Init()
    {
        IoC = new Container();

        IoC.Configure(config =>
        {
            config.Scan(scan =>
            {
                // Scan all the assemblies
                scan.AssembliesFromApplicationBaseDirectory();

                // The default conversion is IService being implemented by Service
                scan.WithDefaultConventions();
            });
        });
    }
}
```

**Automatic dependency discovery through assembly scanning. For FizzBuzz.**

I was apparently concerned that manually registering our approximately two dependencies would become an operational burden as the organization scaled.

God forbid the application should need a third dependency.

We would have been completely fucked.

### Exhibit E: Service Contracts

Then came the service interface:

```csharp
public interface IFizzBuzzService
{
    event EventHandler FizzFound;

    event EventHandler BuzzFound;

    event EventHandler FizzBuzzFound;

    void OnFizzFound(NumberFoundEventArgs args);

    void OnBuzzFound(NumberFoundEventArgs args);

    void OnFizzBuzzFound(NumberFoundEventArgs args);

    void Run();
}
```

And a separate configuration contract:

```csharp
public interface IFizzBuzzConfiguration
{
    int FromNumber { get; set; }

    int ToNumber { get; set; }
}
```

Because what if the organization needed to replace its FizzBuzz provider?

What if a hostile acquisition required us to migrate to a competing Buzz implementation?

What if the European Union introduced regulations governing the distribution of Fizz?

What if stakeholders demanded that we process numbers beyond one hundred?

We had to be ready.

The configuration implementation was equally magnificent:

```csharp
public class FizzBuzzConfiguration : IFizzBuzzConfiguration
{
    public int FromNumber { get; set; }

    public int ToNumber { get; set; }

    public FizzBuzzConfiguration()
    {
        FromNumber = 1;
        ToNumber = 100;
    }
}
```

Our highly configurable enterprise platform could now support alternative numerical boundaries without requiring changes to the underlying business service.

Nobody had requested this capability.

But nobody had explicitly prohibited it, either.

And apparently, that was sufficient authorization.

### Exhibit F: The Event-Driven Revolution

Somewhere during this magnificent intellectual breakdown, I decided that discovering a number divisible by three constituted a business event.

Consequently, the service exposed three events:

```csharp
public event EventHandler FizzFound;
public event EventHandler BuzzFound;
public event EventHandler FizzBuzzFound;
```

With custom event arguments, naturally:

```csharp
public class NumberFoundEventArgs : EventArgs
{
    public int Number { get; set; }
}
```

The presentation layer could subscribe to these events and respond accordingly.

The integer fifteen could now announce its arrival to interested parties across the enterprise.

Had I introduced a message broker, we could have distributed the news internationally.

Imagine an organization receiving a notification from its European infrastructure:

> **Breaking:** A FizzBuzz has been detected in the Brussels region. The relevant stakeholders have been notified.

Had I been building this today, the architecture would probably have included Kubernetes, OpenTelemetry, distributed tracing, an event store, a replay engine and a disaster recovery strategy for the catastrophic scenario in which a Fizz arrived without its corresponding Buzz.

Fortunately, there were limits to my madness in 2015.

Marginal ones.

### Exhibit G: The Actual Business Logic

Buried underneath all that infrastructure is the actual implementation.

This is the original business logic, reformatted for readability:

```csharp
public void Run()
{
    Enumerable.Range(
        _configuration.FromNumber,
        _configuration.ToNumber)
        .ToList()
        .ForEach(item =>
        {
            if (item % 15 == 0)
                OnFizzBuzzFound(
                    new NumberFoundEventArgs()
                    {
                        Number = item
                    });

            if (item % 3 == 0)
                OnFizzFound(
                    new NumberFoundEventArgs()
                    {
                        Number = item
                    });

            if (item % 5 == 0)
                OnBuzzFound(
                    new NumberFoundEventArgs()
                    {
                        Number = item
                    });
        });
}
```

There it is.

The beating heart of the enterprise.

Three modulo operations.

The culmination of our architectural investment.

The reason we apparently needed three projects, an IoC container, service contracts, configuration abstractions and an event-driven application model.

I even materialized the entire range into a list before iterating over it.

Because apparently, a hundred integers represented a dataset of sufficient strategic importance to warrant advance preparation.

### Exhibit H: The Presentation Layer

The console application doesn't even know how to calculate FizzBuzz.

And, in architectural terms, that's actually rather nice.

It resolves the business service through the IoC container, subscribes to its events and handles presentation.

```csharp
static void Main(string[] args)
{
    Bootstrapper.Init();

    var service =
        Bootstrapper.IoC.GetInstance<IFizzBuzzService>();

    service.FizzFound += delegate(
        object sender, EventArgs eventArgs)
    {
        Console.WriteLine(
            "Fizz! at {0}",
            ((NumberFoundEventArgs)eventArgs).Number);
    };

    service.BuzzFound += delegate(
        object sender, EventArgs eventArgs)
    {
        Console.WriteLine(
            "Buzz! at {0}",
            ((NumberFoundEventArgs)eventArgs).Number);
    };

    service.FizzBuzzFound += delegate(
        object sender, EventArgs eventArgs)
    {
        Console.WriteLine(
            "FizzBuzz! at {0}",
            ((NumberFoundEventArgs)eventArgs).Number);
    };

    service.Run();

    Console.ReadLine();
}
```

There is genuine separation between business logic and presentation.

We could theoretically replace the console application with a desktop application, a web API, a mobile application or an international enterprise dashboard without modifying the divisibility logic.

The architectural flexibility is extraordinary.

The absence of any conceivable reason to exercise that flexibility is equally extraordinary.

### Exhibit I: Quality Assurance

Naturally, I included NUnit tests.

Four of them.

Because releasing untested FizzBuzz into production would have been professionally irresponsible.

What if we discovered a Fizz where there should have been a Buzz?

Imagine the shareholder implications.

| Test | What it verifies |
|---|---|
| `Should_Find_Fizz` | At least one Fizz event was received. |
| `Should_Find_Fizz_Three_Times` | Exactly three Fizz events were received for the configured range. |
| `Should_Find_Buzz` | At least one Buzz event was received. |
| `Should_Find_FizzBuzz` | At least one FizzBuzz event was received. |

The tests initialize the IoC container, resolve the service, subscribe to events, collect the numbers and assert against the results.

Here is one of the actual tests:

```csharp
[Test]
public void Should_Find_Fizz_Three_Times()
{
    var configuration =
        Bootstrapper.IoC.GetInstance<IFizzBuzzConfiguration>();

    configuration.FromNumber = 1;
    configuration.ToNumber = 10;

    _service = new FizzBuzzService(configuration);

    var receivedEvents = new List<int>();

    _service.FizzFound += delegate(object sender, EventArgs e)
    {
        receivedEvents.Add(((NumberFoundEventArgs)e).Number);
    };

    _service.Run();

    Assert.IsTrue(receivedEvents.Count == 3);
}
```

Look at that.

Configurable test boundaries. Dependency resolution. Constructor injection. Event subscriptions. Collection of observed results. Assertions.

The other three tests largely establish that something happened.

Excellent.

We had automated assurance that the enterprise was operational in some capacity.

---

## The Findings: Houston, We Have a Fucking Problem

Now comes the truly magnificent part.

The 2026 architectural review identified several technical deficiencies in my original implementation.

And this is where the whole thing transcends comedy and becomes an extraordinarily accurate satire of enterprise software development.

### Finding 01 — Configurable Numerical Boundaries Are Incorrect

**Severity:** Moderate.  
**Affected component:** Enterprise numerical range management.

The implementation uses:

```csharp
Enumerable.Range(
    _configuration.FromNumber,
    _configuration.ToNumber)
```

Unfortunately, `Enumerable.Range()` accepts a starting number and a **count**, not a starting number and an ending number.

With the default configuration, starting at one and processing one hundred numbers happens to work.

But configure the range from 10 to 20, and the system processes twenty numbers beginning at ten, ending at twenty-nine.

Our enterprise-grade configuration abstraction does not correctly implement its own apparent contract.

The test suite doesn't catch this because its explicit range test starts at one.

Tremendous.

### Finding 02 — Fifteen Experiences an Identity Crisis

**Severity:** High, assuming anyone gives a shit.  
**Affected component:** Enterprise event classification.

The three conditions are independent:

```csharp
if (item % 15 == 0)
    OnFizzBuzzFound(...);

if (item % 3 == 0)
    OnFizzFound(...);

if (item % 5 == 0)
    OnBuzzFound(...);
```

Consequently, fifteen produces:

```text
FizzBuzz! at 15
Fizz! at 15
Buzz! at 15
```

According to conventional FizzBuzz, fifteen should produce exactly one result: FizzBuzz.

My implementation enthusiastically announces all three.

Our enterprise integer-processing platform has a fundamental business-rule defect.

But look at the separation of concerns.

### Finding 03 — Ordinary Numbers Have Been Excluded

**Severity:** High.  
**Affected component:** Numerical inclusion and diversity.

Conventional FizzBuzz prints the original number when it is divisible by neither three nor five.

My application doesn't.

The numbers one, two, four, seven and their similarly unfortunate colleagues have been entirely excluded from the enterprise.

No output.

No events.

No representation.

Apparently, they failed to meet the business's eligibility requirements.

We may need to establish a committee.

### Finding 04 — Automated Tests Provide Questionable Assurance

**Severity:** High.  
**Affected component:** Enterprise quality governance.

Three of the four tests verify that at least one event occurred.

They don't verify:

- The exact expected numbers.
- That no incorrect numbers produced events.
- That events were mutually exclusive.
- That ordinary numbers were handled correctly.
- That configurable boundaries worked for starting values other than one.

The fourth test verifies an exact event count but doesn't assert the identities of the three numbers.

We have an automated test suite that could happily report success while the application fails several of its original requirements.

I had apparently anticipated the future of enterprise software quality assurance.

### The Architecture Review Summary

| Category | December 2026 assessment |
|---|---|
| Separation of concerns | Genuinely good |
| Dependency injection | Functional design, spectacularly unnecessary |
| Extensibility | Far beyond any plausible requirement |
| Event-driven design | Interesting, completely disproportionate |
| Configuration | Abstracted, but incorrect for general ranges |
| Automated testing | Present, but insufficient |
| Performance | Unlikely to threaten civilization |
| Business requirements | Partially implemented |
| Architectural restraint | Not detected |
| Entertainment value | Exceptional |

I had built an extensible, configurable, dependency-injected, event-driven, unit-tested enterprise application and somehow neglected to implement the actual requirements of FizzBuzz.

**I had achieved enterprise software development in its purest form.**

Somewhere, an Agile consultant should be charging money to teach this.

---

## Alan Shore for the Defence

At this point, I would like to introduce legal representation.

My client stands accused of aggravated overengineering, reckless abstraction, unnecessary dependency injection and the architectural abuse of innocent integers.

The prosecution argues that the entire problem could have been solved in approximately ten lines of code.

We do not dispute this.

The prosecution further argues that the defendant's elaborate solution did not even satisfy the conventional functional requirements.

Again, regrettably, we do not dispute this.

However, ladies and gentlemen, I ask you to consider the broader circumstances.

My client was asked to demonstrate his programming capabilities.

He demonstrated dependency injection.

He demonstrated separation of concerns.

He demonstrated interface-based programming, configuration, event handling and automated testing.

He demonstrated an extraordinary familiarity with Visual Studio.

He demonstrated, perhaps most convincingly, that he should never be left unsupervised with a simple programming exercise.

Was the solution disproportionate?

Certainly.

But if disproportionate architectural solutions constituted criminal behavior, the entire enterprise software industry would currently be serving consecutive life sentences.

I rest my case.

## Discount Marcus Reflects

> Waste no more time arguing about what a good programmer should be. Be one. Although, perhaps, exercise some fucking restraint when the requirements consist of three conditional statements.

The Stoics teach us that we cannot control external events, only our responses to them.

In 2015, I could not control the interviewer's decision to ask me to implement FizzBuzz.

I could, however, control my response.

Unfortunately, my response involved an inversion-of-control container.

Marcus Aurelius would have written a loop.

I wrote an organizational structure.

We are not the same.

## Lucifer Identifies a Business Opportunity

Lucifer, naturally, sees absolutely nothing wrong with the architecture.

The only obvious failure was the absence of a commercialization strategy.

Introducing:

### FizzBuzz Enterprise Edition

| Subscription | Features |
|---|---|
| Community | Fizz |
| Professional | Fizz and Buzz |
| Enterprise | FizzBuzz, configuration and automated event delivery |
| Enterprise Plus | Ordinary numbers |
| Premium Support | Someone explains `Enumerable.Range()` to the architect |

Numbers divisible by fifteen will incur an additional processing charge because they currently produce three events.

We shall call that enhanced engagement.

A new executive team will be appointed.

The CEO will receive millions in stock options.

The engineering department will receive a pizza party.

An IPO will follow once we establish sufficient recurring revenue from the number three.

And if anybody questions the business model, we will recalibrate their salary bands.

## The 2026 Remediation Plan

As a responsible software architect, I must now address the findings identified in the review.

I propose the following modernization initiative:

1. Establish a FizzBuzz architectural governance committee.
2. Create a modernization roadmap.
3. Introduce a formal domain model for integer classification.
4. Migrate to contemporary .NET.
5. Introduce an event store with deterministic replay.
6. Implement OpenTelemetry instrumentation.
7. Deploy through Kubernetes.
8. Establish disaster recovery and operational readiness criteria.
9. Develop an AI-powered FizzBuzz classification service.
10. Eventually fix the three fucking conditional statements.

The estimated implementation period is eighteen months.

The budget is confidential.

The project has already been divided into milestones, and the architecture will be reviewed by three independent AI agents.

Opus will produce a comprehensive implementation brief.

A red-team review will identify seventeen deficiencies in the brief.

The revised brief will receive another red-team review.

Somewhere around the eighth review cycle, an exhausted developer will ask why we don't simply write a bloody loop.

That developer will be referred to the architectural governance committee.

## The Epilogue Nobody Expected

I didn't get the job.

Not because of my architectural crimes.

Not because the interviewer couldn't follow what I was doing.

An unrelated background check ultimately ended the opportunity.

All that engineering.

All those interfaces.

All those meticulously discovered dependencies.

All those events announcing the magnificent arrival of divisible integers.

For absolutely fucking nothing.

Except, apparently, entertainment eleven years later.

## In My Own Defence

I genuinely love that I built this ridiculous thing.

Was it overengineered?

Spectacularly.

Was it appropriate for the requirements?

Absolutely fucking not.

Did it demonstrate that I understood dependency injection, interfaces, separation of concerns, event-driven programming, configuration and automated testing?

Yes.

Did I have fun doing it?

Immensely.

And eleven years later, am I still laughing at the ridiculous bastard who thought this was a reasonable thing to do during a technical interview?

Absolutely.

I have spent much of my professional life complaining about unnecessary complexity, pointless abstractions, corporate nonsense and architects who build elaborate solutions to nonexistent problems.

And here, preserved in a ZIP archive, is evidence that I am occasionally one of those ridiculous bastards myself.

Fair enough.

I can criticize my own work. I can acknowledge its shortcomings. I can recognize the engineering knowledge it demonstrates without pretending that the engineering decisions were justified.

I don't need to defend what I did eleven years ago.

Nor do I need to be embarrassed by it.

It was fucking funny then.

It's even funnier now.

And somewhere in all this, I think Alan Watts would appreciate the absurdity. We spend our lives taking ourselves terribly seriously, building elaborate structures around simple things, assigning importance to our creations, and occasionally forgetting that we're perfectly capable of enjoying the ridiculousness of it all.

Sometimes an integer is just an integer.

Sometimes an architectural masterpiece is just an elaborate joke.

And sometimes the best thing you can do with your own eleven-year-old source code is laugh at the bastard who wrote it.

Life is absurd. Software is absurd. I am apparently not exempt.

---

*The original implementation remains unchanged. No remediation has been authorized. No automated tests were executed during the 2026 review. The architectural crime scene has been preserved for historical and comedic purposes.*

*Now, if you'll excuse me, I need to establish a governance committee to discuss the possibility of implementing `FizzBuzz.Business.V2`.*

*We haven't decided whether to support the number 105 yet.*

*That's pending stakeholder approval.*
