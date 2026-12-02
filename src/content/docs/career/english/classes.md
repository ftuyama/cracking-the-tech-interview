---
title: Word Classes
description: The eight word classes of English for engineers, with tech examples, countable and uncountable nouns, article rules and the prepositions that matter at work.
sidebar:
  order: 2
---

Every English sentence is built from a small set of word classes. You already use all of them in
Portuguese; the differences are in the details — which nouns count, where adjectives go, which
preposition a phrase takes, and when to use *the*.

## Nouns

A noun names a thing, a person or an idea. In tech writing, nouns do most of the work.

| Type | Example | Note |
| --- | --- | --- |
| Countable | a bug, two services, three retries | Has a plural, takes *a/an* |
| Uncountable | code, software, feedback, information, advice, data | No plural, no *a/an* |
| Compound | pull request, database, load balancer, feature flag | Plural on the last word |

:::danger[The uncountable trap]
*Feedback, information, advice, software, code, equipment* and *research* have no plural, and
*data* is normally treated as a mass noun.

- Wrong: "I received many feedbacks and informations."
- Right: "I received a lot of feedback." / "Could you give me some advice?" — never "an advice".
:::

Compound nouns are stressed on the **first** word: *PULL request*, *DATA base*.

## Verbs

The verb carries tense, aspect and modality. English has more forms than Portuguese; the one that
trips people up is the perfect (see [Perfect Tenses](/cracking-the-tech-interview/career/english/perfect-tenses/)).

Forms: base *deploy*, third person *deploys*, past *deployed*, past participle *deployed*,
continuous *deploying*. Regular past and past participle are identical; irregular verbs are not:
*break / broke / broken*, *write / wrote / written*, *run / ran / run*.

**Modal verbs** (*can, could, should, must, may, might, will, would*) take the base form and no
*-s*: "it **must** retry", never "it must retries". **Phrasal verbs** are verb + particle with a
new meaning: *roll out*, *roll back*, *spin up*, *tear down*. See
[Words and Expressions](/cracking-the-tech-interview/career/english/words/).

## Adjectives

Adjectives describe nouns and **never change for plural or gender**: *two expensive servers*,
not *expensives servers*. Order when you stack them: opinion → size → age → shape → colour →
origin → material → purpose.

> a *small old Brazilian* team · a *cheap managed* database

The trap that matters most:

- **-ed vs -ing.** *I am bored* (I feel it) vs *the talk is boring* (it causes it). Same pattern:
  *confused/confusing*, *interested/interesting*, *blocked/blocking*.

## Adverbs

Adverbs modify verbs, adjectives or other adverbs. They answer *how*, *when*, *how often*.

| Type | Examples | Position |
| --- | --- | --- |
| Manner | quickly, carefully, automatically | End, or after the verb |
| Frequency | always, usually, often, rarely, never | Before the main verb, after *be* |
| Time | now, yesterday, soon, already | End or beginning |

> "It **usually** deploys in five minutes." · "Latency dropped **significantly**."

Careful with *actually*: it means "in fact", not "currently" — see
[Tech Vocabulary](/cracking-the-tech-interview/career/english/classes-ti/).

## Prepositions

The choice is arbitrary, so memorise chunks.

| Preposition | Use | Example |
| --- | --- | --- |
| at | clock time, night | at 3 pm, at noon |
| on | days and dates | on Monday, on 3 May |
| in | months, years, parts of the day | in April, in 2026, in the morning |
| for | duration | for three years, for two sprints |
| since | starting point | since 2021, since the migration |
| by | deadline | by Friday, by the end of the sprint |

Place and system: **in** production, in the queue, in memory, in the database; **on** staging, on
the server, on call; **at** the endpoint, at the edge, at scale.

Learn these fixed combinations: *responsible **for***, *depend **on***, *interested **in***,
*good **at***, *different **from***, *compatible **with***, *migrate **to***, *focus **on***.

:::caution[Brazilian-speaker trap]
"Depends **of**" is Portuguese. It is *depends **on***. "I am responsible **of** the service"
should be *responsible **for***.
:::

## Articles

Three choices: *a/an* (one, unspecified), *the* (specific, known), zero article (general).

*I deployed **a** service* means one, unspecified; *I deployed **the** service* means the one we
both know; *Services need monitoring* is a general plural; *Monitoring is expensive* is a general
uncountable. Rules that cover most cases:

1. First mention → *a*; second mention → *the*. "I found **a** bug. **The** bug was in the parser."
2. Unique or obvious → *the*: *the database*, *the main branch*, *the internet*.
3. Jobs and roles → *a*: "She is **a** staff engineer".
4. General plurals and uncountables → no article: "*Microservices* add operational cost."
5. No *the* with most proper names: *Brazil*, *GitHub* — but *the Netherlands*.

## Common traps

- **Pluralising uncountables.** *feedbacks*, *informations*, *softwares*.
- **Missing articles.** "I am engineer at Google" → "I am **an** engineer at Google."

## Further reading

[Cambridge Grammar](https://dictionary.cambridge.org/grammar/british-grammar/) is the clearest
example-driven reference for everything on this page.
