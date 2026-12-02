---
title: Behavioural Interviews
description: STAR answers, the competency matrix interviewers score against, ten story prompts to prepare, and the mistakes that cost offers at senior level.
sidebar:
  order: 4
---

Behavioural interviews are the only part of the loop where you are the subject. They are scored
against a competency rubric — ownership, conflict, failure, influence — and the interviewer is
looking for specific, first-person evidence, not philosophy. At senior levels they are often the
deciding round.

## The 60-second answer

> I answer behavioural questions with STAR: the Situation in one sentence, the Task I owned, the
> Action I took — most of the answer — and the Result with a number and what I learned. I keep a
> bank of eight to ten stories that between them cover ownership, conflict, failure, leadership,
> ambiguity and influence, and I re-cut the same story for different questions. The interviewer is
> checking whether I did the thing, not whether I have opinions about the thing, so I use "I"
> rather than "we", and I include what I would do differently.

## STAR, and where answers go wrong

| Part | Should contain | Common failure |
| --- | --- | --- |
| **Situation** | One or two sentences of context and stakes | Five minutes of company history |
| **Task** | What *you* were responsible for | What the team was responsible for |
| **Action** | The decisions you made, in order, with reasoning | A timeline with no choices in it |
| **Result** | A measurable outcome and a lesson | "It went well" |

A good answer is 90 seconds to two minutes. Longer and the interviewer stops taking notes; shorter
and there is no evidence to score.

```text
S: Our checkout p99 doubled after a release, and support tickets were climbing.
T: I owned the incident and the fix, as the on-call engineer for payments.
A: I rolled back first to stop the bleeding, then traced it to an N+1 introduced by
   the new pricing path. I added the eager load, wrote a regression test that counted
   queries, and put a p99 alert on the endpoint so it could not regress silently.
R: Latency back to baseline within 40 minutes, no repeat in six months. I now require
   a query-count assertion for anything touching checkout.
```

Notice: rollback before diagnosis, a specific technical fix, a systemic prevention, and a number.

## The competency matrix

Interviewers usually have a grid like this. Prepare at least one story per row.

| Competency | What they listen for | Weak answer |
| --- | --- | --- |
| **Ownership** | You noticed a problem nobody assigned you and fixed it | "That was the platform team's job" |
| **Conflict** | You disagreed, listened, and reached a decision | "I was right and they eventually saw it" |
| **Failure** | A real mistake, your responsibility, and a changed behaviour | A humblebrag about working too hard |
| **Leadership** | You influenced without authority | "I told my manager to tell them" |
| **Ambiguity** | You scoped an undefined problem and shipped | "I waited for requirements" |
| **Impact** | A number, and your causal contribution to it | "The project shipped" |
| **Feedback** | You received hard feedback and acted on it | "I've never had a problem" |
| **Mentoring** | Someone grew because of something specific you did | "I answered questions in Slack" |
| **Prioritisation** | You said no to something, with reasoning | "I did everything" |

You do not need ten different stories. You need six to eight that are *adaptable*: the incident
story can answer ownership, pressure, failure and prioritisation depending on how you cut it.

## Ten story prompts to prepare

Write these down, then cut each to two minutes.

1. A time you shipped something with a measurable impact.
2. A time you disagreed with a teammate or a manager about a technical decision.
3. A time you made a mistake that affected others — and what changed afterwards.
4. A time you led a project without formal authority.
5. A time you had to deliver with incomplete or contradictory requirements.
6. A time you pushed back on a deadline, or negotiated scope.
7. A time you received feedback that was hard to hear.
8. A time you mentored or unblocked someone else.
9. A time you chose *not* to do something — a technology, a feature, a shortcut.
10. A time you handled a production incident or an urgent customer escalation.

For each, write four lines: context, your decision, the outcome with a number, the lesson. Do not
memorise a script; memorise the shape and the facts.

## Preparation that actually works

- **Mine your history.** Go through your last two years of commits, tickets and incidents. You will
  find stories you have forgotten.
- **Get the numbers.** "Reduced p95 from 800 ms to 120 ms" is worth ten adjectives. If you do not
  remember, estimate honestly and say it is an estimate.
- **Say "I", not "we".** Interviewers cannot attribute team achievements. If it was a team effort,
  describe your part precisely.
- **Rehearse out loud.** Written answers read well and sound stilted. Record yourself once.
- **Prepare the failure story properly.** Choose a real failure with real consequences, own it
  fully, and end on the behaviour change. This is the most commonly fumbled question and the most
  informative one.

:::caution[The failure question]
Do not choose a failure that was actually a success ("I cared too much"), a failure caused entirely
by someone else, or something trivial. Choose something that cost time or money, say what you
should have done, and describe the rule you now follow. Interviewers are checking for self-awareness,
not for a clean record.
:::

## Remote and async loops

- **Video**: look at the camera when speaking, keep notes off-screen, and have water.
- **Take-home or written rounds**: structure matters more than prose quality — headings, bullets,
  a summary at the top.
- **Panel rounds**: several interviewers, each with one competency. Do not repeat the same story
  across the panel if you can avoid it.

## Common traps

- **Rambling context.** The interviewer decides in the first 30 seconds whether the story has
  substance; do not spend them on background.
- **Blaming.** Even when the other person was wrong, describe the disagreement neutrally and your
  response.
- **No result.** An answer without an outcome is an anecdote.
- **Rehearsed perfection.** Stories with no uncertainty sound fabricated. Include the doubt you had.
- **Answering a different question.** "Tell me about a conflict" is not "tell me about a time you
  fixed a bug".
- **Trash-talking a former employer.** It reads as a future risk, not as honesty.

## Follow-up questions

1. What would you do differently if you ran that project again?
2. How did you know the change actually worked?
3. Who disagreed with you, and what was their strongest argument?
4. What did you do when you realised you were wrong?
5. How did you get others to adopt it?

## Further reading

- [Tech Interview Handbook: behavioural](https://www.techinterviewhandbook.org/behavioral-interview/)
- [Amazon Leadership Principles](https://www.amazon.jobs/content/en/our-workplace/leadership-principles) —
  the most explicit public competency rubric.
- [STAR method overview](https://www.themuse.com/advice/star-interview-method)
