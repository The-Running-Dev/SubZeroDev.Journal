---
title: "Fifteen Patients, Two Repositories, Six Projects, and the FBI"
description: "A hand-built 2019 NHS job exercise becomes two applications, six .NET projects, thirty-six tests, and a 2026 architectural audit of a 907-byte CSV file."
slug: fifteen-patients-two-repositories-six-projects-and-the-fbi
authors:
  - subzerodev
date: 2026-12-13T16:45:00Z
tags:
  - throwback-thursdays
  - development
  - architecture
  - work-career
  - absurd
---

*Or how the NHS wanted a patient viewer, I built an independently deployable full-stack software ecosystem, and the recruitment process ended when I invited international law enforcement to eat my shorts.*

**Throwback Thursdays — Exhibit No. 003**

**Original implementation:** June 2019  
**Last recorded maintenance:** November 2019  
**Architectural review:** December 2026  
**Development methodology:** One unsupervised human being.  
**AI assistance:** None.  
**Number of repositories:** Two.  
**Number of .NET projects:** Six.  
**Number of automated test declarations:** Thirty-six.  
**Number of patients:** Fifteen.  
**Size of the patient database:** 907 fucking bytes.  
**Employment outcome:** International diplomatic withdrawal.

### The archaeological evidence

- [Demo-PatientViewer.NET — Backend, REST API and MVC application](https://github.com/The-Running-Dev/Demo-PatientViewer.NET)
- [Demo-PatientViewer.NG — Independent Angular application](https://github.com/The-Running-Dev/Demo-PatientViewer.NG)

---

Following the recent discovery of [Enterprise FizzBuzz](/enterprise-fizzbuzz/) and the subsequent investigation into how [I gave a rock an inheritance hierarchy](/i-gave-a-rock-an-inheritance-hierarchy/), I continued excavating the archaeological remains of my professional career.

Unfortunately, there was more evidence.

This time, I found two repositories from 2019.

I couldn't immediately remember why there were two.

I remembered the job application. I remembered the NHS. I remembered the recruiter. I particularly remembered the conversation about the FBI.

But the architecture?

That required an investigation.

So, seven and a half years later, I handed both repositories to an artificial intelligence and asked it to investigate what the fuck I'd been doing.

The results were magnificent.

Apparently, somebody had asked me to display fifteen patients, and I had responded by establishing a small software engineering organization.

<!-- truncate -->

## The NHS Employment Opportunity

Back in 2019, I applied for a software development position with the NHS in the United Kingdom.

As part of the recruitment process, I built a patient-viewing application.

The application was relatively straightforward in principle. We had some patient records containing identifying information, dates of birth and postal codes. Display them in a usable interface. Allow the user to find and sort the records.

Reasonable enough.

A perfectly reasonable developer might have built a small application that reads a CSV file and displays its contents in a table.

Perhaps an afternoon's work, depending on the requirements.

I built:

- An ASP.NET Core MVC application.
- A REST API.
- An independently deployable Angular application.
- A data-access layer.
- A repository abstraction.
- A caching subsystem.
- A business service layer.
- A dedicated dependency injection project.
- A simulated backend for independent frontend development.
- Thirty-six automated test declarations.
- Two Azure DevOps build pipelines.
- Production deployment configuration.
- Documentation explaining what the fuck I'd built.

For fifteen patients.

The entire dataset was smaller than the paragraph explaining the architecture.

The people involved in the recruitment process were impressed with the work. As I remember it, they were interested in hiring me.

And then came the conversation about background checks.

Apparently, they would need to contact the FBI in the United States.

Ah.

Well.

No, thank you.

Having previously experienced a background-check-related rejection after my magnificent Enterprise FizzBuzz interview, I had little interest in repeating that particular recruitment experience internationally.

So I withdrew.

The recruiter was not particularly pleased with me.

I can understand that. From his perspective, he had a candidate who had completed the technical exercise, impressed the relevant people, and was apparently moving toward employment.

From my perspective, I had already seen this fucking movie.

I didn't particularly need to watch the British remake.

And that was the end of my prospective NHS career.

The software, however, survived.

## An Important Correction Before We Begin

During the retrospective review, the AI repeatedly suggested that I had built all this infrastructure to demonstrate my engineering capabilities.

That sounds perfectly reasonable.

It's also incorrect.

I wasn't trying to demonstrate dependency injection.

I wasn't trying to impress somebody with separation of concerns.

I wasn't thinking about how many architectural patterns I could incorporate into a technical assessment.

And I certainly wasn't thinking that an independently deployable Angular application would make a recruiter fall romantically in love with my résumé.

I was just building software.

This is how I built software.

I'd been doing continuous integration and automated deployments since approximately 2007, back in the days of CruiseControl.NET.

By 2019, why the fuck would I deploy something manually?

Why would I build an application without separating responsibilities if I understood how to separate them?

Why would I repeatedly read a file when I could abstract the data source and introduce caching?

Why would I build a frontend that couldn't be developed independently of its backend?

These weren't interview strategies.

They were engineering decisions that seemed entirely natural to me at the time.

Now, whether all those decisions were necessary for fifteen records is another matter.

And an extraordinarily entertaining one.

**I wasn't performing software architecture for an audience. This was my default operating mode.**

Which, in retrospect, might be considerably more concerning.

## December 2026: The Archaeological Investigation

The review examined the final recorded versions of both repositories.

| Repository | Reviewed commit | Date |
|---|---|---|
| PatientViewer.NET | `4c8184c37a89c3802d6d360e35d368cf0e3aebee` | November 30, 2019 |
| PatientViewer.NG | `30621830dd10b5351fe38d05983e9d93a61a3aad` | July 3, 2019 |

Together, they contain forty-two commits.

Twenty-three in the .NET repository.

Nineteen in the Angular repository.

And unlike some of my other historical artifacts, this one contains enough documentation and Git history to reconstruct how the application evolved.

### The historical timeline

| Date | Development |
|---|---|
| June 13, 2019 | Initial .NET project setup |
| June 16, 2019 | Working Angular client added to the .NET solution |
| June 16, 2019 | Data, repository, caching, dependency resolution, services, MVC, WebAPI and tests implemented |
| June 16, 2019 | Independent Angular repository created |
| June 17, 2019 | Azure Pipelines configured |
| June 18, 2019 | Angular UI removed from the .NET solution |
| June 19, 2019 | Loading-state infrastructure, reusable components and additional tests |
| June 23, 2019 | Remaining Angular client files removed from .NET; cross-platform CSV reading fixed |
| June 24, 2019 | In-memory API, linting and GitHub release automation |
| July 3, 2019 | Repository housekeeping |
| November 30, 2019 | .NET package updates, SDK configuration and CI improvements |

Apparently, I even came back several months later and updated the backend.

I have absolutely no recollection of doing that.

Which means that, at some point in November 2019, I voluntarily performed maintenance on a software system associated with a job I was never going to have.

Nobody was paying me.

Nobody had requested maintenance.

The fifteen patients were presumably doing fine.

And yet there I was, updating NuGet packages and adjusting pipeline task descriptions.

Why?

Because apparently I had some spare time and civilization hadn't yet invented sufficiently advanced artificial intelligence to encourage me to make better decisions.

## Exhibit A: Why the Fuck Are There Two Repositories?

Fortunately, my younger self left written evidence.

On June 18, 2019, I committed:

> Removed the AngularUI from the solution as it didn't belong there.

And on June 23:

> Removed ClientApp as it's hosted in a separate repository.

Well, there we are.

The mystery has been solved.

I had originally implemented the Angular application alongside the .NET solution, then decided that the frontend deserved its own repository and deployment lifecycle.

The Angular README explicitly describes its relationship with the backend.

| Repository | Responsibility |
|---|---|
| PatientViewer.NET | Data access, business logic, REST API and server-rendered MVC frontend |
| PatientViewer.NG | Independent Angular frontend consuming the REST API |

The Angular application also contains an in-memory implementation of the backend API.

So we actually have:

**One backend, two frontends, and an alternative development backend.**

For fifteen fucking patients.

I had established deployment boundaries before I established an employment relationship.

## Exhibit B: The Complete Architecture

Naturally, the investigation requires an architectural diagram.

```mermaid
flowchart TD
    USER[User] --> MVC[ASP.NET MVC Frontend]
    USER --> NG[Angular 8 Frontend]

    NG --> CONFIG[Configuration Service]
    NG --> HTTP[HTTP Service]

    HTTP --> MODE{Environment}

    MODE -->|Development| MOCK[In-Memory Patient API]
    MODE -->|Production| API[ASP.NET WebAPI]

    MVC --> SERVICE[Patient Service]
    API --> SERVICE

    SERVICE --> REPO[Patient Repository]

    REPO --> CACHE[Repository Cache]
    REPO --> READER[CSV Patient Reader]

    READER --> MAP[CSV Mapping]
    MAP --> CSV[15 Patient Records]

    DI[StructureMap Bootstrapper] -.-> SERVICE
    DI -.-> REPO
    DI -.-> READER
    DI -.-> CACHE

    NT[NUnit and Moq Tests] -.-> SERVICE
    NT -.-> REPO
    AT[Jasmine and Karma Tests] -.-> NG
```

Look at that.

I particularly appreciate how all those lovely architectural boxes eventually converge on a CSV file.

A file containing fifteen rows.

907 bytes.

I suspect some of the NuGet package metadata was larger than the entire patient database.

Nevertheless, the architecture is surprisingly coherent.

The frontend can be developed independently. The MVC and REST API share business logic. The repository abstracts the underlying data source. Caching is isolated behind an interface. The dependency injection framework is encapsulated in its own project.

I could replace the CSV file with another data source without rewriting either frontend.

That was a sensible architectural property in 2019.

It's still a sensible architectural property in 2026.

Whether it was necessary is irrelevant to my appreciation of the magnificent bastard who built it.

---

## The .NET Department

### Exhibit C: Six Visual Studio Projects

The .NET solution targets .NET Core 2.2 and consists of six separate projects.

| Project | Responsibility |
|---|---|
| `PatientViewer.Bootstrapper` | Dependency injection and container configuration |
| `PatientViewer.Data` | Models, interfaces and extension methods |
| `PatientViewer.Repository` | CSV access, data mapping and caching |
| `PatientViewer.Service` | Business logic |
| `PatientViewer.Web` | MVC application and REST API |
| `PatientViewer.Tests` | Automated tests and mocking infrastructure |

Four years earlier, I had given FizzBuzz a business layer.

Apparently, by 2019, I had discovered additional layers.

PatientViewer even has a dedicated bootstrapper project.

There is something particularly entertaining about the fact that I managed to divide this application into almost as many projects as there were patients.

Every project had, on average, two and a half patients to concern itself with.

Clearly, resource allocation was excellent.

### Exhibit D: StructureMap Has Returned

Anyone familiar with the Enterprise FizzBuzz investigation will recognize this old friend.

```csharp
Scan(scan =>
{
    scan.AssembliesFromApplicationBaseDirectory();
    scan.WithDefaultConventions();
});

For<IPatientReader>().Add<CsvPatientReader>();
```

StructureMap.

Automatic assembly scanning.

Convention-based dependency registration.

An explicit mapping for the CSV reader because its class name doesn't match the registration convention.

And, naturally, an entire project dedicated to configuring the dependency resolver.

The bootstrapper provides separate setup modes for Web, API and Tests, although Web and API share their registration configuration.

It also integrates with ASP.NET Core's service collection:

```csharp
public static IServiceProvider Web(
    IServiceCollection services)
{
    Bootstrap(SetupType.Web);

    IocWrapper.Instance.Container.Populate(services);

    return IocWrapper.Instance.Container
        .GetInstance<IServiceProvider>();
}
```

The README explains that the purpose was to avoid coupling the other projects to a specific dependency injection framework.

Fair enough.

That was the intention.

And it remains a perfectly understandable design decision.

The implementation does include a global IoC wrapper, which is not necessarily how I would approach composition today, but the effort to isolate the dependency resolver is clearly visible.

I would probably use the built-in .NET dependency injection infrastructure now.

But this was 2019.

StructureMap and I had history.

We'd survived FizzBuzz together.

### Exhibit E: The Patient

At the center of the application is this data model:

```csharp
public class Patient
{
    public int UniqueIdentifier { get; set; }

    public string Name => $"{Forename} {Surname}";

    public string Forename { get; set; }

    public string Surname { get; set; }

    [DisplayFormat(DataFormatString = "{0:yyyy/MM/dd}")]
    public DateTime DateOfBirth { get; set; }

    public string PostalCode { get; set; }
}
```

A perfectly sensible representation of the data.

The full name is derived from the underlying fields rather than stored separately.

There is a corresponding TypeScript model in the Angular application.

And because the JavaScript application expects PascalCase property names, the ASP.NET startup configuration explicitly preserves those names during JSON serialization.

A small but deliberate example of maintaining a contract across two technology stacks.

Was this formally specified in a sixty-page ServiceContract repository?

No.

It was 2019.

I hadn't yet discovered the full extent of my potential.

### Exhibit F: The Data Access Department

The patient repository exposes two operations:

```csharp
public IEnumerable<Patient> GetAll()
{
    return _cache.Get(CacheKey, _patientReader.Get);
}

public Patient GetById(int id)
{
    return _cache
        .Get(CacheKey, _patientReader.Get)
        .ToList()
        .FirstOrDefault(
            x => x.UniqueIdentifier == id
        );
}
```

The repository doesn't know that the data comes from a CSV file.

It receives an `IPatientReader` and an `IRepositoryCache` through constructor injection.

The CSV-specific implementation uses CsvHelper, locates the file relative to the executing assembly, registers a mapping between the CSV columns and the patient model, and materializes the records before closing the file.

The mapping looks like this:

```csharp
Map(m => m.UniqueIdentifier).Name("Unique Identifier");
Map(m => m.DateOfBirth).Name("Date of Birth");
Map(m => m.Forename).Name("Forename");
Map(m => m.Surname).Name("Surname");
Map(m => m.PostalCode).Name("Postal Code");
```

There is no reason for the controllers to understand CSV.

There is no reason for the Angular application to know that a CSV file exists.

And there is no reason for the business service to care how the data is loaded.

That is good separation of responsibilities.

It happens to be good separation of responsibilities applied to a dataset that could comfortably fit inside a text message.

Both things can be true.

### Exhibit G: The Enterprise Caching Initiative

Naturally, repeatedly reading 907 bytes from disk was a scalability concern.

Imagine the consequences.

Two users open the patient viewer simultaneously.

Suddenly, the system is processing 1,814 bytes.

The infrastructure might not survive.

Fortunately, I had anticipated the threat.

```csharp
_policy = new CacheItemPolicy
{
    SlidingExpiration = TimeSpan.FromMinutes(60)
};
```

The application has:

- A generic caching interface.
- A memory-cache implementation.
- Cache insertion and removal.
- Lazy population using a supplied function.
- A sixty-minute sliding expiration policy.
- Automated cache tests.

The entire cache-loading operation is abstracted behind:

```csharp
public T Get<T>(
    string key,
    Func<T> getData
) where T : class
{
    if (_cache.Contains(key))
    {
        return _cache.Get(key) as T;
    }

    var value = getData();

    Add(key, value);

    return value;
}
```

This is quite a reusable piece of infrastructure.

It is not specific to patients.

It can cache any suitable reference type.

Somewhere in 2019, there was a software engineer who apparently considered this an entirely natural thing to build while implementing a small patient viewer.

Unfortunately, that software engineer was me.

### Exhibit H: The REST API

Two endpoints.

| Endpoint | Responsibility |
|---|---|
| `GET /api/patient` | Retrieve all patients |
| `GET /api/patient/{id}` | Retrieve a specific patient |

The controller delegates to the business service.

```csharp
[HttpGet]
public async Task<IEnumerable<Patient>> GetAllAsync()
{
    return await _patientService.GetAllAsync();
}
```

The business service delegates to the repository.

```csharp
public Task<IEnumerable<Patient>> GetAllAsync()
{
    var patients = _repository.GetAll();

    return Task.FromResult(patients);
}
```

The repository delegates to the cache.

The cache invokes the reader.

The reader invokes CsvHelper.

Eventually, somebody reads the fucking file.

I would like to congratulate everyone involved in this important organizational achievement.

### Exhibit I: The Other Frontend

The .NET repository also contains a complete server-rendered MVC application.

The application includes:

- Razor views.
- Shared layouts.
- Header and sidebar partial views.
- Bootstrap styling.
- jQuery DataTables.
- Search, sorting and pagination.
- Customized placement of pagination controls.
- Client-side library management using LibMan.

The Home controller retrieves its patients through the same business service used by the API.

```csharp
public async Task<IActionResult> Index()
{
    var patients = await _patientService.GetAllAsync();

    return View(patients.ToList());
}
```

And the view renders a conventional HTML table.

The MVC application doesn't depend on Angular.

The Angular application doesn't depend on the MVC views.

They simply share the same underlying data and service implementation.

That's actually quite nice.

If I wanted to eliminate the Angular application, the MVC application could continue serving users.

If I wanted to eliminate MVC, the Angular application could continue consuming the API.

Of course, neither application had a substantial user base.

But redundancy is important.

Our fifteen patients deserved options.

---

## The Angular Department

### Exhibit J: Apparently, a Table Requires a Framework

The separate Angular 8 application contains its own collection of architectural components.

| Component | Responsibility |
|---|---|
| `DashboardComponent` | Patient display |
| `BaseComponent` | Shared lifecycle and loading-state behavior |
| `PatientService` | Patient API operations |
| `HttpService` | Reusable HTTP infrastructure |
| `ConfigService` | Configuration and endpoint resolution |
| `ApiErrorService` | Centralized API error handling |
| `StateService` | Observable application loading state |
| `PatientInMemoryService` | Simulated backend |
| `AppHeaderComponent` | Application header |
| `AppSidebarComponent` | Navigation |
| `AppTitleComponent` | Page titles |
| `AppLoadingComponent` | Loading indicator |

There are also dedicated configuration models, service stubs, HTTP parameter abstractions, patient models and environment definitions.

I didn't simply write a component that calls an API and renders the result.

I created some reusable application infrastructure around it.

Which, again, was how I built things.

Nobody had asked me to demonstrate an application framework.

Nobody had asked me to establish a standardized loading-state system.

I apparently wanted to display a table and decided that the table should inhabit a properly organized universe.

### Exhibit K: A Backend Without a Backend

This is one of my favorite parts of the design.

In development mode, the application registers an in-memory HTTP API:

```typescript
environment.production
    ? []
    : HttpClientInMemoryWebApiModule.forRoot(
        PatientInMemoryService,
        {
            passThruUnknownUrl: true,
            delay: 2000
        }
    )
```

The in-memory service provides fifteen patient fixtures.

The production configuration instead points to the separately hosted .NET API.

This means the frontend can be developed without starting the backend.

It can issue HTTP requests, receive realistic responses and exercise its loading behavior independently.

That's a genuinely useful architectural decision.

And I deliberately introduced a simulated two-second delay.

Apparently, the fifteen patients needed sufficient time to get dressed and present themselves to the frontend.

The loading spinner was presumably intended to reassure the user that an enormous amount of medical information was being processed.

In reality, the application was waiting because I'd explicitly instructed it to wait.

This is suspiciously reminiscent of my Rock Paper Scissors opponent, which spent up to 699 milliseconds pretending to think before generating a random number.

I was apparently engineering artificial suspense long before the AI industry discovered it.

### Exhibit L: The Configuration Department

The application uses a dedicated configuration service initialized through Angular's `APP_INITIALIZER`.

```typescript
{
    provide: APP_INITIALIZER,
    useFactory: ConfigServiceFactory,
    deps: [ConfigService],
    multi: true
}
```

The configuration service loads the application's JSON configuration and combines its endpoint definitions with the environment-specific API URL.

```typescript
public GetApiUrl(endPointUrl: string): string {
    return `${environment.apiUrl}/${endPointUrl}`;
}
```

The HTTP service resolves its configuration dependencies and builds its requests through the configured endpoints.

The `PatientService` then exposes the application-specific operations:

```typescript
public GetAll(): Observable<Patient[]> {
    return super.Get(`${this.ApiUrls.Patient}`);
}

public GetById(id: number): Observable<Patient> {
    return super.Get(
        `${this.ApiUrls.Patient}/${id}`
    );
}
```

A reusable HTTP abstraction.

An application-specific service.

Centralized configuration.

Environment-specific endpoints.

All perfectly ordinary engineering concepts.

All magnificently excessive when placed beside the size of the dataset.

### Exhibit M: Centralized Loading State

The application includes an RxJS-based state service.

```typescript
public Working(): void {
    this.loadingChanged.next(true);
}

public Ready(): void {
    this.loadingChanged.next(false);
}
```

The base component subscribes to the application's loading-state observable and provides reusable `Working()` and `Ready()` methods.

The dashboard then implements:

```typescript
loadData() {
    this.Working();

    this.service.GetAll().subscribe(data => {
        this.patients = data;
        this.Ready();
    });
}
```

The independent loading component observes the same state.

This allows the dashboard to communicate that it is performing work without directly managing the visual implementation of the loading indicator.

There is genuine architectural value in this separation.

The dashboard doesn't need to know what a spinner looks like.

The spinner doesn't need to know anything about patients.

The patients, hopefully, don't need to know about RxJS.

Unfortunately, as the 2026 investigation discovered, this design also provides an opportunity for the entire application to wait forever.

We'll get to that.

### Exhibit N: The Actual Patient Viewer

After all this infrastructure, the application displays three columns.

| Name | Date of birth | Postal code |
|---|---|---|

The Angular application uses PrimeNG's table component for pagination, global search and sorting.

Ten records per page.

The pager is positioned at the top.

Dates are formatted for presentation.

The interface includes the common layout components and loading indicator.

That is the ultimate result of this entire magnificent engineering exercise.

A table.

With fifteen records.

And three columns.

I love this fucking thing.

---

## Quality Assurance: More Tests Than Patients

By 2019, my approach to automated testing had developed considerably beyond the magnificent four-test Enterprise FizzBuzz suite.

The PatientViewer repositories contain the following test declarations:

| Test category | Number |
|---|---:|
| .NET controller tests | 3 |
| .NET string extension tests | 3 |
| .NET repository tests | 4 |
| .NET cache tests | 3 |
| .NET business service tests | 4 |
| Angular component tests | 9 |
| Angular service tests | 9 |
| Angular end-to-end tests | 1 |
| **Total** | **36** |

Thirty-six tests.

Fifteen patients.

Every patient could theoretically be assigned two personal automated tests, with six remaining for administrative purposes.

The .NET implementation uses NUnit and Moq, with shared initialization, mock services, mock repositories, mock readers and mock caches.

The Angular application uses Jasmine, Karma, headless Chrome, HTTP testing utilities, service stubs, component tests and Protractor.

There is even code coverage configuration.

Unlike Rock Paper Scissors, the repository review did not uncover committed historical execution reports proving that these tests all passed.

So we have evidence that thirty-six tests were written.

We do not have evidence that thirty-six tests were passing when I walked away.

An important distinction.

And, as we shall shortly discover, a particularly entertaining one.

---

## Continuous Integration: The Patients Shall Be Deployed

Here we reach the part where my professional history becomes particularly relevant.

I had been working with CI/CD since the CruiseControl.NET days in 2007.

Long before GitHub Actions.

Long before contemporary AI development agents.

Long before somebody decided that configuring YAML required an enterprise AI subscription.

By 2019, automated builds and deployments were simply part of how I worked.

So naturally, PatientViewer had two Azure Pipelines.

### The build infrastructure

| Capability | .NET | Angular |
|---|---|---|
| Trigger | Master branch | Master branch |
| Build environment | Windows | Ubuntu |
| Dependency restoration | NuGet | npm |
| Compilation | Visual Studio/MSBuild | Angular CLI |
| Test execution in final pipeline | Configured | Not configured |
| Linting | Not explicit | Configured |
| Artifact generation | Web application package | Angular production bundle |
| Artifact publishing | Present in older exported pipeline | Configured |
| GitHub release automation | Not configured | Configured |
| Azure deployment | Documented intent | Documented intent |

The Angular pipeline automatically generates dated build names, installs dependencies, runs linting, performs a production build, publishes the artifacts and creates a GitHub release.

The .NET pipeline restores packages, builds the solution, packages the web application and invokes automated tests.

There is also an older exported .NET pipeline containing artifact and symbol publishing.

The application includes configuration for serving the Angular SPA through IIS, with MIME types and route rewriting.

The READMEs identify separate Azure-hosted applications.

The deployment stages themselves are not present in the final checked-in pipeline definitions, so the complete historical release infrastructure cannot be reconstructed from these repositories alone.

Nevertheless, the intent is unmistakable.

I wanted software that could be built and delivered repeatedly.

I didn't do this because somebody interviewing me might be impressed by a pipeline.

I did it because manually deploying software is a fucking nuisance.

The fifteen patients were not going to be manually copied to a server every time I changed a line of code.

There are standards.

## The Technology Stack

For historical completeness, here is the technology ecosystem supporting those 907 bytes.

| Technology | Purpose |
|---|---|
| .NET Core 2.2 | Backend application platform |
| ASP.NET Core MVC | Server-rendered frontend |
| ASP.NET Core WebAPI | REST endpoints |
| StructureMap | Dependency injection |
| CsvHelper | CSV parsing and mapping |
| System.Runtime.Caching | In-memory caching |
| Newtonsoft.Json | JSON serialization |
| NUnit | .NET automated testing |
| Moq | Mocking infrastructure |
| Angular 8 | Independent frontend |
| TypeScript 3.4 | Frontend development |
| RxJS 6.4 | Observable state and HTTP operations |
| PrimeNG | Patient data table |
| Bootstrap | Responsive presentation |
| Font Awesome | Icons |
| jQuery DataTables | MVC table behavior |
| LibMan | Client-side library management |
| Jasmine | Angular testing |
| Karma | Browser-based test execution |
| Protractor | End-to-end testing |
| Azure DevOps | Build automation |
| Azure App Service | Intended hosting platform |
| GitHub release automation | Angular release publication |

This is not a proposed architecture.

These technologies are present in the actual repositories.

I built and configured this shit by hand.

And now, seven and a half years later, I have an artificial intelligence explaining that some of it could have been better.

Well, no shit.

---

# The December 2026 Architectural Audit

Now comes the truly magnificent part.

I never claimed this software was perfect.

I didn't build it expecting that, seven years later, somebody would perform a comprehensive review of its dependency management, error handling, cache concurrency, frontend state transitions and pipeline completeness.

But here we fucking are.

The findings are glorious.

## Finding 01 — The Error-Handling Department Has No Staff

**Affected:** Angular HTTP infrastructure.

The reusable HTTP service declares:

```typescript
protected apiErrorService: ApiErrorService;
```

And its HTTP implementation includes:

```typescript
catchError(error =>
    this.apiErrorService.HandleError(error)
)
```

Perfectly reasonable.

Except the constructor never initializes `apiErrorService`.

The service exists.

The dependency is declared.

The error handler is called.

Nobody has actually supplied the error handler.

Consequently, when an HTTP request fails, the application attempts to invoke a method on an undefined object.

I had established a centralized error-handling department capable of generating an additional error while attempting to process the original error.

**The error-handling department requires its own error-handling department.**

Tremendous.

## Finding 02 — The Error-Handling Department's Error-Handling Department Also Has Problems

Even if the previous defect were corrected, the dedicated `ApiErrorService` contains this:

```typescript
public HandleError(error: any): Observable<any> {
    this.errorObserver.next(error);

    return throwError(error);
}
```

The observer is assigned when somebody subscribes to the associated observable.

The source review did not identify an active application subscriber that initializes it.

So even after resolving the missing dependency, the error-handling implementation may still attempt to notify an observer that doesn't exist.

Excellent.

We have now reached recursive administrative incompetence.

The error-handling department has established an error-handling department, which will shortly establish another error-handling department.

Eventually, the entire organization will consist of departments investigating why the original department was unable to process an error.

The original error has since retired.

## Finding 03 — The Patients May Never Arrive

The dashboard's loading-state implementation is simple:

```typescript
this.Working();

this.service.GetAll().subscribe(data => {
    this.patients = data;
    this.Ready();
});
```

When the request succeeds, the loading state is cleared.

When the request fails, there is no corresponding error callback or `finalize()` operator to guarantee that the loading state is cleared.

The application may remain indefinitely in its loading state.

There is also a broader limitation: the shared state uses a boolean notification rather than tracking individual concurrent operations.

For the single principal request in this demonstration, that is understandable.

For a larger application, overlapping requests could create ambiguous loading behavior.

Nevertheless, somewhere in our magnificent hypothetical healthcare infrastructure, fifteen patients have been loading since 2019.

The NHS waiting list has entered the architecture.

## Finding 04 — Postal Codes Have Been Refactored, Mostly

This one is beautiful.

The model declares:

```typescript
public readonly PostalCode: string;
```

The table correctly displays:

```html
<td>{{patient.PostalCode}}</td>
```

Global search correctly references `PostalCode`.

However, the sortable column declares:

```html
<th pSortableColumn="PostCode">
    Post Code
    <p-sortIcon field="PostCode"></p-sortIcon>
</th>
```

`PostCode`.

Not `PostalCode`.

Even better, the Git history explicitly contains a commit renaming `PostCode` to `PostalCode`.

The refactoring operation is documented.

The model was updated.

The displayed property was updated.

The global search configuration was updated.

The sorting configuration apparently didn't receive the fucking memo.

And so we have an independently deployable full-stack patient management ecosystem that may be unable to correctly sort postal codes.

There are architectural diagrams, automated tests, build pipelines and dependency injection.

But Yorkshire remains unsorted.

## Finding 05 — The Asynchronous Department Is Synchronous

The business service exposes asynchronous methods:

```csharp
public Task<IEnumerable<Patient>> GetAllAsync()
{
    var patients = _repository.GetAll();

    return Task.FromResult(patients);
}
```

The repository performs synchronous work.

The file reader performs synchronous work.

`Task.FromResult()` returns an already-completed task after that work has happened.

It does not turn synchronous file access into asynchronous file access.

To be fair, an asynchronous-compatible service contract can be useful if the underlying implementation is later replaced with genuinely asynchronous operations.

And the performance implications of synchronously reading 907 bytes are not particularly alarming.

But I thoroughly enjoy the architectural appearance of asynchronous processing.

The patients have been granted the administrative status of being processed asynchronously.

Whether they actually are is apparently a separate matter.

Much like certain corporate transformation initiatives.

## Finding 06 — The Cache Has Concurrency Concerns

The cache performs the following sequence:

```csharp
if (_cache.Contains(key))
{
    return _cache.Get(key) as T;
}

var value = getData();

Add(key, value);

return value;
```

The individual memory-cache operations are thread-safe.

The complete check-and-populate sequence is not atomic.

Concurrent requests could independently invoke the data-loading function.

An expiration between checking whether the entry exists and retrieving it could also result in an unexpected null value.

This is a legitimate architectural observation.

It is also an extraordinary amount of intellectual energy to expend on a CSV file that contains fifteen records.

I had successfully introduced distributed-systems-adjacent concurrency considerations into reading what amounts to a small shopping list.

Imagine the incident report.

**Incident:** Two simultaneous requests read the patient file.

**Data processed:** 1,814 bytes.

**Business impact:** Potentially negligible.

**Architectural review:** Mandatory.

**Remediation:** Establish a cache consistency working group.

## Finding 07 — Missing Patients Are Administratively Ambiguous

The repository retrieves individual records using:

```csharp
.FirstOrDefault(x => x.UniqueIdentifier == id);
```

If the requested patient doesn't exist, the result is null.

The API controller returns the patient object directly:

```csharp
[HttpGet("{id}", Name = "Get")]
public async Task<Patient> GetByIdAsync(int id)
{
    return await _patientService.GetByIdAsync(id);
}
```

There is no explicit `NotFound()` response.

Consequently, the API doesn't deliberately establish a conventional HTTP 404 contract for nonexistent patients.

There is another interesting detail in the Angular mock backend.

Its patient records use `UniqueIdentifier` rather than the conventional `id` property expected by the in-memory API library. The single-patient retrieval behavior therefore warrants verification against the actual library.

The main patient-list feature is unaffected by this particular modeling question.

But our missing patient has potentially been lost somewhere between the repository, the HTTP response and the simulated backend.

Please contact reception.

## Finding 08 — Two Independent Deployments Need Permission to Speak

The Angular production application was configured to call the API hosted on a separate Azure hostname.

However, the ASP.NET Core startup configuration does not explicitly configure CORS.

For independently hosted browser and API applications, cross-origin access needs to be permitted appropriately.

Azure App Service could have provided that configuration externally, so the source alone does not establish that the original deployments failed to communicate.

But the repositories do not completely reproduce that part of the deployment contract.

This is an important distinction.

I had deliberately separated the frontend and backend into independently deployable applications.

I may also have made their ability to speak to one another dependent on some configuration I set in Azure seven years ago.

Which I absolutely do not remember.

Wonderful.

## Finding 09 — The Test Mocks Are Extremely Cooperative

The .NET test setup includes:

```csharp
PatientRepositoryMockObject
    .Setup(x => x.GetById(It.IsAny<int>()))
    .Returns(patients.FirstOrDefault());
```

Whatever identifier the caller requests, the mocked repository returns the first patient.

Patient 1?

Certainly.

Patient 7?

Same patient.

Patient 847 million?

Same fucking patient.

The mock is extraordinarily accommodating.

Some of the tests consequently cannot distinguish a correctly implemented identifier lookup from an implementation that always returns the first record.

Similarly, the repository tests use a mocked cache that returns test records without needing to invoke the actual CSV reader.

These tests do provide useful verification of particular application boundaries.

But they don't verify the entire journey from CSV parsing through the repository, service, HTTP serialization and browser presentation.

The architectural departments have individually submitted their reports.

The organization as a whole has not necessarily been audited.

And apparently, the first patient is responsible for representing everyone.

## Finding 10 — The End-to-End Test Is Waiting for a Different Application

This is perhaps my favorite finding.

The Angular end-to-end test includes:

```typescript
expect(page.getTitleText())
    .toEqual('Welcome to patientviewer-ng!');
```

The actual page heading reads:

```html
<h1>All Patients</h1>
```

The application's frontend has undergone an extensive architectural transformation.

It has reusable layout components, a state service, a mock backend, HTTP abstractions, environment-specific configuration and production deployment infrastructure.

The end-to-end test is still expecting the original Angular starter application.

Nobody told it.

Seven years later, the test remains loyal to a welcome message that no longer exists.

There's something almost touching about that.

## Finding 11 — Quality Assurance Was Not Invited to the Release Meeting

The Angular application has automated unit tests.

It has browser tests.

It has service mocks.

It has HTTP request interception.

It has code coverage configuration.

It has headless Chrome.

And the final Angular pipeline runs:

1. Dependency installation.
2. Linting.
3. Production compilation.
4. Artifact publishing.
5. GitHub release creation.

Something appears to be missing.

Ah.

The fucking tests.

The .NET pipeline includes a test-execution task.

The Angular pipeline does not.

Now, I might have been running the Angular tests locally, or through some other process. The surviving configuration doesn't establish that.

But the final checked-in pipeline does not execute them.

The quality assurance department had a beautiful organizational structure, an impressive collection of tooling and numerous employees.

Unfortunately, nobody invited it to the release meeting.

## Finding 12 — Cross-Platform Portability Has a Windows Address

One of the historical commits explicitly documents a correction to CSV file access on Linux and macOS.

And indeed, the reader uses platform-appropriate path composition.

```csharp
Path.Combine(
    Path.GetDirectoryName(
        Assembly.GetExecutingAssembly().Location
    ),
    Path.Combine("Data", "Patients.csv")
);
```

Excellent.

However, the repository project also contains assembly references pointing to locations under:

```text
C:\Program Files\dotnet\sdk\NuGetFallbackFolder\
```

Absolute, machine-specific Windows paths.

These references may have been redundant, but they introduce unnecessary uncertainty into cross-platform builds.

The application is committed to cross-platform compatibility.

Provided, apparently, that the other platforms can locate a particular directory on a Windows machine.

We shall call this conditional portability.

## Finding 13 — The Deployment Configuration Requires Archaeology

The Angular build configuration references:

```text
src/web.deploy.xml
```

The actual repository contains:

```text
src/webdeploy.pubxml
```

The test configuration references:

```text
src/config
```

The repository contains:

```text
src/config.json
```

These are static configuration discrepancies that deserve actual build verification.

They do not establish, by themselves, that every historical build failed.

There is also the previously mentioned gap between the README's description of automated Azure deployment and the surviving YAML pipeline stages.

I may have configured separate release pipelines in Azure.

I may have changed something locally.

I may have forgotten to update the repository.

The available evidence doesn't establish which.

Seven years ago, I presumably understood what all these pieces did.

Today, I am the archaeologist attempting to interpret the ruins of my own civilization.

## Finding 14 — It Is Not, In Fact, the NHS

The application does not implement:

- Authentication.
- Authorization.
- Patient-level access control.
- Comprehensive audit logging.
- Clinical workflows.
- A production medical-records security architecture.

Of course it fucking doesn't.

It was a patient-viewer demonstration associated with a job application.

It contained a small collection of sample records.

I wasn't proposing that the British government migrate its national healthcare infrastructure to my CSV file.

Nevertheless, for a genuine clinical system, these omissions would be fundamental.

The distinction matters.

A retrospective technical review should identify what would be necessary if the application became a real product.

It should not pretend that every possible production requirement was part of the original assignment.

Otherwise, we'd have to criticize Rock Paper Scissors for failing to implement weapons-export controls.

---

## The Architectural Review Summary

| Category | December 2026 assessment |
|---|---|
| Separation of concerns | Strong |
| Dependency inversion | Well established |
| Backend modularity | Coherent |
| Frontend modularity | Coherent |
| Independent frontend development | Particularly useful |
| Shared MVC and API business logic | Good |
| Automated testing | Substantial but incomplete |
| Error handling | Architecturally present, operationally questionable |
| Loading-state management | Useful abstraction with failure-path omissions |
| Caching | Reusable but not atomic |
| API contract | Incomplete around missing records |
| Deployment independence | Intentionally designed |
| Deployment reproducibility | Historical gaps |
| CI/CD | Substantial configuration, with omissions |
| Portability | Occasionally Windows-shaped |
| Clinical production readiness | Never intended |
| Data volume | 907 fucking bytes |
| AI assistance | None |
| Architectural restraint | Still missing |
| Entertainment value | Exceptional |

Fourteen findings.

Some are genuine defects.

Some are limitations that would matter if the application grew.

Some are architectural tradeoffs.

Some require historical build or deployment verification.

And some are simply extremely funny.

The fact that the source contains mistakes doesn't make the architecture worthless.

The fact that I like the architecture doesn't make the mistakes disappear.

I'm perfectly capable of appreciating both.

---

# Lucifer Reviews the NHS Recruitment Pipeline

Lucifer has been examining the recruitment process.

He appears confused.

**Lucifer:** So, let me understand this correctly. They wanted you to display fifteen patients?

**Me:** Approximately.

**Lucifer:** And you built two applications?

**Me:** Yes.

**Lucifer:** Six .NET projects?

**Me:** Yes.

**Lucifer:** An independent frontend development environment?

**Me:** Obviously.

**Lucifer:** Thirty-six automated tests?

**Me:** Apparently.

**Lucifer:** Two build pipelines?

**Me:** Well, I'm not deploying that shit manually.

**Lucifer:** And they liked what you built?

**Me:** Yes.

**Lucifer:** And then?

**Me:** They wanted to contact the FBI.

*Extended silence.*

**Lucifer:** Was the FBI part of the original specification?

**Me:** Not that I remember.

**Lucifer:** Did you implement an interface for them?

**Me:** No.

**Lucifer:** There's your problem.

Naturally, Lucifer proposes:

```csharp
public interface IFederalBackgroundCheckService
{
    Task<bool> IsArchitectAcceptableAsync();
}
```

We shall place the implementation in:

`PatientViewer.Recruitment.Infrastructure.Federal`

It will have its own dependency injection registry, retry policy and independently deployable configuration.

The application will support two background-check providers:

```mermaid
flowchart TD
    JOB[Employment Opportunity]
    JOB --> TECH[Technical Assessment]
    TECH --> REVIEW[Engineering Review]
    REVIEW --> FBI[Federal Background Check]
    FBI --> DECISION{Proceed?}
    DECISION -->|Yes| EMPLOYMENT[Potential Employment]
    DECISION -->|No| SHORTS[Eat My Shorts]
    SHORTS --> EXIT[Candidate Withdraws]
    EXIT --> GITHUB[Software Remains on GitHub]
```

The recruitment pipeline is now fully documented.

We should probably introduce an automated test for the withdrawal scenario.

Although, regrettably, the real-world integration test has already been executed.

## Lucifer's Commercial Proposal

Lucifer, naturally, is also upset that I built this application without establishing a commercial strategy.

Introducing:

### PatientViewer Enterprise Edition

| Subscription | Features |
|---|---|
| Community | View the first three patients |
| Professional | View ten patients and sort most columns |
| Enterprise | All fifteen patients |
| Enterprise Plus | The loading spinner eventually stops |
| Healthcare Compliance | Patients who don't exist return HTTP 404 |
| Premium Support | Centralized error handling actually handles errors |
| Federal Edition | Integrated recruitment background checks |
| Platinum Support | Sort by postal code |

An annual maintenance agreement will be available separately.

CSV files exceeding one kilobyte will require an enterprise infrastructure assessment.

The sixteenth patient will require approval from the capacity-planning committee.

A CEO will be appointed.

The CEO will receive stock options.

The engineering department will receive a pizza party.

The FBI integration will be outsourced to a consultancy billing $150 an hour.

The consultant will receive $80.

Apparently, I have experienced enough corporate nonsense to design the entire business model myself.

---

# Discount Store Marcus Aurelius Considers the Fifteen Patients

> Do not concern yourself with the sixteenth patient, for the fifteenth has not yet been rendered.

— Discount Store Marcus Aurelius, *Meditations on Enterprise Healthcare*, Book IX

The Stoics teach us that we cannot control external circumstances, only our judgments and responses.

I could control how I implemented the repository.

I could control the dependency relationships.

I could control whether the application used automated deployment.

I could not control the recruitment process.

I could, however, decline to participate in it.

And thus, the software was completed, the recruiter was annoyed, the job opportunity disappeared, and the universe continued doing whatever the fuck it had been doing before I arrived.

Discount Marcus finds this entirely acceptable.

Although he does have some concerns about the loading state.

> If the request has failed, why does the spinner continue? Is it attached to an outcome it cannot control?

An excellent philosophical question.

Unfortunately, the answer involves RxJS and my failure to implement `finalize()`.

Marcus recommends acceptance.

A software engineer recommends a code change.

Both recommendations have been deferred pending architectural review.

---

# Alan Shore for the Defence

Ladies and gentlemen of the jury, my client stands accused of establishing an enterprise software architecture around a CSV file containing fifteen patients.

The prosecution has presented evidence of:

Two repositories.

Six .NET projects.

Thirty-six automated tests.

Two build pipelines.

Dependency injection.

Caching infrastructure.

An independent development backend.

An error handler that cannot handle errors.

An end-to-end test waiting for an application that no longer exists.

And a postal-code sorting mechanism that has become estranged from its data model.

We do not dispute the evidence.

However, I would like to remind the court that the accused built this software in 2019.

By hand.

Without the assistance of contemporary generative AI.

Without an automated reviewer examining every architectural decision.

Without an independent test engineering department.

Without a team of agents conducting repeated reviews of the implementation contract.

He was one developer completing a job-related assignment.

Furthermore, the prosecution appears to suggest that my client deliberately constructed this architecture to impress a prospective employer.

This is where the prosecution fundamentally misunderstands the defendant.

My client was not trying to impress anybody.

He genuinely thought this was how one built software.

I concede that this may constitute an aggravating circumstance.

Nevertheless, the architectural structure remains understandable seven years later.

The responsibilities are identifiable.

The dependencies are recognizable.

The implementation can be examined.

The defects can be localized.

And the software provides an authentic record of what my client was capable of at the time.

Would a smaller implementation have been sufficient?

Certainly.

Would some of these design decisions be different today?

Absolutely.

But if the world intends to prosecute software engineers for building imperfect software while exercising their professional judgment, I suggest the court first establish sufficient prison capacity to accommodate the entire industry.

As for the recruitment process, my client declined to continue.

He is under no obligation to establish diplomatic relations with the FBI merely because somebody has seen his Angular application.

I rest my fucking case.

---

# The 2026 Modernization Initiative

Naturally, given my current development habits, I could now initiate a comprehensive modernization program.

We would begin with a brief.

The brief would establish the intended operating model and non-goals.

Opus would produce an architecture.

Another AI would review the architecture.

The review would discover fourteen defects.

I would adjudicate the findings individually.

Opus would revise the design.

A second review would discover that resolving the postal-code issue had introduced ambiguity into the patient identity contract.

Eventually, we would establish:

- A PatientViewer service-contract repository.
- A deterministic data-loading subsystem.
- A cache consistency specification.
- A typed patient identity model.
- A distributed tracing framework.
- A deployment architecture based on infrastructure as code.
- A formal privacy and authorization model.
- A reproducible test environment.
- A comprehensive migration strategy.
- A controlled implementation plan.

The project would be divided into thirty-seven vertical slices.

By the time we reached Slice 29, somebody would ask whether we should move the fifteen patients out of the CSV file.

That would require a decision-log entry.

The decision-log entry would require sign-off.

The sign-off would be deferred because the patient persistence strategy had been frozen pending reconciliation.

Meanwhile, the original 907-byte file would remain perfectly content with its existence.

This modernization program is entirely fictional.

I mention that because, knowing myself, I should probably establish the distinction before another fucking repository appears.

---

# The Evolution of My Madness

We now possess three pieces of historical evidence.

| Capability | FizzBuzz — 2015 | PatientViewer — June 2019 | Rock Paper Scissors — July 2019 |
|---|---|---|---|
| Dedicated repositories | One archived solution | Two | One |
| Separation of concerns | Yes | Yes | Yes |
| Dependency injection | Yes | Yes | Yes |
| Business logic abstraction | Yes | Yes | Yes |
| Repository abstraction | No | Yes | No |
| Caching infrastructure | No | Yes | No |
| REST API | No | Yes | No |
| Multiple frontends | No | Yes | No |
| Automated test declarations | 4 | 36 | 26 |
| CI/CD configuration | No | Yes | Publishing scripts |
| AI assistance | None | None | None |
| Unnecessary complexity | Present | Abundant | Geological |
| FBI involvement | No | Proposed | No |

Apparently, June and July of 2019 were particularly productive months.

In June, I was building independently deployable healthcare applications.

In July, I was establishing inheritance hierarchies for rocks and modeling the combat capabilities of fictional extraterrestrials.

And somewhere between those two activities, I presumably found time to do ordinary human things.

Although the evidence is inconclusive.

---

# What I Actually Think About This Software

Putting the absurdity aside for a moment, I am genuinely proud of this.

Not because it is flawless.

It isn't.

Not because every architectural decision was optimal.

They weren't.

Not because I couldn't design a better implementation today.

Of course I could.

I've had another seven years of professional experience, technological changes, new tools and additional opportunities to discover how little any of us actually knows.

What I appreciate is that I can open something I built in 2019 and still understand the decisions behind it.

I can see the boundaries.

I can see the separation between data access and business logic.

I can see why the frontend was independent.

I can see why the backend offered both MVC and an API.

I can see why the data reader was abstracted.

I can see why the dependency resolver was isolated.

I can see why I wanted automated builds.

And despite the flaws, the fundamental architectural reasoning still makes sense to me.

That is fucking tremendous.

There are things I would change today.

I'd change the error-handling implementation.

I'd improve the cache behavior.

I'd reconsider the inheritance-based frontend infrastructure.

I'd use stronger identifiers and a more explicit API contract.

I'd improve the tests.

I'd make the deployment configuration more reproducible.

I'd probably eliminate some abstractions and introduce others.

But that's software.

Software is not a monument to the infallibility of its creator.

Software evolves.

Requirements evolve.

Technology evolves.

Developers evolve.

Something doesn't have to be perfect to have been well engineered at the time.

And the existence of defects does not retroactively erase the good decisions that were made.

I built this with the knowledge I possessed in 2019.

I built it the best way I knew how.

I wasn't sitting there thinking about how to impress the NHS.

I wasn't auditioning for the role of Enterprise Architect by counting the number of design patterns I could introduce.

I was just doing what I do.

And apparently, what I do involves building six projects around a 907-byte CSV file.

Fair enough.

## Before AI, There Was Already Madness

The more of these historical projects I uncover, the more entertaining the relationship between my current development practices and artificial intelligence becomes.

Because it's increasingly obvious that AI did not create this particular madness.

The madness was already there.

In 2007, I was automating software builds and deployments with CruiseControl.NET.

In 2015, I was introducing dependency injection and business services to FizzBuzz.

In 2019, I was building independently deployable applications for fifteen patients and giving rocks inheritance hierarchies.

Today, I have AI helping me build game engines, licensing infrastructure, dashboards, automation systems, development tools and an increasingly elaborate ecosystem of repositories.

The underlying behavior hasn't fundamentally changed.

The throughput has.

Back then, if I wanted to create six projects, I had to create six projects.

If I wanted a pipeline, I wrote the pipeline.

If I wanted tests, I wrote the tests.

If something didn't work, I sat there and investigated it.

Today, I can express an idea, delegate portions of the implementation, review the results and spend considerably more time thinking about what else I could build.

Which is wonderful.

And potentially disastrous.

Because I have spent decades demonstrating that, when left unsupervised, I am perfectly capable of turning relatively simple ideas into elaborate software systems.

Now I have technological assistance.

The universe may wish to reconsider its investment strategy.

## The Real Value of Throwback Thursdays

I have quite a few of these projects.

Some I remember clearly.

Some I remember vaguely.

Some I find and wonder what the fuck I was thinking.

And I love going through them.

Not because I'm trying to prove something about myself.

Not because I need to establish that I've always been a competent engineer.

Not because I need to defend the architectural decisions of a younger version of myself.

I simply enjoy rediscovering what I built.

There is something satisfying about opening old source code and recognizing the person who wrote it.

Sometimes that person made excellent decisions.

Sometimes that person was a ridiculous bastard.

Sometimes he made excellent decisions while simultaneously being a ridiculous bastard.

And now I can conduct an architectural review, discover the things I missed, laugh at my mistakes, appreciate the things I got right, and move on.

I don't need to repair every historical project.

I don't need to erase every defect.

I don't need to make my younger self appear more competent than he was.

The work is there.

The repositories are there.

The decisions are there.

The mistakes are there.

And the madness is gloriously, indisputably there.

**I wasn't trying to impress anybody. I was just building shit.**

Apparently, I've been doing that for quite some time.

And despite the occasional architectural atrocity, I'm rather pleased with the bastard who did it.

---

*The original repositories remain unchanged. The 2026 review examined the source, Git histories, models, configurations, test declarations and pipeline definitions. Neither historical application was rebuilt, its automated tests were not rerun, and its original Azure deployments were not independently verified.*

*The fifteen patients remain historically significant.*

*The sixteenth patient is awaiting architectural approval.*

*The error-handling department is investigating itself.*

*The postal-code department has declined to comment.*

*No modernization initiative has been authorized.*

*The recruiter has presumably moved on.*

*The FBI has not been added to the dependency injection container.*
