---
title: "I Gave a Rock an Inheritance Hierarchy"
description: "A hand-built 2019 Rock Paper Scissors Lizard Spock demo survives a 2026 architectural audit, two identical rocks, and an enterprise-grade spelling mistake."
slug: i-gave-a-rock-an-inheritance-hierarchy
authors:
  - subzerodev
date: 2026-12-13T16:30:00Z
tags:
  - throwback-thursdays
  - development
  - architecture
  - work-career
  - absurd
---

*Or how, in 2019, I engineered an extensible combat system for five hand gestures, implemented automated quality assurance, deployed it to production, and forgot how to spell lose.*

**Throwback Thursdays — Exhibit No. 002**

**Original implementation:** July 2019  
**Architectural review:** December 2026  
**Development methodology:** One human being, unsupervised.  
**AI assistance during development:** Absolutely fucking none.  
**Production status:** Still available.  
**Active player base:** Presumably me, whenever I remember it exists.

- [Source code on GitHub](https://github.com/The-Running-Dev/Demo-RockPaperScissors)
- [Play the actual game](https://the-running-dev.github.io/Demo-RockPaperScissors/)

---

Following the recent discovery of [Enterprise FizzBuzz](/enterprise-fizzbuzz/), I continued excavating the archaeological remains of my professional career.

Unfortunately, I found more evidence.

In July 2019, I built Rock Paper Scissors Lizard Spock.

I believe it was for a job application. Which company? What position? What were the original requirements?

I haven't got a fucking clue.

What I do have, however, is a complete Angular application, a Git repository, an object-oriented combat engine, automated unit tests, end-to-end browser tests, historical test reports, production publishing scripts, and a working deployment that still exists seven and a half years later.

Nobody plays it.

But should humanity ever require an extensible, dependency-injected platform for determining whether a lizard can poison a Vulcan, I have already addressed that particular market opportunity.

You're welcome.

<!-- truncate -->

## Before AI, There Was Just Me

There is something important to understand about this particular artifact.

I built this by hand.

There was no Claude. No ChatGPT. No Codex. No Opus producing architectural briefs. No independent red-team review identifying seventeen inconsistencies in the proposed implementation.

There was just me, a computer, an IDE, documentation, and whatever questionable engineering instincts I possessed in 2019.

If I wanted an interface, I wrote an interface. If I wanted tests, I wrote tests. If something didn't work, I had to figure out why.

And if something worked but contained an undiscovered defect, congratulations: that defect was now a permanent historical monument to my own fucking competence.

Today, I can hand the entire repository to an AI and ask it to conduct an architectural review.

Within minutes, it can identify things I never noticed.

Wonderful.

Apparently, I now have access to technology sufficiently advanced to criticize decisions I made seven years ago while trying to get a bloody job.

This should be entertaining.

## The Historical Record

Unlike some of my other archaeological discoveries, this project has a remarkably well-preserved Git history.

Five commits.

| Date | Commit |
|---|---|
| July 2, 2019 | Initial commit |
| July 4, 2019 | Complete working solution |
| July 4, 2019 | Testing instructions, concurrency protection and publishing scripts |
| July 4, 2019 | Implementation documentation |
| July 4, 2019 | Some files were missing |

I particularly appreciate that final commit message.

*Some files were missing.*

No incident report. No root-cause analysis. No corrective action plan. No discussion about whether the missing files represented an unacceptable deviation from the implementation contract.

Some files were missing.

I added them.

Human civilization continued.

And apparently, I spent part of American Independence Day engineering a system through which a rock could engage in combat with a fictional alien.

There are worse ways to celebrate freedom.

## The Problem

Rock Paper Scissors is a children's game.

Rock beats scissors.

Scissors beat paper.

Paper beats rock.

Somewhere along the way, humanity decided that three hand gestures were insufficient and introduced two additional combatants: Lizard and Spock.

The expanded game has five possible choices and twenty-five possible ordered combinations.

A reasonably restrained programmer might implement this using a lookup table and a small function.

A particularly mathematical programmer might represent the choices numerically and use modular arithmetic.

I looked at the problem and apparently decided that what the world needed was an abstract combatant, five concrete implementations, a combat relationship model, an outcome enumeration, a result model, and a dedicated battle service.

Because why the fuck not?

## December 2026: The Architectural Audit

Seven and a half years later, I submitted the final GitHub repository to a contemporary architectural review.

The review examined commit `ef70717a91575cec961a8c9610de58a6f29a8a75`, the final commit from July 4, 2019.

It covered the application source, domain models, service implementation, Angular configuration, automated tests, historical test reports and deployment configuration.

The findings are simultaneously reassuring and deeply entertaining.

Let's examine the evidence.

### Exhibit A: The Organizational Structure of a Rock

| Component | Responsibility |
|---|---|
| `AppComponent` | Presentation, player interaction and score management |
| `RockPaperScissorsService` | Combat resolution and opponent selection |
| `Entity` | Abstract base class for combatants |
| `Defeats` | Combat relationships and associated actions |
| `Result` | Battle outcome and descriptive message |
| `Outcome` | Enumeration of possible results |
| `Rock` | Geological combat specialist |
| `Paper` | Administrative warfare specialist |
| `Scissors` | Precision cutting specialist |
| `Lizard` | Biological warfare specialist |
| `Spock` | Vulcan strategic operations |

Yes.

I gave a rock an inheritance hierarchy.

The rock has an identity, a visual representation, a list of adversaries, and defined operational capabilities.

The rock knows exactly what its responsibilities are.

The rock has better-defined responsibilities than some people I've worked with in corporate management.

And unlike those people, the rock doesn't require a quarterly KPI meeting to establish whether it has successfully crushed something.

### Exhibit B: The Architecture

Naturally, we need an architectural diagram.

```mermaid
flowchart TD
    UI[Angular Material UI] --> APP[AppComponent]
    APP --> SVC[RockPaperScissorsService]
    SVC --> ENTITY[Abstract Entity]

    ROCK[Rock] -->|extends| ENTITY
    PAPER[Paper] -->|extends| ENTITY
    SCISSORS[Scissors] -->|extends| ENTITY
    LIZARD[Lizard] -->|extends| ENTITY
    SPOCK[Spock] -->|extends| ENTITY

    ENTITY --> DEFEATS[Defeats Model]
    SVC --> RESULT[Result Model]
    RESULT --> OUTCOME[Outcome]

    TEST[Jasmine and Karma Tests] --> SVC
    E2E[Protractor E2E Tests] --> UI
```

There it is.

A diagram explaining the organizational relationships between a rock, a piece of paper, scissors, a reptile and a Starfleet officer.

Somewhere, an enterprise architect is looking at this and wondering why there isn't an API gateway.

Give me a minute, motherfucker. I was still learning Angular.

### Exhibit C: The Abstract Combatant

At the center of this magnificent enterprise is the abstract `Entity` class.

```typescript
export abstract class Entity {
    public Defeats: Defeats[];

    public Name: string;

    public Icon: string;

    protected constructor(
        name: string,
        defeats: Defeats[],
        icon: string
    ) {
        this.Name = name;
        this.Defeats = defeats;
        this.Icon = icon;
    }
}
```

Every combatant possesses three essential properties:

- A name.
- An icon.
- A list of things it can defeat.

And this is actually a reasonably elegant solution.

Rather than putting all the game rules into a giant collection of conditional statements, I distributed the rules among the domain entities.

The combat service doesn't need to understand geology, reptilian biology, stationery or Vulcan physiology.

It simply needs to understand relationships.

This is a perfectly reasonable approach to modeling combat.

It is perhaps somewhat disproportionate when the combat consists of people making shapes with their fucking fingers.

### Exhibit D: The Rock

Here is the actual implementation of Rock.

```typescript
export class Rock extends Entity {
    constructor() {
        super(
            'Rock',
            [
                new Defeats('Crushes', 'Lizard'),
                new Defeats('Crushes', 'Scissors')
            ],
            'fa-hand-rock-o'
        );
    }
}
```

Look at that beautiful bastard.

Rock doesn't need to ask the combat engine what it can do.

Rock knows.

Rock crushes lizards.

Rock crushes scissors.

Rock has a Font Awesome icon.

Rock has everything necessary to perform its duties within the organization.

Rock is an outstanding employee.

### Exhibit E: The Remaining Combatants

For completeness, the remaining entities have equally well-defined operational capabilities.

| Entity | Defeats | Action |
|---|---|---|
| Rock | Lizard | Crushes |
| Rock | Scissors | Crushes |
| Paper | Rock | Covers |
| Paper | Spock | Disproves |
| Scissors | Paper | Cut |
| Scissors | Lizard | Decapitates |
| Lizard | Spock | Poisons |
| Lizard | Paper | Eats |
| Spock | Scissors | Smashes |
| Spock | Rock | Vaporizes |

I particularly appreciate that the action associated with each relationship is part of the domain model.

Paper doesn't merely defeat Spock.

Paper *disproves* Spock.

The administrative department has apparently achieved superiority over advanced extraterrestrial intelligence.

Given my experiences with corporate bureaucracy, this seems entirely plausible.

### Exhibit F: Combat Relationship Management

Naturally, an entity cannot simply maintain a list of enemies.

We need a dedicated model describing the relationship.

```typescript
export class Defeats {
    public Action: string;

    public Enemy: string;

    public constructor(action: string, enemy: string) {
        this.Action = action;
        this.Enemy = enemy;
    }
}
```

This allows the system to describe not only which combatant defeats another but also the nature of the defeat.

This is an important architectural distinction.

If a lizard defeats Spock, we must establish whether the lizard poisoned him, filed a complaint with HR, or simply refused to participate in the quarterly KPI process.

The system must be explicit.

There are standards.

### Exhibit G: The Battle Engine

Here is where things become genuinely interesting.

```typescript
public Battle(entity: Entity, opponent: Entity): Result {
    if (entity === opponent) {
        return new Result(Outcome.Tie, '');
    }

    const winResult = entity.Defeats.find(
        x => x.Enemy.toLowerCase() ===
             opponent.Name.toLowerCase()
    );

    if (winResult) {
        return new Result(
            Outcome.Win,
            `${entity.Name} ${winResult.Action} ${opponent.Name}`
        );
    } else {
        const lostResult = opponent.Defeats.find(
            x => x.Enemy.toLowerCase() ===
                 entity.Name.toLowerCase()
        );

        return new Result(
            Outcome.Loose,
            `${opponent.Name} ${lostResult.Action} ${entity.Name}`
        );
    }
}
```

Notice that the service doesn't contain a single explicit rule about rocks, paper, scissors, lizards or Spock.

The battle engine resolves relationships between entities.

Conceptually, this is a small directed combat graph.

Every entity has outgoing relationships that describe what it can defeat and how.

I could theoretically introduce another combatant without changing the battle-resolution algorithm. I would need to register the new combatant and define consistent relationships with the existing entities, but the service itself could remain unchanged.

That's actually rather nice.

And considering that I'm now building a considerably more sophisticated game engine involving entities, combat, consequences, state transitions and world graphs, I find this historical artifact particularly amusing.

Apparently, seven years before GodComplex, I was already doing this shit.

The warning signs were there.

Nobody intervened.

### Exhibit H: The Combat Matrix

The 2026 review independently executed the extracted battle method against all twenty-five standard gameplay combinations.

| Player ↓ / Opponent → | Rock | Paper | Scissors | Lizard | Spock |
|---|---|---|---|---|---|
| **Rock** | Tie | Loss | Win | Win | Loss |
| **Paper** | Win | Tie | Loss | Loss | Win |
| **Scissors** | Loss | Win | Tie | Win | Loss |
| **Lizard** | Loss | Win | Loss | Tie | Win |
| **Spock** | Win | Loss | Win | Loss | Tie |

**Result: 25 out of 25 combinations passed.**

Holy shit.

Unlike Enterprise FizzBuzz, this one actually fulfills its primary functional requirements.

We are witnessing measurable professional development.

It only took four years for me to progress from incorrectly classifying integers to correctly classifying hostile interactions between office supplies and fictional characters.

## The Artificial Intelligence Department

The computer opponent uses this sophisticated decision-making algorithm:

```typescript
public MakeRandomChoice(): Entity {
    const index = Math.floor(
        Math.random() * this.Choices.length
    );

    return this.Choices[index];
}
```

That's it.

It generates a random number.

No reasoning. No strategic analysis. No opponent modeling. No historical performance metrics. No understanding of its own existence.

But I didn't want the computer to simply select a weapon immediately.

Oh no.

That wouldn't provide a sufficiently engaging user experience.

So I introduced a randomized delay:

```typescript
setTimeout(() => {
    this.enemySelected = this.service.MakeRandomChoice();
    this.theResult = this.service.Battle(
        this.playerSelected,
        this.enemySelected
    );

    if (this.theResult.Outcome === Outcome.Win) {
        this.scores[0] += 1;
    } else if (this.theResult.Outcome === Outcome.Loose) {
        this.scores[1] += 1;
    }

    this.isResultShow = true;
    this.loading = false;
}, Math.floor(Math.random() * 500) + 200);
```

The computer spends between 200 and 699 milliseconds pretending to think.

There is even a loading spinner.

The spinner communicates to the user that an extraordinarily complicated computational process is taking place.

In reality, the computer could have made its decision almost instantaneously.

I had simply decided that simulated contemplation was an important part of the experience.

Apparently, in 2019, I had independently discovered an essential component of the modern AI product experience:

Make the user wait briefly so they can appreciate the tremendous intellectual effort involved in producing the answer.

And I didn't even charge a subscription fee.

What a fucking amateur.

## The Technology Stack

This magnificent strategic warfare platform was built using:

| Technology | Purpose |
|---|---|
| Angular 8.1 | Application framework |
| TypeScript 3.4 | Development language |
| Angular Material | User interface components |
| Font Awesome 4.7 | Visual representation of the combatants |
| RxJS 6.5 | Angular ecosystem dependency |
| SCSS | Styling and custom dark theme |
| Jasmine | Automated test framework |
| Karma | Browser-based unit test runner |
| Protractor | End-to-end browser automation |
| Headless Chrome | Automated browser execution |
| JUnit XML | Structured test result reporting |
| Angular CLI GitHub Pages | Production publishing |

The application also has production optimization, ahead-of-time compilation, output hashing, environment-specific configuration, browser compatibility settings and bundle budgets.

All for determining whether a rock beats a pair of scissors.

To be fair to my younger self, much of this infrastructure came from the Angular ecosystem rather than being custom complexity I introduced.

Nevertheless, the fact that I configured, tested and deployed the entire bloody thing remains entertaining.

## Quality Assurance: The Evidence Survives

This is where the project becomes considerably more interesting than FizzBuzz.

Not only did I write automated tests.

I committed the actual test execution reports.

Seven and a half years later, the evidence is still sitting in GitHub.

### Historical test results

| Test category | Successful tests |
|---|---:|
| Service initialization and random selection | 2 |
| Directed combat relationships | 20 |
| Angular component tests | 2 |
| Protractor end-to-end tests | 2 |
| **Total** | **26** |

The successful unit test report is dated July 4, 2019, and records twenty-four tests passing under headless Chrome 75 on macOS.

The end-to-end report records another two successful tests.

Here are some of the actual test names:

```typescript
it('Scissors Cut Paper', ...);

it('Rock Crushes Lizard', ...);

it('Lizard Poisons Spock', ...);

it('Paper Disproves Spock', ...);

it('Spock Vaporizes Rock', ...);
```

I had created automated verification of fictional alien mortality.

Imagine explaining this to someone unfamiliar with software development.

"What did you do today, Ben?"

"I established automated proof that Spock can be poisoned by a lizard."

"Are they paying you for this?"

"Not yet. It's for a job interview."

### The Failed Test Run

Even better, I preserved an unsuccessful test execution report from earlier that same day.

Chrome 77, WebStorm, Karma and Jasmine apparently experienced a diplomatic incident.

```text
Uncaught ReferenceError: jasmine is not defined
```

Followed by:

```text
Uncaught ReferenceError: jasmineRequire is not defined
```

Followed by a browser disconnection.

Number of tests executed: zero.

Magnificent.

Even before AI entered my development workflow, I was apparently capable of spending part of my day troubleshooting test infrastructure for a problem that could have been solved with a piece of paper and a pencil.

And I committed the failure report.

We now possess the archaeological evidence of a test runner losing its fucking mind on Independence Day in 2019.

## The End-to-End Testing Initiative

The Protractor test suite contains two browser-based tests.

```typescript
it('Should Display Welcome Message', ...);

it('Should Display the Initial Score as 0 0', ...);
```

The first confirms that the application welcomes the user.

The second confirms that nobody has suffered a defeat before combat begins.

There is also a check for severe browser console errors.

Entirely reasonable for a small demonstration application.

However, viewed through the lens of an unnecessarily comprehensive 2026 architecture review, we discover something magnificent.

Neither end-to-end test actually plays the game.

We have established that the battlefield exists.

We have established that both combatants begin with zero points.

We have established that the browser isn't screaming.

We have not instructed anybody to throw a fucking rock.

## The Findings: The 2026 AI Red Team Arrives

And now we get to the really entertaining part.

In 2019, I built this by hand, tested it, deployed it, and moved on with my life.

It was a demo.

It wasn't a commercial product. It wasn't a critical financial system. Nobody was trusting it with their pension.

It was never meant to be perfect.

But today, I have access to AI systems capable of reviewing the source and finding defects that my younger self never noticed.

Naturally, I asked one to do precisely that.

The results are glorious.

### Finding 01 — Two Rocks Cannot Recognize Each Other

**Severity:** Potentially fatal to geological identity management.

**Affected component:** Battle resolution.

The tie condition relies on reference equality.

```typescript
if (entity === opponent) {
    return new Result(Outcome.Tie, '');
}
```

During normal gameplay, this works perfectly well.

Both the player and the computer select from the same collection of instantiated combatants.

If both select Rock, both references point to the same object.

But consider this:

```typescript
service.Battle(new Rock(), new Rock());
```

Two independent instances of the Rock class.

Both rocks.

Both identical in every meaningful respect.

Neither rock recognizes the other.

The battle service checks whether the first rock can defeat the second. It cannot.

The service then assumes that the second rock must be capable of defeating the first.

It cannot.

The system attempts to access a combat relationship that doesn't exist.

And dies.

```text
TypeError: Cannot read properties of undefined
(reading 'Action')
```

The 2026 review independently reproduced this failure.

**Two rocks enter. The application dies.**

I would like to thank modern artificial intelligence for bringing this catastrophic geological oversight to my attention.

It has been sitting there for seven and a half fucking years.

### Finding 02 — The Combat Graph Has No Integrity Validation

**Severity:** Moderate, escalating rapidly if additional species are introduced.

**Affected component:** Domain model consistency.

Combat relationships are represented using strings.

```typescript
new Defeats('Crushes', 'Lizard')
```

What happens if I accidentally write this?

```typescript
new Defeats('Crushes', 'Lizrad')
```

The combat engine doesn't know.

There is no validation that every referenced opponent exists.

There is no validation that every pair of distinct combatants has exactly one winning relationship.

There is no validation preventing contradictory relationships.

The current five combatants happen to define a consistent graph, and the 2026 review verified that consistency.

But the architecture doesn't enforce it.

Apparently, the 2019 version of me trusted the developer configuring the combatants.

The 2026 version of me finds this extraordinarily irresponsible.

Who was the developer?

Me.

Well, there's your fucking problem.

### Finding 03 — You Loose!

**Severity:** Orthographic catastrophe.

**Affected component:** The entire domain contract.

Here is the original enumeration:

```typescript
export enum Outcome {
    Win,
    Loose,
    Tie
}
```

And here is the corresponding presentation label:

```typescript
export const OutcomeLabel = new Map<number, string>([
    [Outcome.Win, 'You Win!'],
    [Outcome.Loose, 'You Loose!'],
    [Outcome.Tie, "It's a Tie!"]
]);
```

Loose.

Not lose.

Loose.

The application doesn't merely contain a spelling mistake in a presentation string.

I successfully embedded the spelling mistake into the domain model, propagated it through the service, referenced it in the application component and used it throughout the automated test suite.

This is no longer a typo.

This is an architectural commitment to being fucking wrong.

Twenty-six successful automated tests.

Nobody noticed.

Including me.

Especially me.

The entire software development lifecycle operated successfully around a misspelled word.

And seven and a half years later, artificial intelligence has finally established that the author of the application cannot spell.

Thank you.

Tremendous technological advancement.

### Finding 04 — Resetting the Score Does Not Reset History

**Severity:** Low.

**Affected component:** Post-combat recovery operations.

```typescript
reset(): void {
    this.scores = [0, 0];
}
```

Resetting the score doesn't clear the selected weapons or the previous result.

You can lose a round, reset your score, and continue looking at the visual evidence of your defeat.

Technically, the button is labeled **Reset Score**.

And that's precisely what it does.

So this is not necessarily a defect.

In fact, I would argue that the 2019 implementation accidentally incorporated a Stoic philosophical principle.

You can change your current circumstances.

You cannot erase what has already happened.

The rock crushed you.

Accept it.

Move on.

### Finding 05 — The Accessibility Department Was Unavailable

**Severity:** Moderate for an actual public-facing product.

**Affected component:** Human-combatant interaction.

The weapon selection uses clickable icon elements.

```html
<i *ngFor="let weapon of weapons"
   (click)="pick(weapon)"
   [ngClass]="{'selectedWeapon':(playerSelected === weapon)}"
   class="fa {{weapon.Icon}}">
</i>
```

There are no explicit accessible names, semantic button elements or keyboard interaction handlers for these weapons.

The mouse-equipped population may participate in combat.

Everyone else must negotiate with Spock.

Would I implement this differently today?

Of course.

Semantic buttons, accessible labels, keyboard interaction, focus handling and appropriate announcements of game results.

Would any of that have been necessary to demonstrate the technical capabilities I was trying to showcase during a job application in 2019?

Possibly not.

It was a demonstration.

Not an international accessibility compliance initiative.

### Finding 06 — End-to-End Tests Do Not Test Combat

**Severity:** Moderate.

**Affected component:** Quality assurance coverage.

As established earlier, the end-to-end tests verify the welcome message and initial scores.

They do not select weapons, wait for the computer, verify battle results or test the reset behavior.

The original service tests are substantially better, covering all twenty directed non-tie relationships.

But even those tests omit ties.

Which is precisely why the catastrophic two-rock scenario remained undiscovered.

The tests verified twenty different ways that combatants could assault one another.

Nobody thought to investigate what happens when two rocks simply encounter each other.

Perhaps they were expected to remain civil.

### The Architecture Review Summary

| Category | December 2026 assessment |
|---|---|
| Separation of concerns | Genuinely good |
| Dependency injection | Appropriate |
| Object-oriented modeling | Extensible and disproportionate in equal measure |
| Battle resolution | Generic and functional |
| Standard gameplay combinations | 25 out of 25 verified |
| Domain integrity | Assumed rather than enforced |
| Unit testing | Meaningful coverage, with omissions |
| End-to-end testing | Basic smoke coverage |
| Accessibility | Incomplete |
| Spelling | Enterprise-grade commitment to an error |
| Production deployment | Implemented |
| Commercial viability | Nobody plays it |
| Architectural restraint | Still under investigation |
| Entertainment value | Exceptional |

## The Multiplayer Initiative That Never Happened

At some point, I considered extending the application to multiplayer.

Actual humans competing against one another.

Because apparently, building an artificial opponent with the strategic capabilities of a randomly rotating potato wasn't sufficient.

I could have introduced a backend, matchmaking, real-time communication, player sessions, game rooms, score persistence and potentially a leaderboard.

Fortunately, I never got around to it.

Otherwise, somewhere in GitHub, there would probably be a repository called:

`RockPaperScissors.Infrastructure.Multiplayer.Orchestration`

And another called:

`RockPaperScissors.ServiceContract`

And probably some fucking shared authentication infrastructure.

Given my current development habits, the project would have reproduced into seventeen repositories, developed its own licensing system, acquired a dashboard, and eventually required an enterprise GitHub account.

All because two people wanted to determine whether scissors cut paper.

Perhaps abandoning the multiplayer idea was the most architecturally responsible decision I made in 2019.

## Production Deployment

I didn't merely build the application and leave it sitting on my computer.

I implemented production publishing.

The repository includes:

```json
{
    "publish": "npm run build-ghpages && npm run publish-ghpages",
    "publish-ghpages": "npx angular-cli-ghpages --dir=dist/RockPaperScissors",
    "build-ghpages": "ng build --prod --base-href \"https://the-running-dev.github.io/Demo-RockPaperScissors/\""
}
```

A production Angular build.

Deployment to GitHub Pages.

The correct application base URL.

A repeatable publishing process.

And the bloody thing is still out there.

Seven and a half years later.

[You can actually play it.](https://the-running-dev.github.io/Demo-RockPaperScissors/)

No one does.

There is something rather beautiful about that.

Somewhere on the internet, my 2019 application continues to offer humanity the opportunity to participate in fictional combat.

The computer waits patiently for an opponent.

The rock remains ready.

Spock remains available for vaporization duties.

The engineering department has presumably gone home.

And I had completely forgotten why I built the fucking thing.

## Meanwhile, Enterprise FizzBuzz Has Entered the Chat

Having recently conducted an architectural audit of my 2015 FizzBuzz implementation, we can now perform a longitudinal study of my professional development.

| Architectural capability | FizzBuzz — 2015 | Rock Paper Scissors — 2019 |
|---|---|---|
| Separation of concerns | Yes | Yes |
| Dependency injection | Yes | Yes |
| Domain models | Limited | Extensive |
| Inheritance | Limited | Yes |
| Configurable behavior | Yes | Yes |
| Unit tests | 4 | 24 |
| End-to-end tests | No | 2 |
| Historical test execution reports | No | Yes |
| Production publishing | No | Yes |
| Core functional requirements | Partially satisfied | Satisfied in ordinary gameplay |
| Rocks with professional qualifications | No | Yes |
| Architectural restraint | Questionable | Still questionable |

In 2015, I built an enterprise architecture around three modulo operations and didn't quite implement FizzBuzz correctly.

In 2019, I built an extensible object-oriented combat system and successfully implemented all twenty-five standard gameplay combinations.

There is progress.

The sample size is small, but the available evidence suggests that the architect was becoming marginally less dangerous.

## Alan Shore for the Defence

Ladies and gentlemen of the jury, my client stands accused of unnecessarily anthropomorphizing geological formations, creating an inheritance hierarchy for stationery, failing to recognize duplicate rocks, and committing a spelling error against the English language.

The prosecution has presented compelling evidence.

We do not dispute the findings.

However, I would like to remind the court that the alleged offenses occurred in July 2019.

My client was not assisted by contemporary generative AI.

He did not have an automated architecture reviewer examining every line of code.

He did not have three independent reasoning models disputing the correct identity semantics of a rock.

He did not have an autonomous agent examining whether a lizard's combat capabilities violated the domain contract.

He wrote the entire bloody thing himself.

Furthermore, the application was a job demonstration.

Not a commercial undertaking.

Not a public service.

Not a system responsible for administering nuclear weapons.

A fucking game.

And yet, seven and a half years later, the source code remains available, the application remains deployed, the original test execution reports remain preserved, and all twenty-five ordinary gameplay combinations have passed an independent retrospective evaluation.

Was my client's implementation imperfect?

Certainly.

But if writing imperfect software constituted criminal negligence, the world's technology companies would require considerably larger prisons.

As for the word *Loose*, my client acknowledges the error.

He is prepared to loose the case.

I apologize.

I rest my fucking case.

## Discount Store Marcus Aurelius Considers the Rock

> The rock does not concern itself with the opinions of scissors. It crushes them, according to its nature.

— Discount Store Marcus Aurelius, *Meditations on Object-Oriented Geology*, Book VIII

The Stoics teach us that we cannot control external events, only our judgments and responses.

Rock has mastered this principle.

Rock does not complain about being covered by Paper.

Rock does not demand that Spock apologize for vaporizing it.

Rock accepts the outcome.

Rock continues to fulfill its purpose.

Unfortunately, if Rock encounters another independently instantiated Rock, both are subjected to an existential crisis that terminates the application.

Marcus Aurelius would probably advise us to examine our attachment to object identity.

Or perhaps use a stable identifier.

Either would be a significant philosophical advancement.

## Lucifer Reviews the Commercial Opportunity

Lucifer is furious.

Not because the implementation contains defects.

Because I built a functioning product, published it on the internet, maintained no monetization strategy and allowed people to use it for free.

He immediately proposes the following:

### Rock Paper Scissors Lizard Spock — Enterprise Edition

| Subscription | Available combatants |
|---|---|
| Free | Rock |
| Basic | Rock and Paper |
| Professional | Rock, Paper and Scissors |
| Enterprise | All five combatants |
| Enterprise Plus | Two rocks can recognize each other |
| Platinum Support | Correct spelling of defeat announcements |

Multiplayer will require a separate subscription.

Historical match results will be retained for thirty days unless the customer purchases the Compliance and Governance package.

Advanced AI will be available as a premium feature.

The advanced AI will use exactly the same random number generator, but the loading spinner will rotate more slowly.

The customer must appreciate the additional intelligence.

A CEO will be appointed.

The CEO will receive stock options.

The engineering department will receive a pizza party.

Rock has already requested a salary review.

Management has advised Rock that its compensation should have been negotiated when it first joined the organization.

Rock is now considering consulting.

## The 2026 Modernization Proposal

Having received the architectural findings, I could now initiate a comprehensive remediation program.

Naturally, given my current development workflow, this would require:

1. A formal modernization brief.
2. An architectural design document.
3. An independent red-team review.
4. A specification defining the identity semantics of geological entities.
5. A combat graph validation contract.
6. Deterministic random number generation and replay.
7. Save-state migration for historical Rock Paper Scissors sessions.
8. An observability framework.
9. A multiplayer architecture.
10. A threat model for hostile Vulcan activity.
11. Comprehensive accessibility acceptance criteria.
12. An investigation into the appropriate spelling of the word *lose*.

Opus would produce the initial design.

A different model would review it.

The red team would identify a fundamental ambiguity concerning whether two identical rocks constitute one entity or two.

Three rounds of revisions would follow.

A decision log would be established.

Eventually, somebody would suggest fixing the tie comparison.

That suggestion would be deferred because it did not yet have an approved implementation slice.

Meanwhile, the original game would continue to work perfectly well for the approximately zero people currently playing it.

## What I Actually Think About the Code

Putting the absurdity aside for a moment, I'm rather pleased that this thing exists.

I built it myself.

I was demonstrating what I could do with Angular, TypeScript, object-oriented design, dependency injection, automated testing and browser-based deployment.

I wasn't trying to create the world's definitive implementation of Rock Paper Scissors.

I wasn't expecting someone seven years later to feed my source code into an artificial intelligence and ask it to identify weaknesses in my combat graph.

I didn't notice the spelling mistake.

I didn't notice the duplicate-entity problem.

My unit tests didn't catch them.

Fine.

So fucking what?

I can appreciate the design without pretending it was perfect. I can acknowledge the defects without being embarrassed by them.

The object-oriented combat model is actually rather elegant. The tests cover the twenty directed winning and losing relationships. The application is still deployed. The source code is still available.

I accomplished what I wanted to accomplish at the time, whatever the hell that was.

And now, seven and a half years later, it provides entertainment.

That's a reasonably good return on a forgotten job application.

## The Archaeology of My Own Madness

I have quite a few of these old projects.

Demos. Experiments. Technical interview exercises. Things I built to learn a framework. Things I built because I wanted to understand something. Things I built because nobody had explicitly told me not to.

Some were beautifully engineered.

Some contained ridiculous mistakes.

Some were both.

What makes revisiting them with AI particularly entertaining is that I can now examine my own professional history with tools that didn't exist in my development workflow when I created these things.

I don't need to defend the developer I was in 2019.

I don't need to modernize everything he built.

I don't need to demonstrate that he was infallible.

He wasn't.

Neither am I.

But the bastard was having fun.

And I recognize him.

That's probably the most entertaining part of this entire archaeological expedition.

I look at Enterprise FizzBuzz from 2015, Rock Paper Scissors from 2019, and the increasingly elaborate software ecosystem I'm building today, and I realize that artificial intelligence didn't create this particular madness.

**It merely increased its throughput.**

Apparently, I was already perfectly capable of architecting absurd things without technological assistance.

Now I have technological assistance.

God help us all.

---

*The original repository remains unchanged. The historical test reports have been preserved. The 2026 review inspected the application source and configuration, independently evaluated the extracted combat method against all twenty-five ordinary gameplay combinations, and reproduced the duplicate-entity defect. It did not rebuild the historical Angular application or rerun its original browser tests.*

*No modernization initiative has been authorized.*

*Rock is currently unavailable for comment.*

*Spock considers the entire exercise highly illogical.*

*And somewhere on the internet, you can still loose.*
