---
title: Tech Vocabulary
description: The verbs, collocations and word combinations engineers use in standups, code reviews and interviews — plus the false friends that make Brazilian speakers say the opposite of what they mean.
sidebar:
  order: 3
---

Engineering English is mostly **fixed phrases**. Native speakers do not build sentences from
scratch; they reach for chunks — *ship a feature*, *raise an issue*, *roll back the deploy*.
Learning the chunks is faster than learning grammar and sounds far more natural.

## The 60-second answer

> In a standup I say what I shipped, what I am working on, and what is blocking me. The verbs
> are always the same: *shipped*, *merged*, *deployed*, *unblocked*, *picked up*. If I do not
> know a word, I describe the action instead of stopping.

## The standup verbs

| Verb | Meaning | Example |
| --- | --- | --- |
| ship | release to users | "We shipped the new checkout flow on Tuesday." |
| merge | join a branch | "I merged the auth refactor into main." |
| deploy | put code on an environment | "It is deployed to staging, not production." |
| roll back | undo a deploy | "We rolled back after the error rate spiked." |
| push | send commits to a remote | "I pushed a fix to the branch." |
| pick up | start working on | "I'll pick up the pagination ticket." |
| unblock | remove an obstacle | "I unblocked the frontend by adding the field to the API." |
| review | read someone's code | "Can you review my PR when you have a minute?" |
| scope | define what is included | "Let's scope this down to the happy path." |
| follow up | check later | "I'll follow up after the deploy." |

## Collocations: words that travel together

You cannot invent these. Learn them as units.

| Area | Collocations |
| --- | --- |
| Code | open / review / merge / close a pull request · write / add / run tests · fix a bug · break the build |
| Issues | raise / file / open an issue · reproduce a bug · assign a ticket · close a ticket |
| Delivery | ship a feature · hit / miss a deadline · meet the acceptance criteria · cut scope |
| Operations | run a migration · roll out a change · scale up / scale out · take down a service · restore from backup · carry the pager |
| People | onboard a new hire · pair with someone · hand over a project · ramp up on a codebase |
| Design | weigh trade-offs · consider edge cases · find the root cause · reduce the blast radius · pay down tech debt |

You **open** a PR but **raise** an issue; you **cut** a release but **ship** a feature.

## False friends that change your meaning

Several of these make you say the opposite of what you intend.

| Word | It means | You probably mean | Use instead |
| --- | --- | --- | --- |
| **pretend** /prɪˈtend/ | fingir | pretender (intend) | *intend*, *plan*, *mean to* |
| **push** /pʊʃ/ | empurrar; *push code* = enviar | puxar (pull) | *pull* |
| **actually** /ˈæktʃuəli/ | na verdade | atualmente (currently) | *currently*, *nowadays*, *these days* |
| **eventually** | por fim, depois de muito tempo | eventualmente (sometimes) | *occasionally*, *sometimes* |
| **parents** | pais (família) | parentes (relatives) | *relatives* |
| **library** | biblioteca de código | livraria (bookshop) | *bookshop* |
| **sensible** | sensato | sensível (sensitive) | *sensitive* |
| **comprehensive** | abrangente | compreensivo (understanding) | *understanding*, *supportive* |
| **exquisite** | requintado | esquisito (weird) | *weird*, *strange*, *odd* |
| **assist** | ajudar | assistir (watch) | *watch* |
| **push** (noun) | impulso | push de notificação | *notification* |

> "I **pretended** to understand the architecture" means you faked it. If you mean you planned
> to study it, say "I **intended** to look at the architecture."

:::danger[The expensive one]
"I will **push** the fix" means you will send it. If you say "I will push the database" while
meaning *pull*, you have described a disaster. In tech, *push* and *pull* are load-bearing words.
:::

## Describing your work in an interview

Weak descriptions are vague and passive. Strong ones name the action, the object and the effect.

| Weak | Strong |
| --- | --- |
| "I was responsible for the API." | "I owned the public API: versioning, rate limits and the deprecation path." |
| "We improved performance." | "I cut p95 latency from 900 ms to 220 ms by caching the product list." |
| "I worked with the team." | "I paired with two engineers to split the monolith's billing module." |
| "There was a problem with the deploy." | "The deploy failed because a migration locked the users table." |

Pattern: **verb + object + measurable effect**. Even without a number, name the mechanism.

## Register: formal and informal

| Informal | Neutral / interview |
| --- | --- |
| gonna | going to |
| figure out | determine, work out |
| hit a snag | run into a problem |

Use the informal forms with colleagues; switch to neutral in interviews and documents.

## Spelling: pick one and stay consistent

Both are correct; mixing them in one CV looks careless.

| British | American |
| --- | --- |
| behaviour, colour | behavior, color |
| centre, metre | center, meter |
| organise, analyse | organize, analyze |
| licence (noun) | license |
| travelled, cancelled | traveled, canceled |

Most international tech companies accept either. Choose one per document.

## Common traps

- **"I am working here since 2021."** Use *I have been working here since 2021*.
- **"I will do a question."** It is *ask a question*.
- **"Explain me the bug."** It is *explain the bug to me*.

## Further reading

- [Cambridge Dictionary](https://dictionary.cambridge.org/) — check the countable/uncountable
  label before you pluralise a noun.
