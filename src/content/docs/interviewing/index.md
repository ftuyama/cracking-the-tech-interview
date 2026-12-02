---
title: Interviewing
description: The shape of a software engineering interview loop, what each stage actually measures, and how to use this section to prepare for it.
sidebar:
  label: Interviewing
  order: 1
---

Most engineering interviews are not tests of knowledge. They are structured observations of how you
work: how you clarify an ambiguous problem, how you reason under uncertainty, how you behave when
you are wrong. The content is the medium; the signal is the process.

This section covers the process itself — the frameworks, the stories, the questions you ask, and
the conversation at the end that decides your compensation.

## The 60-second answer

> A typical loop is a recruiter screen, one or two technical screens, then an onsite or virtual
> final of four to six interviews: coding, system design, behavioural, sometimes a domain or
> debugging round. Each stage measures something different, and each is scored against a rubric,
> not against the other candidates. You prepare by practising out loud, writing down structured
> stories, and rehearsing the frameworks until they are automatic — because the interview is a
> performance of skills you already have, under time pressure and observation.

## The stages

| Stage | Usually | What it measures | How people fail it |
| --- | --- | --- | --- |
| **Recruiter screen** | 20–30 min call | Motivation, level, salary expectations, logistics | Oversharing salary history, vagueness about the role |
| **Technical screen** | 45–60 min | Baseline coding or a focused domain task | Silence, no clarifying questions, no tests |
| **Coding** | 45–60 min | Problem solving, code quality, communication | Jumping to code, ignoring edge cases |
| **System design** | 45–60 min | Structure, trade-offs, depth on one area | Buzzword soup, no requirements, no numbers |
| **Behavioural** | 30–45 min | Ownership, conflict, judgement, leadership | Unstructured rambling, blaming others |
| **Hiring manager** | 30–45 min | Fit, growth trajectory, motivation | Not asking anything substantive |
| **Offer / negotiation** | Calls and email | Alignment on level and compensation | Accepting the first number |

Larger companies add a **debrief**: interviewers write independent feedback before discussing, then
a committee decides. This matters because each interviewer writes a recommendation *without*
knowing the others — so a single "no hire" with concrete evidence can outweigh several lukewarm
"hire"s.

## What is really being assessed

Behind the specific questions, interviewers score against a small set of axes:

- **Problem solving** — do you decompose, form hypotheses, and converge?
- **Coding fluency** — can you write correct, readable code in your chosen language without
  fighting the syntax?
- **Communication** — do you narrate your reasoning, and do you listen?
- **Depth** — do you know how the thing under the abstraction actually works?
- **Ownership and judgement** — have you shipped, broken and fixed real systems?
- **Collaboration** — would this person make the team better, or harder to work with?

Notice that none of these is "knows the answer". Interviewers frequently pass candidates who
needed a hint and fail candidates who recited a solution.

## The section

- [The Coding Interview](/cracking-the-tech-interview/interviewing/coding/) — the UMPIRE
  framework, complexity, testing, getting unstuck.
- [The System Design Interview](/cracking-the-tech-interview/interviewing/system-design/) — RADIO,
  requirements, estimation, API and data model, trade-offs.
- [Behavioural Interviews](/cracking-the-tech-interview/interviewing/behavioral/) — STAR and the
  competency matrix.
- [Questions to Ask](/cracking-the-tech-interview/interviewing/questions-to-ask/) — what to ask,
  and what to avoid.
- [Salary Negotiation](/cracking-the-tech-interview/interviewing/negotiation/) — levels,
  compensation components, counter-offers.

## A four-week preparation plan

**Week 1 — foundations and stories.** Two or three coding problems a day from one topic (arrays,
hash maps, two pointers). Write six STAR stories. Draft your "tell me about yourself" to 90 seconds.

**Week 2 — breadth.** Trees, graphs, BFS/DFS, then one system design a day, sketched on paper with
numbers. Do a mock with a friend or a recording.

**Week 3 — depth and delivery.** Timed problems, out loud, in a shared editor. Two full mock
interviews. Re-read your stories and cut them to two minutes each.

**Week 4 — target the company.** Research the product, the team and the interview format. Rehearse
questions to ask. Prepare the negotiation: know your number and your BATNA before the first call.

:::tip[Interview lens]
The most common reason a strong engineer fails is not skill — it is not externalising the skill.
Interviewers can only score what they hear. Practise narrating: "I'm going to check the empty
input first, because…". Silence reads as being stuck, even when you are not.
:::

## Common traps

- **Treating it as an exam.** It is a conversation with a rubric. Ask questions.
- **Practising only on a whiteboard.** Practise typing in a shared doc or a plain editor with no
  autocomplete.
- **Ignoring the behavioural round.** It is frequently the deciding vote at senior levels.
- **Not researching the company's interview format.** Some loops are pragmatic, some are
  algorithm-heavy; preparing for the wrong one wastes weeks.
- **Accepting a number on the first call.** See
  [negotiation](/cracking-the-tech-interview/interviewing/negotiation/).

## Further reading

- [Cracking the Coding Interview (McDowell)](https://www.crackingthecodinginterview.com/)
- [System Design Interview (Xu)](https://www.systemdesigninterview.com/)
- [Tech Interview Handbook](https://www.techinterviewhandbook.org/) — free, well-maintained.
- [Staff Engineer (Larson)](https://staffeng.com/) — useful for the senior-level framing.
