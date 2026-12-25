---
title: "The Framework Was Great. Until It Wasn't."
description: "Why more than twenty years of building software led me to choose composition over opinionated frameworks."
slug: the-framework-was-great-until-it-wasnt
authors:
  - subzerodev
date: 2026-12-24T17:37:53Z
tags:
  - development
  - architecture
  - philosophy
  - thinking-learning
---

*Why more than twenty years of building software led me to choose composition over opinionated frameworks.*

I've built a ridiculous number of websites and applications over the years.

<!-- truncate -->

I've worked with frameworks, content management systems, website builders, visual editors, templates, component libraries, and various combinations of all of them.

And there's a particular experience I've had so many times that it has become almost comical.

Everything works beautifully.

Until it doesn't.

Not because the framework is broken. Not because it was poorly designed. But because I've reached a point where what I need to build doesn't quite fit the way the framework expects me to build it.

And that's when the fucking workarounds begin.

## The honeymoon period

Opinionated frameworks can be wonderful.

You start a new project, and the routing is already there. Authentication is available. The application structure makes sense. There are templates, styling conventions, administration interfaces, and sometimes an entire deployment mechanism.

You can accomplish in an afternoon what might otherwise take several days.

For someone getting started, this is fantastic. For certain classes of applications, it remains fantastic throughout the entire lifetime of the product.

I'm not disputing any of that.

My problem has never been getting started.

My problem has been what happens six months or two years later, when the application becomes something its original foundation didn't anticipate.

## Death by a thousand workarounds

It usually begins innocently enough.

A customer needs something slightly different. A component needs to behave differently. A business requirement doesn't fit the existing data model. Some part of the application needs a different authentication flow or a different presentation.

You look for a configuration option. There isn't one.

You look for an extension point. It gets you halfway there.

You override something. Introduce a wrapper. Intercept an event. Replace part of the rendering pipeline. Find a way to make the framework do something it wasn't intended to do.

Then another requirement appears.

Eventually, you find yourself maintaining not only the application but also an increasingly complicated collection of accommodations for the foundation that was originally supposed to make developing the application easier.

I've done this enough times to know that I didn't want to build yet another system that creates the same problem.

## The idea wasn't born with AI

I've been thinking about an alternative approach for somewhere between ten and fifteen years.

Long before large language models became part of my development workflow, I wanted to build something that would let me reuse the capabilities I'd already developed without inheriting every decision made when I originally developed them.

Why should implementing authentication for one product mean implementing it again for another?

Why should a useful administration component be confined to the application in which it was first created?

Why should adopting a capability require adopting an entire framework?

And why should I have to rebuild something simply because two applications need to present the same functionality differently?

I didn't want a better template.

I wanted reusable pieces that could be assembled in different ways.

## Composition instead of prescription

This is one of the fundamental ideas behind the SubZeroDev ecosystem.

Rather than developing a single, all-encompassing framework that dictates how every product must be constructed, I'm developing an ecosystem of independently reusable capabilities.

Among them are:

- Identity and authorization.
- Application hosting and configuration.
- Plugins and service contracts.
- Storage and persistence.
- Licensing and distribution.
- User interface components.
- Deployment and infrastructure automation.
- Specialized engines and application modules.

The idea is to compose the capabilities a particular product needs, rather than force the product into an architecture that assumes what those needs will be.

A game, a file management application, a business website, and a mobile application have very different requirements.

They can nevertheless benefit from some of the same underlying infrastructure.

There is no compelling reason why their user interfaces, business logic, or application structures should all look alike simply because they share certain services.

## Reuse without lock-in

The distinction becomes particularly important when somebody wants to do something differently.

I don't want the response to be:

"That's not how our framework works."

I want the response to be:

"Those are the capabilities available. Which ones do you need, and how would you like to put them together?"

Use the existing presentation components or build your own.

Adopt an existing module or implement an alternative.

Extend a plugin. Replace an integration. Compose a different application.

Whether I'm building it, another developer is building it, or a customer is configuring something for themselves doesn't change the underlying principle.

The flexibility belongs to the architecture, not to a particular class of user.

## Every new capability becomes a potential building block

This is where composition becomes particularly interesting to me.

Suppose I develop a useful new capability for one application.

In a traditional product-specific implementation, that capability belongs to that application. Reusing it elsewhere may require extracting it later, adapting its dependencies, and undoing assumptions that were perfectly reasonable when it was first built.

In a compositional architecture, I can design that capability as an independent module when doing so makes sense.

It then becomes available to other applications through an established contract.

I don't have to incorporate it into every existing product. Nor do those products suddenly have to change how they work.

But the capability is there when somebody needs it.

Over time, the ecosystem becomes increasingly useful, not because one monolithic framework keeps acquiring more features, but because the collection of things that can be assembled together grows.

The next application benefits from the work done on the previous ones.

That's the kind of infrastructure I've wished existed throughout much of my career.

## Flexibility does not mean an absence of rules

There is, of course, a price to pay.

Modularity doesn't happen simply because you put things into separate repositories or call them plugins.

Components need coherent responsibilities. Dependencies need direction. Interfaces need contracts. Compatibility needs to be considered. Testing, versioning, and integration need to be taken seriously.

Otherwise, you haven't eliminated complexity. You've merely distributed it.

And composition can be overdone just as easily as any other architectural approach. Not every function needs to become a reusable package, and not every implementation decision needs an abstraction.

Sometimes a simple, opinionated solution is exactly what's required.

What I want to avoid is making that solution compulsory for everything else.

I have plenty of opinions about how software should be engineered. That doesn't mean every application consuming the infrastructure needs to inherit all of them.

Standardize the contracts where necessary. Provide sensible defaults where useful. Preserve the ability to do something different when the need arises.

## The same destination, different roads

A recent conversation with someone developing an online business platform brought all of this back into focus.

He's building reusable infrastructure for businesses, along with a framework that simplifies the creation of websites connected to that infrastructure.

There is considerable overlap with what I've been building, but we're approaching the problem differently.

An opinionated website framework makes sense when the goal is to quickly deliver a consistent class of websites.

My ambitions extend beyond delivering any particular class of application.

I want to be able to assemble a solution around its requirements rather than adapt its requirements to an existing solution.

Both approaches have legitimate applications. What interests me is understanding the architectural choices behind them and the trade-offs those choices introduce over time.

## The real measure of a foundation

For me, the interesting question isn't how quickly a framework allows me to build the first application.

It's what happens when I build the tenth.

What happens when the original requirements change?

What happens when I need something the author never anticipated?

What happens when a new capability becomes useful across several otherwise unrelated products?

And what happens when one part of the system needs replacing while everything else should remain untouched?

After more than twenty years of building software, I've become considerably less impressed by how quickly I can get started and considerably more interested in how freely I can continue.

I don't want to spend another twenty years working around the limitations of things that were originally supposed to make my life easier.

I'd rather build the pieces, make them reusable, and leave the decisions about how to assemble them to whoever needs to use them.

Including myself.
