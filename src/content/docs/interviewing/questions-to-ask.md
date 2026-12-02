---
title: Questions to Ask
description: What to ask about the team, engineering culture, on-call, growth and product — and which questions make you look unprepared or entitled.
sidebar:
  order: 5
---

The questions you ask are part of the interview. They reveal whether you understand the role, and
they collect the information you need to decide. "No questions" reads as low interest; a list of
generic questions reads as low effort.

## The 60-second answer

> I ask three or four questions that I actually need answers to, chosen from what I learned in the
> earlier rounds. I want to know what success looks like in six months, how work is prioritised,
> what on-call is really like, and what the team is currently struggling with. I ask the
> interviewer something they can answer from experience, not something only HR knows, and I listen
> for the specifics — a vague answer to "how do you handle incidents?" is itself information.

## Questions about the team and the work

- What does the team own end to end? Where does its responsibility stop?
- What did the team ship in the last quarter that you are proud of?
- What is the biggest technical problem the team faces right now?
- How does work get prioritised — who decides, and what gets cut when there is too much?
- What does a typical week look like for this role? How much of it is new work versus maintenance?
- How is the team structured — product-aligned, platform, or project-based?

These are good because they are concrete. "What's the biggest problem?" is the highest-signal
question in the list: good teams answer immediately and honestly.

## Engineering culture

- How do code reviews work — who reviews, how long do they take, what blocks a merge?
- What does the path from commit to production look like? How often do you deploy?
- How do you decide to adopt a new technology, and can you give me an example from the last year?
- What happens when a test fails on `main`? What happens when a deploy goes bad?
- How much time goes to tech debt, and how is it justified?
- Are design decisions written down? Where?

Look for specifics. "We have a great culture" is not an answer. "A deploy takes about twelve
minutes, we deploy ten times a day, and anyone can roll back" is.

:::tip[Interview lens]
Asking "how do you know a deploy went well?" tests both culture and observability maturity in one
question. It is a strong question to ask a hiring manager or a staff engineer.
:::

## On-call and reliability

- Is there an on-call rotation? How frequently, and is it compensated?
- How many pages per week does the rotation get, and how many are actionable?
- What happens when someone is paged and cannot fix it?
- Do you have SLOs? What happens when the error budget is exhausted?
- Who writes postmortems, and are the action items actually completed?

On-call is the most under-asked topic and the one most likely to affect your life. A rotation with
fifty pages a week is a different job from one with two.

## Growth and level

- What distinguishes a strong engineer at this level from the next one up?
- How does promotion work here — who decides, what evidence is required, how often?
- What has the last person who was promoted done differently?
- Is there a budget for conferences, courses or certifications?
- How do engineers move between teams, and how long do they usually stay?

These questions signal ambition without arrogance, and the answers tell you whether the level you
are being hired at has a realistic path upward.

## Product and business

- Who are the users, and what do they actually use the product for?
- How does the company make money, and how does this team contribute?
- What is the biggest risk to the product in the next year?
- How do engineering decisions reach the roadmap — can engineers propose product changes?

You do not need to be a product expert, but understanding the business is what separates a senior
candidate from a competent one. Read the last two public releases and one earnings call or blog
post before the interview.

## Compensation and logistics

Save these for the recruiter, not the hiring manager:

- What is the level and band for this role?
- How is the bonus calculated, and what has it paid out historically?
- What is the equity structure — RSUs or options, vesting schedule, refresh policy?
- What is the remote/hybrid policy, and is it contractual?
- What is the timeline for a decision, and are there other candidates at this stage?

See [Salary Negotiation](/cracking-the-tech-interview/interviewing/negotiation/) for how to use the
answers.

## Questions to avoid

- **Anything answered on the careers page.** "What does the company do?" signals you did no research.
- **Salary first, before an offer.** Ask the recruiter about the band; do not open with a number in
  a technical round.
- **"Do you use [trendy tool]?"** It centres your preferences, not the team's problems.
- **Questions that imply the answer.** "You don't do microservices, right?" is a judgement, not a
  question.
- **"What's the work-life balance like?"** Too vague and it invites a defensive answer. Ask instead:
  "What does a bad week look like?"
- **Anything about a specific person's performance.** It puts the interviewer in an awkward spot.
- **"When will I hear back?" asked repeatedly.** Ask once, at the end, with a specific date.

## Reading the answers

The content matters less than the texture:

| Signal | Healthy | Warning |
| --- | --- | --- |
| Deploys | Specific cadence, anyone can roll back | "We're working on it" with no date |
| On-call | Numbers of pages, rotation size | "It's not too bad" with no numbers |
| Priorities | Named trade-offs and who decides | "We're very agile" |
| Tech debt | Budgeted, tracked | "We'll get to it" |
| Growth | Named criteria and recent examples | "Promotions are case by case" |
| Incidents | Blameless postmortems with follow-through | "We don't really have those" |

## Common traps

- **Asking nothing.** Reads as indifference, and you leave without the information you need.
- **Asking only about perks.** Signals you are optimising for the wrong thing at this stage.
- **Asking questions you could have answered yourself.** Do the research first.
- **Not asking a second question.** A follow-up on their answer is what shows you were listening.
- **Ignoring a bad answer.** A warning at interview stage is cheaper than one after you join.

## Further reading

- [Tech Interview Handbook: questions to ask](https://www.techinterviewhandbook.org/behavioral-interview/#questions-to-ask)
- [Reverse interview questions](https://github.com/viraptor/reverse-interview) — a large, organised
  bank to draw from.
- [Staff Engineer: choosing a company](https://staffeng.com/)
