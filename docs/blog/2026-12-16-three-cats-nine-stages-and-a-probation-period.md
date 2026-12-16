---
title: "Three Cats, Nine Stages, and a Probation Period"
description: "A 2019 probation exercise becomes a distributed architecture for three cats, and lays the groundwork for an enterprise deployment pipeline."
slug: three-cats-nine-stages-and-a-probation-period
authors:
  - subzerodev
date: 2026-12-16T00:00:00Z
tags:
  - throwback-thursdays
  - development
  - architecture
  - work-career
  - absurd
---

*Or how Garfield acquired a distributed cloud architecture, seventeen projects, seventy-six automated tests, a Kubernetes cluster, and an enterprise deployment pipeline while his architect was apparently taking too fucking long.*

<!-- truncate -->

**Throwback Thursdays — Exhibit No. 005**

- **Year:** 2019
- **Location:** Barcelona, Spain
- **Employer:** Derivco
- **Assignment:** Technical onboarding during probation
- **Expected duration:** Apparently three weeks, although nobody told me that
- **Actual duration:** Approximately seven weeks
- **Repositories:** Seven
- **Technical stages:** Nine
- **Artificial intelligence:** None
- **Registered cats:** Three
- **Architectural restraint:** Under investigation

---

## Welcome to Barcelona

In 2019, I joined Derivco in Barcelona as a software development team lead.

This was before COVID, before artificial intelligence became my preferred accomplice in architectural misconduct, and before Garfield would require a Kubernetes cluster to conduct his professional affairs.

The division consisted of approximately sixty people, spread across eight teams, with seven or eight team leads.

It was multicultural, technically diverse, and, despite some of the corporate nonsense that inevitably accompanies organizations of this size, one of the most extraordinary collaborative engineering environments I've ever experienced.

But first, I had to complete my probation assignment.

And understand what the fuck Michael was saying.

## Gimli and the Closed Captions

Michael was Irish.

Michael also had a rather magnificent ability to conduct entire conversations while apparently mumbling into his own beard.

For approximately the first six months of my employment, I struggled to understand what the man was saying during meetings.

One-on-ones were particularly entertaining.

There I was, a newly appointed team lead, participating in a professional discussion, attempting to look appropriately engaged while internally processing something resembling:

*What the actual fuck did Michael just say?*

Fortunately, technology intervened.

I discovered closed captions.

For video meetings, I could now read what Michael was saying while Michael was saying it.

Artificial intelligence may not have been building my software in 2019, but speech recognition was already making a substantial contribution to my professional survival.

Eventually, Michael came to Barcelona. We hung out a few times, and I remember him riding one of those electric scooters around the city.

Short Irish bloke. Bald head. Magnificent reddish beard.

Naturally, I called him Gimli.

Not secretly.

Not behind his back.

To his face.

Michael had become a member of the Fellowship of the Deployment Pipeline, although nobody had formally informed him of his appointment.

Chris was my manager. Michael was Gimli. I would eventually become Hannibal.

The organizational chart was developing some interesting inconsistencies.

---

# Part I — The Assignment

## Apparently, I Was Taking Too Long

The probation exercise consisted of several progressive technical assignments intended to familiarize developers with the technologies used within the organization.

There were nine stages.

The assignment involved desktop application development, databases, dependency injection, testing, REST APIs, messaging systems, cloud infrastructure, observability, serverless functions, containers, and deployment automation.

Fair enough.

I was told to take as long as I needed.

So I did.

Other people apparently completed the exercise in around three weeks.

I took approximately seven.

At some point, Chris expressed concern that I was taking too long.

My response, in substance, was:

> Well, that's unfortunate. It'll take as long as it takes.

If you want me to complete something within three weeks, tell me that when I start.

Don't tell me to take as long as I need and subsequently become concerned when I take as long as I need.

I understood the purpose of probation to be establishing whether I knew what the fuck I was doing.

I did not understand it to be an Olympic event in which developers competed to introduce the smallest possible amount of thought into a technical exercise before declaring it complete.

I wasn't going to rush through it.

I wanted to consider testability, usability, architectural boundaries, maintainability, configuration, deployment, and how the different technologies fit together.

Not because I had planned to transform the organization's software delivery infrastructure.

Not because I was trying to impress anyone.

Because that's how I build software.

## The Cats Were My Fault

The original assignment didn't require cats.

I don't remember the precise business entities specified in the initial exercise.

What I do remember is deciding that I couldn't be bothered with them.

Fuck it.

We're doing cats.

The resulting application would manage cats and their fictional abilities.

Because why not?

The first repository contains a 237-byte JSON file with two feline employees:

- Widget.
- Garfield.

Mr. Boots would join the organization later, during its cloud transformation.

The application was supposed to manage a name and an ability.

That was the business problem.

Everything that follows should be viewed in light of that information.

---

# Part II — The Architectural Archaeology

## Seven Repositories, Nine Stages

In December 2026, approximately seven years after completing the assignment, I found all seven original repositories.

The original source. The original documentation. The original commits. The original mistakes.

Nothing retrospectively perfected by AI.

Nothing rewritten to make my younger self appear more competent.

Including the increasingly desperate commit messages I wrote while attempting to persuade Azure DevOps to deploy two containers.

The retained repository history establishes the following progression:

| Repository | First recorded commit | Last recorded commit | Files | Project files |
|---|---|---|---:|---:|
| Starter.Stage1 | Nov 14, 2019 | Nov 23, 2019 | 45 | 6 |
| Starter.Stage2 | Nov 14, 2019 | Nov 23, 2019 | 97 | 11 |
| Starter.Stage3 | Nov 20, 2019 | Nov 26, 2019 | 115 | 13 |
| Starter.Stage4 | Nov 27, 2019 | Dec 2, 2019 | 115 | 13 |
| Starter.Stage5 | Dec 2, 2019 | Dec 20, 2019 | 117 | 13 |
| Starter.Stage6 | Dec 2, 2019 | Dec 3, 2019 | 88 | 12 |
| Starter.Stage7 | Dec 3, 2019 | Dec 30, 2019 | 128 | 17 |

Forty-six elapsed calendar days between the earliest and latest recorded commits.

Seven weeks, give or take.

The seven repositories contain 705 tracked files in total, although many are successive versions of the same files.

The final repository incorporates the requirements of stages seven, eight and nine.

And the evolution looks something like this:

```mermaid
flowchart TD
    A["Stage 1: WPF, JSON, IoC, TDD"]
    B["Stage 2: SQL Server, Web API, Swagger"]
    C["Stage 3: Dapper and RabbitMQ"]
    D["Stage 4: Azure Table Storage and Service Bus"]
    E["Stage 5: App Service and Application Insights"]
    F["Stage 6: .NET Core and Azure Functions"]
    G["Stage 7: YAML CI/CD and ARM"]
    H["Stage 8: Docker"]
    I["Stage 9: Kubernetes"]

    A --> B --> C --> D --> E --> F --> G --> H --> I
```

An increasingly sophisticated distributed software system.

For cats.

## Stage 1 — The Feline Persistence Department

The first stage required a WPF application, JSON persistence, dependency injection, MVVM, and test-driven development.

I responded with six projects.

| Project | Responsibility |
|---|---|
| Starter.Bootstrapper | Dependency resolution |
| Starter.Data | Models, interfaces and view models |
| Starter.Framework | Shared utilities |
| Starter.Repository | Data access and persistence |
| Starter.Tests | Unit and integration testing |
| Starter.WPF | Desktop application |

Already, the developer responsible for Enterprise FizzBuzz was making his presence felt.

The WPF application did not simply open a JSON file and display its contents.

Good heavens, no.

We had a view model, a cat repository, a separate cat-data repository, configuration abstractions, asynchronous persistence, and dependency injection.

```mermaid
flowchart LR
    WPF[WPF Application] --> VM[MainViewModel]
    VM --> CR[CatRepository]
    CR --> DR[CatDataRepository]
    DR --> FILE["237-byte JSON file"]
    IOC[Unity Dependency Injection] -.-> VM
    IOC -.-> CR
    IOC -.-> DR
```

Two repository abstractions.

Two cats.

An appropriate ratio, I thought.

### The cats immediately encountered an existential problem

The retrospective review uncovered a rather entertaining defect.

The cat repository initialized its own private, empty collection.

Retrieval and creation operated against the collection loaded from the data repository.

Update and deletion operated against that separate collection.

Consequently, updating or deleting a cat could overwrite the existing dataset with incomplete or empty contents.

I had apparently implemented an unexpected feline population-reduction strategy.

The view model also always called the repository's add operation when saving, and that operation assigned a new identifier.

Garfield could theoretically become several Garfields.

Fortunately, I had tests.

One of them was called:

```csharp
Should_Get_Exactly_3_Cats()
```

Its assertion:

```csharp
results.Count().Should().BeGreaterThan(0);
```

Exactly three.

Approximately.

Within a reasonable feline margin of error.

Neither I nor the reviewers apparently noticed.

Magnificent.

## Stage 2 — The Cats Acquire a Database

The second stage replaced JSON persistence with SQL Server and introduced a REST API, Swagger, ADO.NET, stored procedures, and a master-detail interface.

Eleven projects.

Four dedicated test projects.

A database project.

Five stored procedures to manage the feline population.

```mermaid
flowchart LR
    UI[WPF Application] --> CLIENT[API Client]
    CLIENT --> API[ASP.NET Web API]
    API --> REPO[Repository]
    REPO --> ADO[ADO.NET]
    ADO --> SP[Stored Procedures]
    SP --> DB[(SQL Server)]
```

The application no longer needed to concern itself with the location or format of its persistence mechanism.

It communicated with an API.

I implemented reusable database-command and data-record extensions, convention-based dependency registration, WPF command abstractions and observable property wrappers.

The API client used RestSharp.

The cats now had a service boundary.

Of course, the archaeological investigation found issues.

The repository wrapped synchronous database operations in `Task.Run()`. The HTTP client didn't consistently enforce successful response status codes. The view model could dereference a null selection.

These were not the last implementation problems Garfield would encounter.

But the underlying architectural boundaries were taking shape.

And those boundaries would become useful almost immediately.

## Stage 3 — Garfield Becomes Eventually Consistent

The third stage required Dapper, RabbitMQ, secondary identifiers and a message consumer capable of running as a Windows service.

The persistence implementation changed again.

The application gained an asynchronous write path.

Reads continued to go through the API. Create, update and delete operations became messages delivered through RabbitMQ.

```mermaid
flowchart TD
    UI[WPF Application] --> CS[CatService]
    CS -->|Read| API[REST API]
    CS -->|Write Commands| MQ[RabbitMQ]
    MQ --> WORKER[Topshelf Consumer]
    WORKER --> API
    API --> REPO[Dapper Repository]
    REPO --> SQL[(SQL Server)]
```

I had introduced a generic message envelope.

It contained the operation, the entity and its type.

The consumer interpreted the operation and invoked the appropriate API method.

Garfield was no longer simply updated.

A request concerning Garfield was submitted through the appropriate organizational channels.

### Distributed systems engineering, circa 2019

And here, ladies and gentlemen, is an actual piece of my original source code:

```csharp
// Hack: Make the thread sleep so the consumer
// has time to consume the message
Thread.Sleep(2000);

await GetAll();
```

I knew it was a hack.

I even documented that it was a hack.

Instead of establishing that the asynchronous operation had actually completed, I waited two seconds and assumed that it probably had.

**Eventual consistency through optimism.**

There was also automatic RabbitMQ acknowledgement, and the consumer didn't await its asynchronous HTTP calls.

The application could therefore acknowledge a message before the underlying operation had successfully completed.

Not ideal.

The cat may have been successfully updated.

The cat may not have been successfully updated.

After two seconds, the system would investigate.

Discount Store Marcus Aurelius would later observe that the developer had no control over when the message would be processed.

The developer did, however, have control over how long he could make the UI thread sleep.

Two seconds seemed philosophically sufficient.

## Stage 4 — The Cats Migrate to Azure

The fourth stage replaced SQL Server with Azure Table Storage and RabbitMQ with Azure Service Bus.

This was precisely why I had maintained architectural boundaries in the earlier stages.

The infrastructure changed substantially. The higher-level application structure remained recognizable.

The repository abstraction now handled Azure Table Storage.

The messaging abstraction now handled Azure Service Bus.

I implemented continuation-token processing so queries could retrieve multiple result segments.

I also introduced a population utility.

That utility established our final feline workforce:

```csharp
await _repository.Create(
    new Cat("Widget", Ability.Eating));

await _repository.Create(
    new Cat("Garfield", Ability.Engineering));

await _repository.Create(
    new Cat("Mr. Boots", Ability.Napping));
```

Garfield's ability was engineering.

Obviously.

Somebody had to help with this shit.

There were more issues.

The repository constructor initiated asynchronous table creation without waiting for it to complete.

Message acknowledgement still didn't establish that downstream HTTP operations had completed.

The cat's ability was used to establish its storage partition, but modifying that ability didn't automatically move it to another partition.

Garfield's eventual career transition from engineering to napping might therefore require a data migration.

These are precisely the kinds of issues that make examining historical software so entertaining.

The architecture is recognizable.

The implementation is recognizably human.

## Stage 5 — The Cats Acquire Observability

Azure App Service.

Application Insights.

Centralized telemetry.

Now we could monitor the operational history of Garfield's creation, modification or deletion.

I implemented a custom logging adapter using the Microsoft logging abstractions.

```csharp
public class ApplicationInsightsLogger
    : ILogger, IDisposable
```

The consumer logged the messages it received.

The API could report telemetry.

Everything was becoming considerably more professional.

Apart from this:

```csharp
public bool IsEnabled(LogLevel logLevel)
{
    throw new NotImplementedException();
}
```

And this:

```csharp
public IDisposable BeginScope<TState>(TState state)
{
    throw new NotImplementedException();
}
```

The observability system could observe application errors, provided the application didn't ask certain questions about the observability system itself.

The telemetry client could also remain uninitialized when its instrumentation key was absent.

Subsequent logging operations generally assumed otherwise.

The Department of Observability had apparently not observed itself.

## Stage 6 — The Cats Go Serverless

The sixth stage migrated the application to .NET Core and replaced the existing message-processing service with an Azure Function.

Unity gave way to Microsoft's built-in dependency injection.

The API became an ASP.NET Core application.

The shared libraries moved to .NET Standard.

The message-processing logic could be invoked through an Azure Service Bus trigger.

The architecture had evolved again without abandoning its principal application boundaries.

Except for one casualty.

The desktop application.

On December 3, 2019, I committed the following message:

> Removing WPF app as it's kind of broke because of .NET core mgiration

There is something wonderful about having access to your original Git history.

You cannot retrospectively pretend that everything went according to plan.

The UI was broken.

I removed it.

Swagger would have to provide the feline customer experience.

The cats continued their journey into the cloud, temporarily without a graphical interface.

---

# Part III — The Enterprise Feline Management Platform

## Stage 7, Stage 8 and Stage 9

The final repository incorporated the remaining requirements for Azure DevOps, ARM templates, Docker and Kubernetes.

The solution contained seventeen project files.

| Project | Responsibility |
|---|---|
| Starter.API | REST API |
| Starter.API.Tests | Controller tests |
| Starter.Azure.Populate | Sample data population |
| Starter.Bootstrapper | Dependency injection |
| Starter.Broker.Azure | Azure messaging implementation |
| Starter.Broker.Azure.Tests | Broker tests |
| Starter.Configuration | Typed configuration |
| Starter.Consumer | Console-hosted message consumer |
| Starter.Consumer.Azure | Azure Function consumer |
| Starter.Data | Application models, services and interfaces |
| Starter.Data.Tests | Application service tests |
| Starter.Framework | HTTP client, logging and utilities |
| Starter.Framework.Tests | Framework tests |
| Starter.Mocks | Shared testing mocks |
| Starter.Repository | Data persistence |
| Starter.Repository.Tests | Repository integration tests |
| Starter.Resources.Azure | Infrastructure as code |

There were also Dockerfiles, Docker Compose manifests, Kubernetes deployment manifests, PowerShell automation, a psake build file, ARM templates and an Azure DevOps pipeline.

And three sample cats.

```mermaid
flowchart TD
    CLIENT[API Client or Swagger] --> API[ASP.NET Core API]

    PRODUCER[Message Producer] --> BUS[Azure Service Bus]
    BUS --> HOST[Containerized Consumer]
    BUS --> FUNC[Alternative Azure Function Host]

    HOST --> SERVICE[MessageService]
    SERVICE --> CONSUMER[MessageConsumer]
    FUNC --> CONSUMER

    CONSUMER --> HTTP[Reusable API Client]
    HTTP --> API

    API --> REPO[CatRepository]
    REPO --> TABLE[(Azure Table Storage)]

    API --> TELEMETRY[Application Insights]
    HOST --> TELEMETRY

    CONFIG[Typed Configuration] -.-> API
    CONFIG -.-> HOST
    CONFIG -.-> FUNC

    BOOT[Dependency Injection] -.-> API
    BOOT -.-> HOST
    BOOT -.-> FUNC
```

I am particularly fond of the messaging abstraction in this final iteration.

The broker was responsible for transport.

The consumer was responsible for processing an individual message.

The hosted service connected the two.

The Azure Function provided an alternative hosting mechanism for the processing behavior.

Different technologies.

Different execution environments.

Recognizable application boundaries.

That was the point.

## The Cats Have Their Own Legal Department

The December 2026 review counted seventy-six NUnit test declarations in the final repository.

| Test area | Tests |
|---|---:|
| API controllers | 6 |
| Azure message broker | 4 |
| Message consumer | 5 |
| Cat service | 6 |
| Message service | 4 |
| View model | 7 |
| API client | 6 |
| Framework extensions | 30 |
| Repository integration | 8 |
| **Total** | **76** |

Eight are categorized as integration tests.

The mock implementations had acquired their own dedicated project.

There were more than twenty-five test declarations per sample cat.

I also continued testing the view model after removing the desktop application that used it.

Apparently, the former employees of the graphical interface had retained their legal representation.

Now, I don't claim that seventy-six tests establish seventy-six successful tests. The retrospective didn't rebuild and execute the historical solution.

Nor do tests establish that the things being tested are necessarily the right things.

As we have already seen, I once asserted that a quantity greater than zero was exactly three.

Nevertheless, the intention was clear.

I wanted the software to be testable.

That mattered more to me than completing the exercise in three weeks.

---

# Part IV — The YAML Nightmare

## Why the Fuck Are We Clicking Things?

I had been doing configuration-driven CI/CD since approximately 2007.

CruiseControl.NET.

NAnt.

XML configuration.

Describe the process. Version the description. Let the machine execute it.

This wasn't new to me.

But Azure DevOps YAML was.

When I arrived at Derivco, much of the deployment infrastructure I encountered was configured through graphical pipelines.

People were pleased that they could automate deployments through the Azure DevOps interface.

I was looking at these graphical arrangements of tasks and wondering why the fuck the instructions weren't checked into the repository.

I understood that the graphical tools worked.

I simply didn't want to build and maintain my deployment processes that way.

The alternative was to define the pipeline as YAML.

My first serious attempt at implementing that approach in Azure DevOps was this probation exercise.

And it was a fucking nightmare.

## Commit. Push. Fail. Repeat.

At that point, I didn't have a satisfactory way to execute the complete Azure deployment pipeline locally.

I could build applications locally.

I could run tests locally.

I could experiment with containers locally.

But to exercise the actual Azure DevOps pipeline, with its hosted agents, artifact locations, task behavior, registry connections and deployment infrastructure, I repeatedly had to commit and run the pipeline.

So I would change the YAML.

Commit it.

Push it.

Run it.

Inspect the result.

Discover that something had failed.

Change it again.

Commit it again.

Push it again.

And repeat.

The final repository contains 131 commits.

The December 12–13 period alone contains 71 recorded commits.

I remembered roughly seventy-seven attempts. The retained history establishes seventy-one commits over those two particular days, although not every commit necessarily corresponds to a separate pipeline execution.

The precise number is less important than the psychological deterioration documented in the commit messages.

And fortunately, I preserved it for posterity.

## The Stages of YAML Grief

These are actual commit messages from December 2019, arranged approximately in the order of the developing catastrophe.

| Commit message | Department of Psychological Assessment |
|---|---|
| Setting Docker Build Settings | Confidence |
| Another Attempt at the Docker Build | Optimism |
| Fixing Docker Builds Some More | Perseverance |
| Trying to Fix the build Context | Investigation |
| Trying to Fix the build Context, Again | Repetition |
| Could it be that simple?! | Bargaining |
| Again! | Frustration |
| The Context Needs a Trailing Slash Maybe? | Superstition |
| Copy and Paste Like a Boss! | Temporary resurgence |
| Everything You Know is Wrong! | Existential collapse |
| Trying to Fix Push...Again | Acceptance |
| Working Push in the Pipeline! | Premature celebration |
| Cannot Get the Artifacts Path Right | Relapse |
| I am Loosing it | Clinical concern |
| 10 Time is a Charm? | Magical thinking |
| Maybe This Time? | Spiritual surrender |

And eventually:

> It is Done! And I am Happy with It...Crazy

This was written by a man who had been automating builds and deployments for more than a decade.

The engineering principles weren't new.

The particular tooling, its conventions and its numerous opportunities to place an artifact in the wrong fucking directory were.

Also, seven years later, I am pleased to discover that my relationship with the spelling of *lose* had not substantially improved since Enterprise Rock Paper Scissors.

The historical record is merciless.

## And So It Begins!

On December 19, 2019, I committed:

> And So It Begins! YAML is a Blast!

There it is.

Not a reconstructed memory.

Not an anecdote I invented years afterward.

An actual dated commit.

The final pipeline was an 8,547-byte YAML configuration defining a build stage followed by a deployment stage.

It installed the appropriate SDK, compiled the applications, executed tests, published the API and consumer, created container images, pushed them to a registry, prepared artifacts, deployed ARM resources and applied Kubernetes manifests.

```mermaid
flowchart TD
    GIT[Git Commit] --> BUILD[Build Stage]
    BUILD --> SDK[Install SDK]
    SDK --> COMPILE[Compile Projects]
    COMPILE --> TEST[Run Tests]
    TEST --> PUBLISH[Publish API and Consumer]

    PUBLISH --> IMG1[Build API Image]
    PUBLISH --> IMG2[Build Consumer Image]

    IMG1 --> ACR[Container Registry]
    IMG2 --> ACR

    PUBLISH --> ART[Publish Infrastructure Artifacts]
    ACR --> DEPLOY[Deployment Stage]
    ART --> DEPLOY
    DEPLOY --> ARM[Deploy ARM Resources]
    ARM --> K8S[Apply Kubernetes Manifests]
```

All defined in source-controlled configuration.

No requirement to manually reconstruct the complete workflow through graphical pipeline editors.

There were still things to improve.

But the important part was that the approach existed.

And I could demonstrate it.

---

# Part V — The Review Nobody Conducted

I demonstrated the work to my boss, the architect and Chris.

Nobody raised any of the issues we have identified in this retrospective.

Not the repository bug.

Not the acknowledgement problem.

Not the unawaited operations.

Not the two-second eventual-consistency mechanism.

Not the incomplete logging contract.

Not the deployment risks.

And I hadn't noticed most of them either.

Which I find fucking magnificent.

The contemporary AI-assisted review found numerous issues across the seven historical snapshots. Among the concerns visible in the final implementation were:

| Area | Finding |
|---|---|
| Messaging | HTTP operations are invoked without awaiting completion |
| Reliability | Broker messages can complete before the business operation succeeds |
| HTTP | Response success is not consistently enforced |
| Routing | Identifier parameters do not consistently match API routes |
| Persistence | Storage identity can be incompletely initialized |
| Partitioning | Partition selection depends on a mutable property |
| Lifecycle | Consumer shutdown does not explicitly unregister and close everything |
| Dependency injection | Multiple service providers are constructed |
| Hosting | Shared registration can introduce a hosted consumer into the API process |
| Testing | Shared mutable fixtures create isolation concerns |
| CI | Integration tests are not explicitly separated from the hosted pipeline |
| Containers | Kubernetes manifests reference mutable image tags |
| Kubernetes | Explicit readiness and liveness probes are absent |
| Deployment | No dedicated postdeployment health-verification or rollback stage |
| Documentation | Some instructions no longer match the final script locations |

There are more.

Some are unambiguous source-level defects. Others depend on configuration or execution conditions that the retrospective did not reproduce.

And none of them invalidate my enjoyment of the work.

I never claimed that I wrote perfect software.

I still don't.

I designed the system to the best of my ability at the time, considered the wider engineering requirements, and implemented as much as I could.

Would I design parts of it differently today?

Of course.

It's been seven years.

If I couldn't identify improvements after another seven years of engineering experience, that would be considerably more concerning.

The point isn't that the probation exercise was perfect.

The point is that it demonstrated an approach that became useful beyond the exercise itself.

---

# Part VI — The A-Team

## The Load and Performance Department Had an Identity Crisis

The team I led was officially called LNP.

Load and Performance.

I thought that was a dumb name.

Not because the team didn't work on load and performance.

Because it did so much else.

We helped with application implementation, Git, Jira integration, performance testing, deployment automation, infrastructure, and whatever other technical assistance people needed.

At some point, the name occurred to me.

The A-Team.

I became Hannibal.

I gave the others the opportunity to choose their own characters.

Zsolt, my Hungarian senior developer, chose B.A. Baracus.

Our junior developer chose Murdock, the crazy pilot.

Nobody was forced into their respective roles.

The lunatics had selected their own characters.

Management expressed some objections to the name.

My response was essentially:

No.

We're the A-Team now.

Deal with it.

The funny thing is that the name fit considerably better than I had anticipated.

We went wherever we were needed.

If someone needed technical help, we were there.

We had become soldiers of fortune for software development.

Without the explosives.

Usually.

## Hannibal and Baracus Were Flatmates

There is another rather amusing detail about this arrangement.

When I arrived in Barcelona, I needed somewhere to live.

Zsolt was already there and had his own apartment.

He invited me to move in and share the rent.

So I did.

We worked together.

I managed the team he worked in.

And we lived together.

Eventually, we moved into a better apartment.

Then COVID arrived.

For the next couple of years, we largely worked from home.

The A-Team had acquired residential headquarters.

Imagine spending your working day discussing technical decisions with your senior developer, occasionally disagreeing with him, and then finishing work and discovering that the senior developer is still fucking there.

Because he lives there.

Zsolt was a good person.

He knew his technical work, and he understood the sports betting domain far better than I did. He understood how to onboard different sports and teams into the load-testing framework.

I deliberately avoided becoming the domain expert in that area.

He already had that knowledge.

I concentrated on the technical architecture and infrastructure.

We complemented each other.

He also had a remarkable capacity for complaining.

And occasionally, our opinions differed.

Sometimes I had to put my foot down.

Not because being the team lead made my technical opinions automatically superior.

Because I was responsible for the decision and its consequences.

My position was essentially:

We're doing it this way for now. If the evidence establishes that another approach is better, we'll change it.

On occasions when that happened, I changed it.

That was that.

There was no need for a ceremony in which somebody received a medal for having previously disagreed with the team lead.

Software development isn't an ego competition.

Baracus was perfectly entitled to challenge Hannibal.

Hannibal was responsible for making the decision.

And afterward, both of them still had to share a fucking kitchen.

## Murdock Inherited the Aircraft

Our junior developer eventually went on to lead the team himself.

I rather like that.

The crazy pilot became responsible for the aircraft.

There is something particularly satisfying about watching people you worked with develop their own capabilities and take on greater responsibilities.

The A-Team was never supposed to be an extension of my personal identity.

It was a group of engineers.

People with different strengths.

People who could contribute to each other's work.

And, as it happened, people who would help build something considerably larger than our own team's applications.

## Nikola

There was another developer in the division, a Serbian guy named Nikola, who had come from an electrical engineering background.

He was fucking tremendous.

I loved working with him.

Not because he agreed with everything I said.

Because he was technically capable, eager, curious, and had some genuinely good ideas.

There was no unnecessary ego attached to the exchange.

We could discuss things.

We could learn from each other.

We could work together without having to establish whose professional identity would suffer the greatest damage if an implementation changed.

Toward the end of my time there, he told me how amazing it had been to work with me and how much he had learned.

That meant something to me.

Because I enjoyed working with him just as much.

I didn't need every developer around me to be another version of myself.

I needed people who cared about the work.

Nikola was one of those people.

---

# Part VII — What Came After the Cats

## The Ultimate Pipeline

The YAML demonstration during probation was not the Ultimate Pipeline.

That distinction is important.

I had demonstrated that our applications and infrastructure could be deployed through version-controlled configuration.

The broader framework came afterward.

The A-Team built internal applications of its own, including a Jira integration API and an application supporting load and performance testing.

Those applications needed deployment infrastructure.

So I began developing reusable templates.

And we immediately used them ourselves.

We dogfooded the fucking thing.

If the templates were difficult to consume, we were the ones consuming them.

If the deployment logic failed, we had to deal with the failure.

If the abstractions didn't make sense, we experienced the consequences ourselves.

That provided the foundation for the Ultimate Pipeline.

Other developers contributed to it.

It grew.

The retained original framework history begins in June 2020 with nine files.

By December 2021, approximately eighteen months later, there were twenty-four stage-template entry points.

The final retained master snapshot, from March 2022, contains twenty-five entry points, 217 tracked files, extensive documentation, and 922 commits reachable from that branch.

According to my recollection, the transformation encompassed approximately 430 projects within our division.

But it didn't stop there.

People from other divisions began approaching me.

They had seen what we had done.

They wanted assistance implementing comparable mechanisms for their own applications and infrastructure.

And I was glad to help.

I was genuinely delighted to watch people discover that a deployment process they previously had to configure themselves could be reduced to a reusable template and a handful of parameters.

The operational complexity still existed.

But application developers no longer had to reproduce all of it individually.

Create an entry point.

Specify the application parameters.

Reference the appropriate template.

And, in the spirit of Weird Al Yankovic:

Run wild with fucking scissors.

## It Wasn't Mine Alone

I initiated the approach.

I developed a substantial portion of the framework.

I helped people consume it.

I supported other teams and divisions.

But I cannot take credit for everything the framework became.

There were other engineers involved.

The original Git history demonstrates that.

People contributed implementations, improvements and fixes.

The A-Team consumed its own work, and other teams contributed to the wider system.

It became a collaborative engineering achievement.

And that was tremendous to watch.

The thing that made me happy wasn't the prospect of receiving exclusive recognition for it.

It was seeing that the work made people's lives easier.

They could concentrate on their applications rather than repeatedly reconstructing deployment infrastructure.

And if somebody had a problem with the templates, they knew they could contact me.

You need me?

I'm fucking there.

I'll drop what I'm doing and help.

That was the job as I understood it.

---

# Part VIII — Corporate Management Reviews the Cats

## Lucifer Discovers an Unexploited Commercial Opportunity

**Lucifer:** So the probation exercise was supposed to take three weeks?

**Me:** Apparently.

**Lucifer:** Did they tell you that?

**Me:** No. They told me to take as long as I needed.

**Lucifer:** And you took seven weeks?

**Me:** Approximately.

**Lucifer:** What did you build?

**Me:** Seventeen projects, an API, message consumers, automated tests, cloud infrastructure, containers and deployment automation.

**Lucifer:** What did the application do?

**Me:** Managed cats.

*Lucifer stares at me.*

**Lucifer:** How many cats?

**Me:** Three.

*An uncomfortable silence follows.*

**Lucifer:** Excellent. We can monetize this.

| Subscription tier | Features |
|---|---|
| Feline Community | Register one cat |
| Feline Professional | Register three cats |
| Feline Enterprise | Asynchronous cat updates |
| Feline Enterprise Plus | Updates are actually awaited |
| Feline Observability | Logging that implements `IsEnabled()` |
| Feline Precision | Exactly three means exactly three |
| Feline Kubernetes Premium | Immutable image versions |
| Feline Consulting | Assistance moving Garfield into another partition |
| Feline Transformation | Seventy-one commits to establish the artifact directory |
| Executive Edition | A graphical dashboard that generates YAML |

Lucifer proposes employing twelve salespeople and appointing a Chief Feline Transformation Officer.

The original engineering team will receive a pizza party.

I ask whether the pizza delivery can be configured through YAML.

Lucifer begins to understand why my probation took seven weeks.

## Discount Store Marcus Aurelius

> You have power over your source code, not over the directory in which Azure DevOps decides to place your build artifacts.

— Discount Store Marcus Aurelius, *Meditations on Continuous Integration*, Book XIII

Marcus has examined the historical commit messages.

He acknowledges that the developer cannot control all external circumstances.

The developer can, however, control the quality of his response.

The developer can inspect the logs.

He can alter the configuration.

He can attempt another build.

He can persist.

And, on approximately the forty-seventh attempt, he can commit:

> Everything You Know is Wrong!

Marcus considers this a significant step toward philosophical enlightenment.

Although he does question whether enlightenment necessarily requires an Azure subscription.

## Alan Shore for the Defence

Ladies and gentlemen of the jury, my client stands accused of taking too long to complete his probation assignment.

The prosecution argues that other developers completed the exercise in approximately three weeks.

My client took seven.

We would like to introduce the original instructions into evidence.

My client was told to take as long as he needed.

He did precisely that.

The prosecution has subsequently submitted seven repositories, nine technical stages, seventeen project files, seventy-six test declarations and a substantial body of deployment automation.

We concede that the software contains defects.

Indeed, my client's own retrospective has established that one of his tests defined exactly three as any quantity greater than zero.

We are not proud of this mathematical position.

We also concede that Garfield may have been acknowledged by a message broker before his existence had been successfully persisted.

The defence is not claiming perfection.

The defence is establishing that the defendant took the engineering exercise seriously.

Furthermore, the resulting deployment demonstration contributed to an initiative that would subsequently occupy approximately eighteen months and affect hundreds of projects.

The prosecution apparently objects to the first seven weeks but has no corresponding objection to the subsequent eighteen months.

An interesting distinction.

As for the seventy-one commits associated with two particularly difficult days of pipeline development, we would remind the jury that my client was learning to operate a deployment system that he could not adequately reproduce locally.

He had to commit the fucking thing to find out what it was going to do.

The defence rests.

Garfield has requested a separate hearing.

---

# Part IX — What I Actually Remember Fondly

I could spend a great deal of time complaining about Derivco.

Corporate bureaucracy.

Management decisions.

Salary discussions.

The occasional person with an ego large enough to require its own dedicated Azure subscription.

At the end of my time there, as I remember it, the company was unwilling to offer the additional seven thousand euros a year that would have retained me.

Fine.

Organizations make decisions.

So do I.

But none of that is what I remember most fondly.

I remember the people.

Sixty or so engineers across eight teams, from different countries, with different backgrounds and different technical strengths.

With very few exceptions, it was an extraordinary collaborative environment.

If somebody needed help, people helped.

If somebody encountered a problem, another person was generally willing to get involved.

If somebody had a good idea, we could explore it.

We could build something together.

There were occasional egos and disagreements, as there are everywhere.

But they were the exception rather than the defining characteristic of the division.

I remember Chris as my manager.

I remember spending six months trying to decipher Gimli without subtitles.

I remember sharing an apartment with Baracus, working together through the pandemic, and occasionally arguing about the architecture before returning to the same kitchen.

I remember Murdock developing into someone capable of leading the team.

I remember working with Nikola and how much I enjoyed the exchange of ideas.

I remember people from other teams and divisions contacting me for assistance with the templates.

And I remember being happy to help.

That is the part of software development I have always enjoyed.

Not the corporate performance.

Not proving who is the cleverest person in the meeting.

Not establishing that my architectural opinion should prevail because my job title is longer than somebody else's.

Building things.

Solving problems.

Working with people who care about what they're doing.

And occasionally discovering that something we started to solve our own problem has become useful to hundreds of other people.

The Ultimate Pipeline was one of those things.

I'm proud of my contribution to it.

I'm equally pleased that I wasn't the only person contributing.

## Seven Years Later

Looking at these repositories today is a bizarre experience.

I had forgotten much of the implementation.

I had forgotten some of the architectural decisions.

I had certainly forgotten the two-day psychological experiment involving Docker build contexts.

And yet, there it all is.

Written by hand.

No AI generating the application.

No AI designing the architecture.

No AI implementing the tests.

No AI helping me determine which fucking directory Azure DevOps had placed my artifacts in.

Just a software developer, his experience, some documentation, a lot of experimentation, and an unfortunate amount of stubbornness.

I never particularly considered myself an exceptional developer.

I just built things.

A lot of the architectural decisions had become intuitive to me. I didn't sit down and formulate a strategy for applying dependency inversion to cats.

I simply separated the responsibilities because that was how I understood software should be structured.

I didn't implement tests as a way of establishing how clever I was.

I implemented them because I wanted to be able to test the software.

I didn't build a YAML pipeline as a demonstration of strategic organizational transformation.

I built it because I didn't want to click through graphical deployment configuration.

The consequences came later.

And now, seven years afterward, I can use AI to investigate the historical artifacts, discover all the things we missed, and occasionally wonder what the fuck I was thinking.

That is tremendous.

The source code is evidence of both the things I understood and the things I didn't.

I don't need to remove the mistakes to appreciate the work.

If anything, the mistakes make the history more entertaining.

## The Cats Survived

Widget ate.

Mr. Boots napped.

Garfield engineered.

The A-Team went on to build the Ultimate Pipeline.

The framework expanded beyond our team, beyond our division, and influenced work elsewhere in the company.

Gimli rode a scooter.

Baracus went home.

Murdock eventually inherited the aircraft.

Nikola continued being an excellent engineer.

And somewhere in the retained Git history is the message:

> And So It Begins! YAML is a Blast!

It did begin.

And it turned out to be one hell of an engineering experience.

All because someone gave me a probation assignment, told me to take as long as I needed, and subsequently became concerned that I was taking too fucking long.

**I love it when a plan comes together.**

Especially when the plan involves three cats, an Irish dwarf, a Hungarian flatmate, a crazy pilot, a Serbian electrical engineer, and several hundred deployment pipelines.

---

*Historical evidence: This retrospective draws on the seven original Starter repositories, their retained Git histories, requirements documentation and source code, alongside my personal recollections. The original Ultimate Pipeline framework is covered separately in Exhibit No. 004.*

*The architectural findings are from a static source review. The historical applications and pipelines have not been independently rebuilt or executed for this retrospective. Test counts represent declarations, not verified passing results.*

*Original repository links will be added after the historical configuration has been reviewed and appropriately sanitized.*

*No cats were harmed during the development of this software.*

*Their persistence guarantees, however, remain under investigation.*
