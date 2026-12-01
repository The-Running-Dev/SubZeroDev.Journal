---
title: "One Employee, Enterprise Problems"
description: "Alan Shore defends a one-person software enterprise before Lucifer, with a maintenance nightmare and an AI-powered appetite for build infrastructure."
slug: one-employee-enterprise-problems
authors:
  - subzerodev
date: 2026-12-01T00:00:00Z
tags:
  - lucifer
  - absurd
  - development
  - ai
  - work-career
---

# One Employee, Enterprise Problems

*Or how I accidentally became the sort of organization Microsoft has a dedicated sales department for.*

It began with four dollars.

A perfectly reasonable amount of money to spend on GitHub Pro. Three thousand minutes of automated builds every month. Surely that would be sufficient for one reasonably competent software engineer.

One man. A keyboard. Some repositories.

What could possibly go wrong?

<!-- truncate -->

## The People vs. One Software Engineer

In an entirely fictional courtroom somewhere between Boston and Hell, Lucifer Morningstar examines a rather peculiar case file.

The defendant: me.

The charge: excessive consumption of computational resources.

The attorney for the defence: Alan Shore.

Alan rises, adjusts his jacket, and addresses the court.

> "Your Honor, before we proceed, I would like to establish something that appears to have escaped the attention of the prosecution. My client is not a multinational corporation. He does not employ thousands of software engineers. He does not have a campus in Silicon Valley."
>
> "There is only one fucking employee."

Lucifer examines the evidence.

In November 2026 alone:

- 1,030 private repository workflow runs.
- Hundreds of additional public repository runs.
- Approximately 200 hours of CI compute, based on sampled job durations.
- Windows builds, Linux builds, Docker images, automated releases, integration tests and deployment pipelines.

Lucifer looks up.

> "And how many people work for this organization?"

"One," Alan replies.

> "How many people maintain the infrastructure?"

"One."

> "And who authorized this level of expenditure?"

"The same idiot, Your Honor."

Lucifer smiles.

This is going to be entertaining.

## The Birth of a Data Center

When I exhausted my GitHub Actions allowance, I did what any sufficiently dangerous software architect would do.

I engineered a solution.

I have another computer with 128 gigabytes of RAM. Naturally, I decided to run my own GitHub Actions runners.

Windows runners. Linux runners. Multiple instances. Docker. SDKs. Build environments. Deployment infrastructure.

Marvelous.

I had successfully circumvented the limitations of a four-dollar subscription by becoming a cloud infrastructure provider.

Alan turns to Lucifer.

> "My client possesses a remarkable ability to solve technical problems."
>
> "Unfortunately, he possesses an equally remarkable inability to recognize when solving them is an absolutely fucking terrible use of his time."

Lucifer nods.

> "We have people like that downstairs. They design the punishments."

## The Maintenance Nightmare

The delightful thing about self-hosted runners is that they are free.

The less delightful thing is that they are free in much the same way that owning a horse provides free transportation.

You still have to feed the bloody thing.

Consider the responsibilities that accompany running your own CI infrastructure:

- Maintaining Windows and Linux environments.
- Updating the runners themselves.
- Managing SDK versions and build dependencies.
- Maintaining Docker images and containers.
- Keeping runner registrations and authentication working.
- Managing disk space, caches and accumulated build artifacts.
- Investigating offline runners, failed jobs and queue contention.
- Restarting services and recovering from failed updates.
- Ensuring that changes to shared infrastructure don't break twenty other repositories.

And then, of course, there is Windows.

Windows deserves its own paragraph, its own theological investigation and possibly its own circle of Hell.

A build agent can be perfectly functional one evening and develop an existential crisis by morning.

Was it an update? A service? Permissions? A missing SDK? Docker? An environment variable? Some obscure interaction between two Microsoft products that have ostensibly been designed to work together?

Who knows?

But somebody has to investigate.

And that somebody is, quite predictably, me.

Alan approaches the bench.

> "Your Honor, imagine a surgeon being interrupted halfway through an operation because the hospital's air conditioning requires a firmware update."
>
> "Now imagine that the surgeon is also responsible for maintaining the air conditioning, administering the hospital's network, ordering medical supplies and writing the software that manages the operating theatre."
>
> "That, essentially, is my client's infrastructure strategy."

Lucifer leans forward.

> "And he does this voluntarily?"

Alan hesitates.

> "We would prefer not to discuss his judgment at this stage of the proceedings."

## The Infrastructure That Needs Infrastructure

The truly magnificent absurdity is that maintaining the runners eventually becomes a software engineering project in its own right.

You need scripts to install them.

You need configuration to manage them.

You need automation to update them.

You need monitoring to tell you when the automation has failed.

You need documentation explaining how to recover the infrastructure when the monitoring infrastructure informs you that the automation infrastructure has stopped working.

And because you are a software engineer, you naturally put all of this into a GitHub repository.

Which needs builds.

Which needs tests.

Which needs runners.

**I have effectively created infrastructure that requires the infrastructure it was created to maintain.**

Lucifer puts down his pen.

> "Father could have saved himself considerable effort designing Hell. Apparently, all we needed was continuous integration."

The beauty of this arrangement is that I can spend an afternoon improving the infrastructure that enables me to spend an afternoon improving the infrastructure.

The actual software products, meanwhile, would quite reasonably like to know when I intend to return.

## The Organizational Chart

My company has a remarkably efficient organizational structure.

| Department | Employee |
|---|---|
| Software Architecture | Me |
| Engineering | Me |
| Quality Assurance | Me |
| DevOps | Me |
| Infrastructure | Me |
| Security | Me |
| Product Management | Me |
| Financial Management | Me |
| Complaints About Management | Also Me |

Human Resources has been conspicuously absent.

The employee has repeatedly complained about working conditions, management decisions and the unreasonable number of projects assigned to him.

Management has reviewed these complaints and concluded that the employee should probably stop creating more repositories.

The employee has rejected this proposal.

Management has created another repository.

Alan examines the organizational chart.

> "Your Honor, we considered filing a hostile workplace complaint. Unfortunately, the defendant would also be the respondent, the investigating officer and the person responsible for implementing the corrective actions."
>
> "We anticipate significant difficulties with impartiality."

## The Forbidden Knowledge

Eventually, I did something radical.

I investigated what GitHub Enterprise actually costs.

Twenty-one dollars per user per month.

With a compute allowance equivalent to fifty thousand standard Linux runner minutes.

Twenty-one dollars.

There are cocktails that cost more than that.

I had been maintaining an entire ecosystem of build infrastructure to avoid an expense comparable to a moderately irresponsible lunch.

Based on my November activity, a preliminary estimate suggested that my private CI workload might consume less than a third of the Enterprise compute allowance.

This is not an audited billing figure, but it does suggest something profoundly embarrassing:

I may have engineered an elaborate solution to a problem that could have been addressed with seventeen additional dollars a month.

Alan requests a brief recess.

Not to consult with his client.

Just to process the information.

Lucifer, meanwhile, is laughing.

> "Seventeen dollars? You've constructed your own miniature computational infrastructure, dedicated a machine with 128 gigabytes of memory, and sentenced yourself to indefinite maintenance over seventeen dollars?"
>
> "Oh, darling. You're absolutely wasted on Earth."

## An Enterprise of One

The word *enterprise* is what makes this particularly delightful.

Enterprise software is marketed to organizations with thousands of employees, complex governance requirements, regulatory obligations and executives who use the phrase *digital transformation* without experiencing physical discomfort.

And then there is me.

One person contemplating enterprise infrastructure because his computers cannot build his software quickly enough.

I don't need enterprise employee provisioning.

I know who the employee is.

I don't need sophisticated organizational governance.

The organization has one member, and despite considerable evidence of disagreement between its various departments, voting remains remarkably straightforward.

I certainly don't need centralized identity management to discover who is responsible for this mess.

The suspect is in the building.

## The AI Complication

There is another rather interesting dimension to this ridiculous situation.

AI-assisted software development has substantially increased what one developer can accomplish.

But nobody appears to have informed the infrastructure.

The compiler doesn't care whether a human or an AI helped write the code.

Neither does the test runner.

Neither does Docker.

Neither does the Windows installer.

The software still needs to be built, tested, packaged, signed and deployed.

And when one developer can work across several projects simultaneously, the computational demands begin to resemble those of an actual engineering department.

Except there isn't an actual engineering department.

There's a man with a keyboard and a second computer in desperate need of a union representative.

People complain about AI-generated slop.

Apparently, mine requires enterprise infrastructure.

## The Closing Argument

Alan Shore rises for the defence.

> "Your Honor, the facts are not in dispute."
>
> "My client purchased an inexpensive subscription, exceeded its capacity, built alternative infrastructure, maintained that infrastructure and subsequently discovered that a relatively inexpensive commercial solution might eliminate most of the maintenance."
>
> "Was this efficient? I would ask the court to refrain from inflammatory language."
>
> "Was it technically impressive? Perhaps."
>
> "Was it necessary? Objection. Relevance."
>
> "But I submit that the truly extraordinary circumstance here is not my client's questionable financial judgment. It is that modern software development has reached a point where a single individual can generate enough engineering activity to require infrastructure traditionally reserved for entire organizations."
>
> "The man does not need another machine. He does not need another runner. He most certainly does not need another repository dedicated to maintaining the machines that run the repositories."
>
> "He needs somebody else to deal with the fucking infrastructure."
>
> "The defence rests."

Lucifer considers the argument.

> "Alan, you've made a compelling case. Although I must confess, as someone professionally invested in eternal suffering, I rather admire his existing arrangement."

## The Verdict

I haven't purchased Enterprise yet. I still need to confirm the licensing arrangement and the actual cost for my organization.

But the prospect of paying twenty-one dollars a month to make most of my runner infrastructure somebody else's problem is becoming increasingly attractive.

Not because I cannot maintain it.

I can.

That's precisely how I got into this fucking situation.

The problem is that every hour I spend maintaining build infrastructure is an hour I don't spend developing the products the infrastructure was supposed to help me develop.

I would very much like to fire my infrastructure department.

Unfortunately, I cannot do that without firing myself.

So perhaps I'll outsource it to GitHub instead.

Lucifer delivers the verdict.

> "The defendant is sentenced to twenty-one dollars a month and prohibited from creating another infrastructure repository."

Alan looks at me.

I look at Alan.

Alan turns back to the bench.

> "Your Honor, we may need to negotiate that last condition."

**One employee. One enterprise. One spectacularly unnecessary infrastructure department.**

And it all started with four fucking dollars.
