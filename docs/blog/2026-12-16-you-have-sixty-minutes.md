---
title: "You Have Sixty Minutes"
description: "A timed 2019 Derivco interview exercise becomes a recursive menu, three .NET projects, and a retrospective on artificial coding deadlines."
slug: you-have-sixty-minutes
authors:
  - subzerodev
date: 2026-12-16T19:42:36Z
tags:
  - throwback-thursdays
  - development
  - architecture
  - work-career
  - absurd
---

*Or how I nearly abandoned the Derivco interview over a fucking stopwatch, implemented a recursive menu anyway, and discovered that the people assessing me merely wanted to know whether I could write code.*

<!-- truncate -->

**Throwback Thursdays — Exhibit No. 006**

- **Year:** 2019
- **Date:** July 3
- **Employer:** Derivco (prospective)
- **Assignment:** Create a hierarchical menu
- **Time allowed:** Sixty minutes
- **Menu entries:** Seventeen
- **Projects:** Three
- **Artificial intelligence:** None
- **Recruiter involvement:** Considerable
- **Space station occupants whose lives depended on completing the exercise within the hour:** None, to my knowledge

---

## Before the Cats, There Was a Menu

A few months before I walked into Derivco and eventually put three cats into Kubernetes, I almost walked away from the entire interview process.

Not because I didn't want the job.

Not because I couldn't implement the technical exercise.

Because somebody wanted me to do it in sixty fucking minutes.

I have never particularly enjoyed coding exercises as part of an interview. A timed coding exercise takes an already questionable experience and adds a clock, just in case the engineer hasn't yet been sufficiently inconvenienced.

The recruiter had to work rather hard to convince me to proceed.

I don't remember the precise conversation, and I'm not going to reconstruct dialogue that I don't remember. But I do remember my objection. I genuinely wasn't sure I could complete the exercise *properly* in an hour.

There's a difference between not knowing how to implement something and not knowing whether you have enough time to implement it to an acceptable standard.

I knew how I would approach the problem. I also knew how I normally developed software. I wanted to implement the thing, structure it appropriately, test it, and deal with whatever issues I discovered while testing it.

Sixty minutes was somebody else's decision about how much time that process should require.

It was not my assessment of the problem.

The recruiter eventually succeeded.

And fortunately for the archaeological department of SubZeroDev, I put the fucking thing on GitHub.

## Exhibit A — The Assignment

The original repository is still there.

[Demo-MenuCreator — July 3, 2019](https://github.com/The-Running-Dev/Demo-MenuCreator)

The README, written when I completed the exercise, contains the following sentence:

> This application represents a coding exercise I was given and expected to complete in 60 minutes.

There you have it. Seven years later, I don't have to rely entirely on my memory.

The requirements themselves were reasonable enough. Create a console application capable of constructing a hierarchical data structure representing a menu. The menu needed to support an arbitrary number of levels. Populate the structure with the supplied example and display it in a way that represented the hierarchy.

The menu looked like this:

```text
Administration
    User Admin
        Create User
        Edit User
    Product Admin
        All Products
            My Products
        Create Product
    Order Admin
        Order Reports
            Audit Reports
                Updated Orders
                Created Orders
        Create Order
Reports
    Win Tech Report
    Microsoft Report
```

Seventeen entries. Five levels at its deepest point.

The menu items didn't need to do anything. I wasn't expected to create users, manage products, generate Microsoft reports or implement an entire administration system.

I just needed to represent the menu and display it.

What I found out later was that they were interested in establishing basic coding competency. They wanted to know whether I could write code.

Had I understood the precise extent of that expectation at the beginning, I might have found the exercise marginally less aggravating.

Then again, there was still the fucking clock.

## The Recursion Incident

A menu containing other menus is a rather nice practical example of recursion.

Each menu item can contain zero or more other menu items. Each of those items can contain additional menu items. You don't need to know in advance how many levels there will be, and you don't need a different representation for each level.

The same basic relationship repeats throughout the structure.

So I used recursion.

What entertained me afterward was that they were surprised by this. Other candidates, as I learned, had implemented the exercise without using recursion.

They had not set out to test recursion specifically. It wasn't some cunning computer science examination disguised as an administration menu. They had simply chosen an exercise where recursion happened to be a particularly useful approach.

Recursion is one of those things people can understand quite well in principle and still get into trouble implementing. But in this particular case, the problem practically introduced itself as a tree.

I didn't set out to demonstrate my knowledge of recursion.

I needed to represent a menu.

And the menu kept containing more fucking menus.

## Three Projects, Naturally

The solution, preserved exactly as I left it in 2019, contains the following projects:

| Project | Responsibility |
|---|---|
| `MenuCreator` | Console application and example menu construction |
| `MenuCreator.Library` | Reusable menu model, tree operations and rendering |
| `MenuCreator.Tests` | NUnit infrastructure and experimental test-data loading |

The target framework was .NET Core 2.2. The library used no third-party application dependencies. NUnit, its test adapter and the Microsoft test SDK lived in the test project.

The library contained two classes, a base `Menu` with a name and a derived `MenuItem` containing a list of other menu items.

```mermaid
flowchart TD
    APP["MenuCreator console application"] --> ITEM["MenuItem"]
    ITEM --> BASE["Menu: Name"]
    ITEM --> CHILD["Child menu items"]
    CHILD --> ITEM
    ITEM --> RENDER["Recursive text generation"]
    RENDER --> OUTPUT["Console"]
    TESTS["NUnit test project"] -.-> ITEM
```

I constructed the user administration menu, product administration menu, order administration menu and reports menu independently. I then attached them to the application menu.

For example, the original code included this:

```csharp
var orderMenu = new MenuItem("Order Admin");
orderMenu.Add("Order Reports");
orderMenu.Add("Create Order");
orderMenu.AddTo("Order Reports", "Audit Reports");
orderMenu.AddTo("Audit Reports", "Updated Orders");
orderMenu.AddTo("Audit Reports", "Created Orders");
```

Later, the completed subtree could be attached to a different menu.

```csharp
mainMenu.AddTo("Administration", orderMenu);
```

The exercise didn't require the application to be a reusable library. It required me to create the classes I thought were necessary.

I thought the code responsible for creating, manipulating and rendering a menu belonged somewhere other than the console program that demonstrated it.

That wasn't a particularly elaborate architectural decision. It was simply the way I approached the problem.

Apparently, even the threat of an impending deadline could not persuade me to put everything in `Program.cs`.

## The Archaeological Department Reviews the Evidence

In December 2026, I retrieved the original repository and subjected it to the same sort of AI-assisted source review that has been making my recent archaeological expeditions so entertaining.

The original classes are small. `Menu.cs` contains twelve lines. `MenuItem.cs` contains 107. The console program contains forty-one.

And the historical record contains this rather magnificent piece of recursion:

```csharp
public MenuItem Child(string name)
{
    if (string.Compare(Name, name,
        StringComparison.InvariantCultureIgnoreCase) == 0)
    {
        return this;
    }

    foreach (var item in SubItems)
    {
        return item.Child(name);
    }

    return null;
}
```

Look at the loop.

It returns the result of searching the first child. If that first subtree doesn't contain the name I'm looking for, the search terminates instead of investigating the next sibling.

I had implemented a recursive search that was considerably more enthusiastic about depth than breadth.

The example menu is built in a way that happens to accommodate it: the target nodes used by those `AddTo` calls are along the first-child search paths. Try looking up the reports branch from the root after constructing the complete menu, however, and the defect becomes apparent from the code.

And there is the accompanying method:

```csharp
public void AddTo(string name, MenuItem item)
{
    Child(name)?.Add(item);
}
```

If the poor bastard can't find its intended parent, nothing happens.

The menu item simply isn't added. There is no indication to the caller that anything has gone amiss.

The retrospective also found that the rendering method unnecessarily increments and decrements the current item's level while rendering its children, which already possess their own levels. This is redundant. The publicly mutable child collection also allows callers to circumvent the level-adjustment logic and construct structures the implementation was never designed to handle.

And, in a rather less catastrophic discrepancy, the requirements ask for **Win Tech Report** while my demonstration constructs **Win Tech Reports**.

Somewhere, an extra report has been created.

These are observations about the original source, not a reconstruction of what occurred during the interview. I haven't rebuilt and run the historical application for this retrospective.

The especially entertaining part is that the very approach they were surprised to see contained a defect that a meaningful test of descendant lookup would have exposed.

Which brings us to the test project.

## The Test That Was Still Being Born

There is exactly one NUnit test declaration in the final repository.

Its name?

```csharp
Should_Test()
```

An ambitious statement of intent.

The test project contains a small, embedded text file representing a menu. The method loads that file from the assembly, reads its contents, splits it into lines and starts inspecting the indentation.

It prints information to the console.

It contains no assertions, and it doesn't exercise the menu library.

In the contemporary README, under the description of the test project, I wrote:

> Work in progress...

Well, yes.

I would rather have completed the tests. I would rather have exercised the recursive lookup against siblings as well as descendants, established that attaching a subtree maintained its levels, and verified the generated hierarchy.

That is exactly what I meant when I told the recruiter I didn't think an hour was enough to do the exercise properly.

I wasn't trying to establish that no software should ever be delivered with an outstanding issue. I was trying to establish whether I would have enough time to develop software in the manner I normally considered appropriate.

The irony is that the incomplete test project is itself evidence of what I was trying to do.

I had already created the infrastructure necessary to write tests.

I hadn't finished writing the fucking tests.

## Git Has No Mercy

The retained repository contains eleven files and five commits.

| UTC time, July 3, 2019 | Commit message |
|---|---|
| 18:14:39 | First Commit |
| 18:16:48 | Working application |
| 18:17:39 | README needed to be saved |
| 18:19:01 | Fixing README |
| 18:23:49 | Fixing typos and left over not needed code. |

Nine minutes and ten seconds separate the first and last recorded commits.

That doesn't mean I wrote the application in nine minutes. The second commit introduces the solution, application, library and test project together. Git doesn't tell me how much work I completed locally before that commit.

But it does preserve another rather wonderful piece of evidence.

The initial README contained descriptions of the **PatientViewer.Data** and **PatientViewer.Tests** projects.

PatientViewer.

The NHS coding exercise from [Exhibit No. 003](https://blog.subzerodev.com/fifteen-patients-two-repositories-six-projects-and-the-fbi/).

I'd evidently reused documentation from an earlier exercise and cleaned it up in a subsequent commit. A suitable piece of evidence for the prosecution, given that we'd already spent considerable time examining the fifteen patients and their six projects.

The archaeological expedition has now discovered the remains of one excavation inside another.

I had apparently begun developing continuity between the exhibits before I knew there were going to be any fucking exhibits.

## The Stopwatch Was Never the Point

My objection wasn't that engineers should be immune to deadlines.

I've spent decades delivering software. Projects have schedules, commercial constraints, operational demands and circumstances in which things need to happen quickly.

What I object to is the idea that an arbitrary hour imposed during an interview constitutes a particularly useful approximation of how I work as an engineer.

A real engineering problem might require me to stop and look something up. It might require a discussion with another engineer. I might change the structure of the application because a test reveals that my original solution is inadequate. The requirements themselves might turn out to need clarification.

That's part of writing software.

When you give me an hour to demonstrate my ability, though, I start considering which of those activities I can afford to abandon.

And I fucking hate that.

If the International Space Station is experiencing a failure of its life-support system and there is exactly an hour before everybody suffocates, fine. We have an externally imposed constraint, a rather compelling reason for it, and some fairly obvious priorities.

But we're creating a menu.

Nobody's oxygen supply depends on whether I implement `AddTo()` before 19:00.

Nor do I need to demonstrate my ability to survive sixty minutes of artificial procurement pressure by delivering something that I know I haven't had sufficient opportunity to test.

As I discovered afterward, they only wanted to establish basic competency.

I think I gave them rather more than that.

---

## Lucifer Discovers a New Recruitment Product

*An entirely fictional consultation.*

**Lucifer:** So the company wants to establish whether you can write software?

**Me:** Apparently, yes.

**Lucifer:** And they need an hour?

**Me:** I'm the one with the hour.

**Lucifer:** Excellent. We can make that a product.

| Assessment tier | Time allowed | Assessment criteria |
|---|---:|---|
| Community | 60 minutes | Write working code |
| Professional | 30 minutes | Write working code faster |
| Enterprise | 15 minutes | Write working code and explain the architectural decisions |
| Executive | 5 minutes | Present the architectural decisions in PowerPoint |
| Mission Critical | 60 seconds | Prevent a fictional space station from depressurizing |
| Premium | Unlimited | Complete the exercise; management reserves the right to complain about how long it took |

**Me:** That last one sounds remarkably familiar.

**Lucifer:** We introduced it in November.

**Me:** And what happened to the engineer who wrote three projects?

**Lucifer:** He was subsequently given cats.

Lucifer is investigating whether recursively nested subscription tiers can generate additional revenue.

## Discount Store Marcus Aurelius

> You have control over the structure of your code. You do not have control over the number of minutes a recruiter has been authorized to provide.

— Discount Store Marcus Aurelius, *Meditations on Technical Assessments*, Book VI

Marcus considers the situation.

The engineer has been presented with an arbitrary deadline. He can reject the exercise entirely, or he can complete as much of it as he considers possible within the time allotted.

He cannot compel the people conducting the interview to appreciate the philosophical difference between a deadline and a stopwatch.

Marcus suggests accepting that distinction.

He also notes that the unfinished test project remains available for further contemplation.

No amount of Stoicism, unfortunately, has yet caused `Should_Test()` to acquire an assertion.

## Alan Shore for the Defence

Ladies and gentlemen of the jury, my client was asked to construct a menu.

He did not ask for three days, a conference room, an architecture board or an Azure subscription. He merely objected to the presumption that sixty minutes was the appropriate amount of time in which to demonstrate his professional ability.

The prosecution will argue that the assignment was intended only to establish basic coding competency.

We would like to submit into evidence a three-project .NET solution containing a recursive data structure, subtree composition, hierarchical rendering and the beginnings of an automated test suite.

We further submit that the prosecution was surprised by the use of recursion in an exercise involving an arbitrarily deep hierarchy.

An interesting development.

For the avoidance of doubt, the menu was not installed on the International Space Station. No astronaut was required to select **Create User** in order to restore the oxygen supply.

My client was subsequently hired.

We submit that the recruiter deserves a considerable amount of credit for persuading him not to abandon the proceedings.

The defence rests.

---

## The Company That Almost Wasn't

I remember my time at Derivco remarkably fondly, principally because of the people I worked with.

I remember the A-Team. I remember Nikola. I remember sharing an apartment with Zsolt and working together through the pandemic. I remember the collaborative engineering environment and the support we provided to teams inside and eventually outside our own division.

And I remember the Ultimate Pipeline.

That was a substantial part of my professional life. None of it was something I could have anticipated while sitting there contemplating whether I even wanted to proceed with a fucking coding exercise.

All of those experiences very nearly didn't happen.

Not because there was anything particularly complicated about the menu.

Not because the interviewers and I had a fundamentally incompatible understanding of software development.

Because I disliked the arbitrary constraint they imposed on the process, and I was sufficiently stubborn about it that the recruiter had to persuade me to continue.

I'm rather glad that the recruiter did.

In November of that same year, they would give me a considerably more extensive technical onboarding exercise and tell me to take as long as I needed.

I took approximately seven weeks.

And they subsequently expressed concern that I was taking too long.

[That is a different exhibit.](https://blog.subzerodev.com/three-cats-nine-stages-and-a-probation-period/)

I find it fucking magnificent that the two stories belong to the same company and the same period of my life.

First, the stopwatch.

Then the cats.

Then several hundred deployment pipelines.

The menu itself?

Seventeen entries. Three projects. One unfinished test.

And a recruiter who, fortunately, refused to give up quite as quickly as I did.

---

*Historical evidence: the [original MenuCreator repository](https://github.com/The-Running-Dev/Demo-MenuCreator), its [README](https://github.com/The-Running-Dev/Demo-MenuCreator/blob/master/README.md), [menu implementation](https://github.com/The-Running-Dev/Demo-MenuCreator/blob/master/MenuCreator.Library/MenuItem.cs), [demonstration program](https://github.com/The-Running-Dev/Demo-MenuCreator/blob/master/MenuCreator/Program.cs), [test project](https://github.com/The-Running-Dev/Demo-MenuCreator/blob/master/MenuCreator.Tests/MenuItemTests.cs) and retained Git history. The implementation and review findings are drawn from a static review of the final 2019 snapshot, not an independently rebuilt or executed application. The interview and recruiter anecdotes are my personal recollections. The satirical consultations are fictional.*

*No astronauts were harmed during the development of this software.*

*The whereabouts of menu items attached to the wrong branch remain under investigation.*
