---
title: Foundations
description: The computer science core every coding interview assumes — complexity, data structures, algorithms, problem solving, concurrency and paradigms.
sidebar:
  label: Foundations
  order: 1
---

Almost every coding interview is testing the same handful of ideas: can you model a problem with
the right data structure, can you bound the cost of your solution, and can you explain the
trade-off out loud. This track covers exactly that. It is language-agnostic; the code is Ruby
where a concrete example helps, because that is the language most of this wiki is written in.

You do not need a CS degree. You do need to be able to say "this is O(n log n) because the
sort dominates and the scan is linear" without hesitating.

## How to study this track

1. **Read in order the first time.** Each page assumes the previous one.
2. **Implement, do not highlight.** Every structure and algorithm here is 20–40 lines. Write it
   from scratch once, delete it, write it again from memory.
3. **Say the answer out loud.** The `## The 60-second answer` section exists so you can rehearse
   the version you give under pressure.
4. **Attack the follow-ups.** The `Follow-up questions` sections are what separates a pass from
   a strong hire.

:::tip[The 80/20]
If you have two days, study Big O, hash tables, arrays and strings, trees, and BFS/DFS. That set
covers the majority of screening rounds. Everything else is depth for onsite loops.
:::

## The pages

| Page | What it gives you |
| --- | --- |
| [Big O Notation](/cracking-the-tech-interview/foundations/big-o/) | How to state and defend the cost of an algorithm |
| [Data Structures](/cracking-the-tech-interview/foundations/data-structures/) | The menu of structures, their costs and when to reach for each |
| [Algorithms](/cracking-the-tech-interview/foundations/algorithms/) | The patterns: sorting, searching, traversal, DP, greedy, backtracking |
| [Problem Solving Framework](/cracking-the-tech-interview/foundations/problem-solving/) | The repeatable script for a 45-minute interview |
| [P vs NP](/cracking-the-tech-interview/foundations/p-np/) | Why some problems are hard, and what to do when yours is one |
| [Concurrency](/cracking-the-tech-interview/foundations/concurrency/) | Threads, locks, deadlocks, async I/O and the mental model behind them |
| [Programming Paradigms](/cracking-the-tech-interview/foundations/paradigms/) | Imperative vs declarative, OOP, functional, SOLID |
| [Design Patterns](/cracking-the-tech-interview/foundations/design-patterns/) | The patterns worth knowing, and when they are over-engineering |

## A study loop that works

- **Pick one pattern** (say, sliding window). Read it, then solve three problems that use it.
- **Write the solution from scratch** the next day, no notes. If you cannot, you did not learn it.
- **Explain it to a rubber duck** in under two minutes, including complexity.
- **Log the failure mode.** "I forgot the `right - left + 1` size calculation" is more useful than
  "I studied sliding window".

## Where to go next

Foundations feed every other track. Once this is solid, move to
[Ruby](/cracking-the-tech-interview/languages/ruby/) or back to
[Start here](/cracking-the-tech-interview/start/) to pick a study plan.

## Further reading

- [Big-O Cheat Sheet](https://www.bigocheatsheet.com/)
- [VisuAlgo](https://visualgo.net/en) — animated data structures and algorithms
- [Tech Interview Handbook](https://www.techinterviewhandbook.org/)
