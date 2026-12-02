---
title: Testing
description: Why tests exist, what they should assert, the shapes a test suite can take, and how to talk about testing in an interview.
sidebar:
  order: 1
---

Tests are executable documentation of the behaviour a system promises. They exist to let you
change code without fear, not to prove you wrote it. That distinction decides almost every
question in this section: what to test, how much to mock, and whether coverage is a goal.

## The 60-second answer

"Tests are a safety net for change. I test behaviour at the boundary rather than implementation
details, because implementation tests break on every refactor and tell you nothing about the
product. Most of the value sits in fast unit tests for pure logic and a thinner layer of integration
tests for the places where components meet — database, HTTP, jobs. I keep a few end-to-end tests for
the critical paths, because they are slow and flaky but they catch the wiring failures nothing else
does. I write a test first when the behaviour is clear and the design is not; I write it after when
I am exploring. Coverage is a diagnostic, not a target."

## Why tests matter

| Reason | What it means in practice |
| --- | --- |
| Confidence to refactor | The suite catches regressions the type checker cannot see |
| Design pressure | Hard-to-test code is usually badly coupled |
| Documentation | A test states the expected behaviour in executable form |
| Faster feedback | Seconds in CI instead of minutes reproducing by hand |
| Debugging aid | A failing test localises the break |

The costs are real too: tests take time to write, they rot, and a slow or flaky suite gets ignored.
A suite nobody trusts is worse than no suite, because it trains the team to ignore red.

## The shapes of a suite

The three names you must distinguish:

- **Unit test** — one function, class or module, with collaborators replaced by doubles. Fast,
  precise, brittle to refactors if it asserts internals.
- **Integration test** — several real components together, often including the database. Slower,
  but it catches contract mismatches.
- **End-to-end test** — the whole system through its real interface, usually a browser or HTTP
  client. Slowest and flakiest, highest confidence that a user flow works.

The [Test Pyramid](/cracking-the-tech-interview/testing/test-pyramid/) covers the trade-offs and why
many teams now argue for a "trophy" shape instead.

## What to test

Test the behaviour someone would describe in a ticket:

1. **The happy path.** The main flow returns the right result.
2. **Boundaries.** Empty collections, zero, first and last elements, maximum sizes.
3. **Failure modes.** Invalid input, upstream errors, timeouts, permission denied.
4. **State transitions.** What changes, and what must not change as a side effect.
5. **Regression cases.** Every bug fix gets a test that fails before the fix.

Do not test:

- Framework behaviour ("Rails saves the record", "React calls the render function").
- Private methods, unless they are independently complex.
- Exact log lines, CSS class lists, or HTML structure that a designer may change.
- Getters and setters with no logic.

## A good test has one reason to fail

```ruby title="spec/models/order_spec.rb"
RSpec.describe Order do
  describe "#total" do
    it "sums line items and applies the discount" do
      order = build(:order, discount: 0.1)
      order.line_items << build(:line_item, price: 100, quantity: 2)

      expect(order.total).to eq(180)
    end
  end
end
```

The name states the behaviour, the setup is minimal, one assertion group checks one idea, and the
expectation is on a value, not on a call sequence. When it fails, the cause is obvious.

:::tip[Interview lens]
When asked "how do you test this", interviewers listen for the *layer* you choose and the *seam* you
test at. "I would unit-test the pricing rule and put one request spec around the checkout endpoint,
mocking only the payment gateway" is a much stronger answer than "I would write tests".
:::

## Reading order

- [Test Pyramid](/cracking-the-tech-interview/testing/test-pyramid/) — unit, integration, e2e, and
  the cost model behind the shape of a suite.
- [TDD](/cracking-the-tech-interview/testing/tdd/) — red, green, refactor; outside-in and
  inside-out; when it helps.
- [RSpec](/cracking-the-tech-interview/testing/rspec/) — the Ruby tooling: matchers, `let`,
  factories, request and system specs.
- [Mocking](/cracking-the-tech-interview/testing/mocking/) — doubles, seams, and avoiding brittle
  tests.
- [Performance Testing](/cracking-the-tech-interview/testing/performance/) — load, stress, soak,
  and how to read p95 and p99.

## How to talk about testing in interviews

Four questions come up repeatedly, and each has a shape a senior answer follows.

1. **"How do you decide what to test?"** — Risk and change frequency. Test the core domain logic and
   the boundaries where failures are expensive.
2. **"How do you test this specific feature?"** — Name the layer, the seam, the doubles, and the
   assertions. Be concrete.
3. **"The suite is slow and flaky. What do you do?"** — Measure, find the slowest and flakiest,
   push logic down to unit tests, replace sleep with deterministic sync, and quarantine what you
   cannot fix.
4. **"What is your coverage target?"** — Coverage shows what is *not* tested; it cannot show quality.
   Use it to find untested branches in critical code.

A candidate who says "we have 100% coverage" without being able to name a test that would fail if a
business rule broke has answered the wrong question.

## Common traps

- **Testing implementation instead of behaviour.** The test passes after a refactor only if you
  rewrite it, which defeats its purpose.
- **One giant test per feature.** When it fails you learn nothing about where.
- **Asserting on mocks.** A test that checks a mock was called proves you wrote the mock.
- **Sleeping to wait.** Use deterministic waiting (Capybara's `have_content`, fake timers, polling
  assertions) or you own the flakiness.
- **Chasing coverage.** Untested lines matter, but a covered line with a vacuous assertion is worse.
- **Not running tests in CI.** A suite that is not enforced is documentation nobody reads.

## Further reading

- [Martin Fowler: The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html)
- [Kent C. Dodds: Testing Trophy](https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications)
- [Google Testing Blog](https://testing.googleblog.com/)
