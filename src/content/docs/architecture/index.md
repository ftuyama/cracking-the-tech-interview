---
title: Architecture
description: System design interviews and the distributed-systems building blocks behind them — scaling, databases, consistency, queues, idempotency, observability and full case studies.
sidebar:
  label: Architecture
  order: 1
---

System design is the round where seniority is actually assessed. The coding round proves you can
write code; this one proves you can make decisions with incomplete information, under cost and
time constraints, and explain them to other people.

The pages here are split into two halves. The first half is **how to run the conversation**.
The second is **the building blocks**: the components you will reach for and the trade-offs each
one forces.

## Pages

### Running the interview

- [System Design Interviews](/cracking-the-tech-interview/architecture/system-design/) — the
  framework, time budget, how to communicate, and the scoring rubric.
- [Scalability](/cracking-the-tech-interview/architecture/scalability/) — vertical vs horizontal,
  stateless services, finding the bottleneck, and back-of-the-envelope estimation.

### Building blocks

- [Databases](/cracking-the-tech-interview/architecture/databases/) — relational vs NoSQL,
  indexing, replication, sharding, ACID vs BASE.
- [CAP and Consistency](/cracking-the-tech-interview/architecture/cap/) — what CAP really says,
  PACELC, consistency models and quorums.
- [Message Queues](/cracking-the-tech-interview/architecture/queues/) — Kafka vs RabbitMQ vs SQS,
  delivery semantics, ordering, consumer groups, transactional outbox.
- [Event Sourcing and CQRS](/cracking-the-tech-interview/architecture/event-sourcing/) — the event
  log as source of truth, projections, snapshots and replay.
- [Idempotency](/cracking-the-tech-interview/architecture/idempotency/) — retries, idempotency
  keys, deduplication and why exactly-once delivery is a myth.
- [Rate Limiting](/cracking-the-tech-interview/architecture/rate-limiting/) — token bucket,
  sliding windows and distributed limiting with Redis.
- [Latency Numbers](/cracking-the-tech-interview/architecture/latency/) — orders of magnitude,
  tail latency, Little's Law and the order in which to optimise.
- [Observability](/cracking-the-tech-interview/architecture/observability/) — logs, metrics,
  traces, SLIs and SLOs, error budgets and alerting.
- [Microservices vs Monolith](/cracking-the-tech-interview/architecture/microservices/) —
  boundaries, sagas, service discovery and the operational bill.

### Case studies

- [Case Study: URL Shortener](/cracking-the-tech-interview/architecture/case-url-shortener/) —
  ID generation, caching, redirects and analytics.
- [Case Study: News Feed](/cracking-the-tech-interview/architecture/case-news-feed/) — fan-out on
  write vs read, ranking, and the celebrity problem.
- [Case Study: Chat](/cracking-the-tech-interview/architecture/case-chat/) — WebSockets, presence,
  ordering and delivery guarantees.

## How to study this track

Do not read the case studies first. They are outputs of a process; the process is the skill. Work
through the framework, then the building blocks, then attempt each case study on a whiteboard
before reading the page.

:::tip[Interview lens]
The strongest candidates spend the first ten minutes asking questions and the next twenty drawing
a correct, boring design. The weakest start drawing boxes immediately and never quantify
anything. Constraints first, components second.
:::

## What "senior" sounds like

| Junior | Senior |
| --- | --- |
| Names technologies | Explains why this one, and what it costs |
| Designs for the happy path | Names the failure mode and the recovery |
| Ignores numbers | Estimates QPS, storage, bandwidth, and checks the design fits |
| One consistent design | States where it is strongly consistent and where it is not |
| No operational story | Mentions deploys, monitoring, schema migration, cost |

None of that requires knowing more products. It requires stating assumptions and following them
through.
