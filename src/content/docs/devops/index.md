---
title: DevOps
description: "A working tour of the infrastructure and delivery practices asked about in backend and platform interviews: AWS, Lambda, Docker, Kubernetes, CI/CD, feature flags and observability."
sidebar:
  label: DevOps
  order: 1
---

DevOps is not a tool or a team name. It is the set of practices that let one team own a change
from commit to production and back again: build it, ship it, watch it, fix it. In interviews the
topic shows up in three forms — system-design follow-ups ("how would you deploy this?"), platform
and SRE roles, and the "do you understand production?" part of a senior backend loop.

This track assumes you can already read code and reason about HTTP. It does not assume you have
run a cluster.

## What this track covers

| Page | What you get |
| --- | --- |
| [AWS Essentials](/cracking-the-tech-interview/devops/aws/) | Accounts, IAM, VPC, EC2, S3, RDS, queues, CDN, DNS, cost |
| [AWS Lambda](/cracking-the-tech-interview/devops/lambda/) | Execution model, cold starts, limits, concurrency, idempotency |
| [Docker](/cracking-the-tech-interview/devops/docker/) | Images, layers, Dockerfiles, volumes, networking, Compose |
| [Kubernetes](/cracking-the-tech-interview/devops/kubernetes/) | Pods, deployments, services, probes, autoscaling, rollouts |
| [CI/CD](/cracking-the-tech-interview/devops/ci-cd/) | Pipelines, trunk-based development, deploy strategies, migrations |
| [Feature Flags](/cracking-the-tech-interview/devops/feature-flags/) | Flag types, targeting, kill switches, flag debt |
| [Monitoring and Observability](/cracking-the-tech-interview/devops/monitoring/) | Metrics, logs, traces, SLOs, alerting, incidents |

## The 60-second answer

> DevOps is the practice of making deployment boring. You keep one trunk, you automate build,
> test and release, you make infrastructure reproducible, you observe production with metrics,
> logs and traces, and you treat failure as normal by designing rollbacks and kill switches before
> you need them. The measure of success is deploy frequency, lead time, change failure rate and
> time to restore — not how many tools you installed.

Say that, then let the interviewer pick a thread. Most follow-ups are "how" questions about one
of those clauses.

## The four DORA metrics

These are the standard vocabulary for "is this team good at delivery?":

- **Deployment frequency** — how often you ship to production.
- **Lead time for changes** — commit to running in production.
- **Change failure rate** — share of deploys that cause degraded service.
- **Time to restore service** — how long an incident lasts.

They are useful because they are measurable and they trade off against each other honestly:
shipping faster without a rollback path raises the failure rate, not the quality.

## The mental model to bring to any design

Every production system has the same layers, and an interviewer will probe whichever one you
skip:

1. **Compute** — where the process runs (EC2, containers, Lambda, PaaS).
2. **State** — the database, object storage, caches, queues.
3. **Network** — DNS, load balancers, TLS, private subnets, egress.
4. **Delivery** — repository, pipeline, artefact registry, deploy strategy.
5. **Operations** — logs, metrics, alerts, runbooks, on-call.

If you can say one sentence about each layer for the system on the whiteboard, you are ahead of
most candidates.

:::tip[Interview lens]
For a mid-level role, you are expected to explain *a* deployment that you actually ran. For a
senior role, you are expected to explain the trade-off between two of them — for example why you
would take a managed queue over running Kafka, or why a monolith on two servers beats a cluster
at your scale. "We used Kubernetes" with no reason is a red flag.
:::

## Where DevOps shows up in interviews

**System design.** After you draw the boxes, the interviewer asks how the service is deployed,
how a bad release is rolled back, and how you know it broke. Have answers ready for all three.

**Debugging rounds.** "Production is slow, what do you look at?" A structured answer —
dashboards first, then logs, then a trace of a slow request, then the dependency — beats guessing.

**Behavioural rounds.** Incident stories are excellent STAR material: the trigger, your
diagnosis, the fix, the follow-up that stopped it recurring.

**Platform / SRE roles.** Expect depth: IAM policy design, VPC routing, Kubernetes scheduling,
Prometheus query semantics, error budgets.

## How to study this track

1. Read the AWS page first for vocabulary; almost every other page uses it.
2. Pick one runtime path — containers ([Docker](/cracking-the-tech-interview/devops/docker/) →
   [Kubernetes](/cracking-the-tech-interview/devops/kubernetes/)) or serverless
   ([Lambda](/cracking-the-tech-interview/devops/lambda/)) — and learn it to the point of
   answering "what breaks at 3am?"
3. Learn [CI/CD](/cracking-the-tech-interview/devops/ci-cd/) and
   [feature flags](/cracking-the-tech-interview/devops/feature-flags/) together. They are the same
   problem: decoupling deployment from release.
4. Finish with [monitoring](/cracking-the-tech-interview/devops/monitoring/). It is the section
   most candidates skip and the one that separates senior answers.

## Common traps

- **Tool worship.** Naming Kubernetes, Terraform and Prometheus without explaining what problem
  each solves.
- **Ignoring cost.** Every cloud design question has a cost dimension. Data transfer and
  idle capacity are the usual culprits.
- **"We'd just use a managed service."** Fine, but say which one and what you give up
  (portability, control, price at scale).
- **No rollback story.** If you cannot describe how to undo a deploy in under a minute, the
  design is not finished.
- **Conflating CI, CD and deployment.** Continuous delivery means every commit is *releasable*;
  continuous deployment means every commit *is released*. They are different promises.

## Further reading

- [Google SRE Book](https://sre.google/sre-book/table-of-contents/) — the canonical text on
  reliability, SLOs and incident response.
- [The Twelve-Factor App](https://12factor.net/) — the baseline for deployable services.
- [DORA / State of DevOps research](https://dora.dev/) — where the four metrics come from.
- [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html) —
  the checklist behind most AWS interview questions.
