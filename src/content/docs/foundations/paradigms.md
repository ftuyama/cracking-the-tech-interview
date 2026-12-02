---
title: Programming Paradigms
description: Imperative, declarative, object-oriented and functional programming; SOLID; composition over inheritance; pure functions, immutability and higher-order functions.
sidebar:
  order: 8
---

A paradigm is a set of assumptions about where state lives and how computation proceeds. Most modern
languages are multi-paradigm, so the useful question is not "which is best" but "which fits this problem".

## The 60-second answer

> Imperative code says how: assign, loop, mutate. Declarative code says what: SQL, regex, `map`.
> Object-oriented programming organises code around objects that own state and behaviour, giving
> encapsulation and polymorphism. Functional programming organises code around pure functions and
> immutable data, giving easier reasoning and safer concurrency. Real code mixes them: OOP for the
> domain model, functional style inside methods, because pure transformations are easier to test.

## The four families

| Paradigm | Core idea | Seen in | Strength | Weakness |
| --- | --- | --- | --- | --- |
| Imperative | Statements changing state | C, loops | Direct control | State sprawl |
| Declarative | Describe the result | SQL, regex | Concise, optimisable | Hides cost |
| Object-oriented | Objects own state + behaviour | Ruby, Java | Encapsulation, polymorphism | Inheritance tangles |
| Functional | Pure functions + immutable data | Haskell, Elixir | Testability, concurrency | Allocation cost |

```ruby
total = 0
[1, 2, 3].each { |n| total += n }   # imperative: how
[1, 2, 3].sum                       # declarative: what
```

Declarative code leaves the loop to the library, which may know a faster way — the argument for `sum`,
`group_by` and SQL over hand-written loops.

## Object-oriented programming

Four pillars, though only the first two are distinctive:

- **Encapsulation:** hide state behind methods; `attr_reader` vs `attr_accessor` is a design decision.
- **Polymorphism:** the same call means different things per type — `animal.speak` for `Dog` and `Cat`.
- **Abstraction:** expose the concept, hide the mechanism. A `PaymentGateway` hides Stripe.
- **Inheritance:** reuse by specialisation. Powerful and overused.

```ruby
class Shape
  def area = raise NotImplementedError
end

class Circle < Shape
  def initialize(radius) = @radius = radius
  def area = Math::PI * @radius**2
end

[Circle.new(2)].sum(&:area)   # => 12.566...
```

### SOLID

| Letter | Principle | The smell it fixes |
| --- | --- | --- |
| S | Single responsibility | A class with "and" in its description |
| O | Open/closed | Every new type edits a `case` statement |
| L | Liskov substitution | A subclass that raises on an inherited method |
| I | Interface segregation | Fat interfaces where implementors stub most methods |
| D | Dependency inversion | Business logic constructing its own database connection |

Liskov is the one interviewers probe. If `Square < Rectangle` and setting `width` also changes
`height`, a `Square` breaks every caller that assumed `Rectangle` semantics — so "is-a" is not
sufficient grounds for inheritance.

### Composition over inheritance

Inheritance couples you to the parent's implementation forever and allows one axis of variation.
Composition assembles independent behaviours. Ruby's answer to multiple inheritance is modules:
`include` puts the module after the class in the lookup chain, `prepend` puts it before, `extend`
adds the methods to the object's singleton class.

```ruby
module Notifiable
  def notify(message) = "#{email}: #{message}"
end

class User
  include Notifiable
  attr_reader :email
  def initialize(email, notifier: nil) = (@email, @notifier = email, notifier)
  def welcome = @notifier ? @notifier.deliver(to: email) : notify("welcome")
end
```

## Functional programming

- **Pure function:** same input, same output, no side effects.
- **Referential transparency:** a call can be replaced by its result without changing behaviour.
- **Immutability:** data is never modified; new data is produced (`#freeze`, frozen literals).
- **Higher-order functions:** functions take and return functions.

```ruby
def with_vat(prices)
  prices.map { |p| (p * 1.2).round(2) }    # no mutation, composable
end

double = ->(x) { x * 2 }
increment = ->(x) { x + 1 }
(double >> increment).call(5)             # => 11

(1..Float::INFINITY).lazy.map { |n| n * n }.select(&:even?).first(3).to_a   # => [4, 16, 36]
```

:::tip[Interview lens]
The strongest answer connects the paradigm to a consequence: "pure functions make this trivially
parallelisable because there is no shared mutable state", or "immutability costs allocations but
removes a class of bugs". Paradigm talk without consequences is trivia.
:::

## Choosing a style

OOP for rich domain behaviour and invariants, functional for transformation pipelines and concurrent
shared state, declarative for queries, imperative for tight numeric loops.

## Follow-up questions

1. Give an example where inheritance is right and one where it is not.
2. What does a Liskov violation look like in a code review?
3. How does immutability help concurrency, and what does it cost?
4. Is Ruby a functional language? Justify your answer.
5. How would you refactor a 200-line method mixing I/O, validation and persistence?

## Common traps

- **Treating SOLID as rules.** They are heuristics; applying all five produces interfaces nobody needs.
- **"Functional means no classes."** You can write functional Ruby with classes.
- **Confusing declarative with "no loops".** `map` is still a loop; the difference is who controls it.
- **Thinking immutability is free.** Copying on every change can dominate the runtime.

## Further reading

- [SICP](https://mitpress.mit.edu/9780262510875/structure-and-interpretation-of-computer-programs/) · [Ruby `Module` docs](https://docs.ruby-lang.org/en/master/Module.html)
