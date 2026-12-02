---
title: Soft Skills for Engineers
description: Communication, feedback, ownership, conflict resolution and working with managers — the behavioural signals interviewers score, and how to demonstrate them.
sidebar:
  order: 3
---

"Soft skills" is a misleading name. These are the **operational skills** of a senior engineer:
turning a vague request into a plan, disagreeing without stalling, telling someone their code has
a problem, and knowing when to escalate. Interviewers probe them because they predict friction.

## The 60-second answer

> I try to make my work legible: written updates, clear trade-offs, and decisions recorded where
> the team can find them. When I disagree I argue about the problem, not the person, and I say
> what would change my mind. When I own something I own the outcome, including what I delegated.

## What interviewers are actually scoring

| Signal | What they listen for | What fails you |
| --- | --- | --- |
| Ownership | "I noticed, I raised it, here is what I did" | "It was decided", "they never told me" |
| Communication | Structure, brevity, named audience | A five-minute answer with no point |
| Conflict | Disagreement about ideas, respect for people | Blaming a colleague, or claiming none ever happens |
| Judgment | Trade-offs, when to escalate | Heroics presented as process |

## Communication: say the conclusion first

Engineers default to chronology. Managers and interviewers need the **answer first**.

```
Bad:  "So I looked at the logs, then the metrics, then the queue..."
Good: "Checkout is degraded because the payment queue is backing up. I recommend
      scaling the workers: reversible in five minutes."
```

The pattern is **BLUF**: conclusion, evidence, options.

## Feedback: the SBI model

**Situation → Behaviour → Impact.** Describe what happened, not who they are.

> "In yesterday's design review (situation), the doc came ten minutes before the meeting
> (behaviour), so we spent the hour explaining instead of deciding (impact). Could we share docs
> a day ahead?"

Praise in public, correct in private. Ask permission for heavy feedback. One topic per
conversation, and say what you want instead, not only what went wrong. Receiving feedback is
scored too: listen, ask one clarifying question, thank them, decide later.

## Ownership

Ownership means the outcome is yours even when the work is not:

- "I owned the migration end to end: the plan, the rollback, the comms and the postmortem."
- "It slipped. I told the PM the day I knew, not the day it was due."
- "The bug was in a service I did not write. I still owned getting it fixed."

Ownership is not heroics. "I worked three weekends" is a process failure, not a virtue; say what
systemic change followed. And never say "that was not my job" in a behavioural interview — say
how you made the boundary visible and who you handed the work to.

## Conflict resolution

1. **Assume good intent** and check your reading of the situation.
2. **Go direct, in private, early.** Do not let it age into resentment.
3. **Separate position from interest.** "You want Postgres" is a position; "you are worried about
   relational integrity" is an interest.
4. **State what would change your mind**, then **escalate with a proposal**, never a complaint.

> "They wanted Kafka, I wanted SQS. I asked what problem Kafka solved for them — replay and
> multiple consumers. SQS plus an outbox covered 90% of it, so we wrote down the trigger for
> revisiting: more than three consumers."

## Asking good questions

A good question is **scoped, shows you tried, and proposes an answer**.

| Weak | Strong |
| --- | --- |
| "It doesn't work." | "After deploy, `/health` returns 502 on two of four pods; I suspect the readiness probe." |
| "Explain the codebase." | "Where does the request enter, and which service owns pricing?" |
| "What should I do?" | "I can backfill now or dual-write. I lean dual-write. Do you agree?" |

In an interview, asking a clarifying question before coding is a positive signal, not a delay.
Ask about input size, duplicates, mutability and expected output.

## Written communication

Remote teams run on writing. The unit is the **short, scannable document**: a title that states
the ask ("Decision needed: cache layer for product search"), context in three sentences, options
with trade-offs, then a recommendation, then the decision and its owner, dated. A doc without an
owner is a diary. For PRs, the description says *why* and the diff says *what*.

## Working with managers

- **Bring problems with options.** "Here are three paths and my recommendation" is a promotion
  signal; "we have a problem" is a ticket in their queue.
- **Make work visible without bragging** — a weekly three-line update: shipped, blocked, next.
  And **ask for what you want explicitly**; the answer is often yes.
- **Disagree in private, commit in public**, and say so in the retro if it goes wrong.
- **Understand what your manager is measured on.** It explains most of their decisions.

## Star stories you should have ready

Write six, one page total, each in STAR form (Situation, Task, Action, Result): a project you led
end to end; a conflict; a failure and what changed; feedback that improved someone's work; a time
you pushed back on a deadline or a bad idea; a time you learned something fast. Each story should
run 60–90 seconds spoken, ending with the result and a reflection.

## Common traps

- **The humble-brag failure.** "I care too much" is not a failure. Pick one with a real cost.
- **No "I".** If your answer is all "we", the interviewer cannot score you.
- **Blaming.** Even when the other person was wrong, describe the behaviour and your response.

## Further reading

- [Addy Osmani: soft skills for engineers](https://addyosmani.com/blog/soft-skills-books/) — a
  reading list on exactly this topic.
