---
title: Concurrency in Ruby
description: The GVL, threads, processes and fork, Fibers, Fiber.scheduler, the async gem, Ractors, EventMachine as legacy, and Sidekiq for background work.
sidebar:
  order: 6
---

Ruby's concurrency story is confusing because the language and the implementation disagree. The
language has threads, fibers and Ractors; MRI adds a global lock that makes CPU-bound threads
useless. Most production Ruby does not fight this — it uses processes for parallelism and background
jobs for latency.

## The 60-second answer

> MRI has a global VM lock: only one thread executes Ruby bytecode at a time. Threads still give
> concurrency because the GVL is released during I/O and inside C extensions, so a Rails app handling
> many database calls benefits. CPU parallelism needs processes — `fork`, Puma workers, Sidekiq
> processes — or Ractors, or JRuby/TruffleRuby. Fibers are cooperative coroutines; with
> `Fiber.scheduler` and the `async` gem they give non-blocking I/O. Ruby has no `async/await` syntax;
> `task.wait` is the equivalent.

## The GVL

MRI wraps Ruby bytecode execution in a global lock.

| Workload | Do threads help? |
| --- | --- |
| HTTP requests to an API | Yes — the lock is released during I/O |
| Database queries | Yes — released in the C driver |
| `sleep`, file I/O | Yes |
| JSON parsing in Ruby | Partially — the C extension may release it |
| Tight numeric loops in Ruby | No — fully serialised |

Four threads doing pure arithmetic take about four times one thread; four processes take about the
same as one, on four cores. The GVL is not a safety guarantee. `hash[key] ||= []` is three operations and a context switch can
happen between them, so compound shared writes need a mutex.

## Threads

```ruby
counter = 0
mutex = Mutex.new

10.times.map { Thread.new { 1_000.times { mutex.synchronize { counter += 1 } } } }.each(&:join)
counter   # => 10_000
```

Useful primitives: `Thread#join`, `Thread#value` (waits and returns the block's value),
`Thread.current[:key]` for fiber-local storage, and `Thread::Queue` for producer/consumer pipelines.

## Processes and fork

A forked process gets a copy-on-write view of memory. It is the standard way to get CPU parallelism,
and the basis of Puma's clustered mode and Sidekiq: `fork { work }` duplicates the process, and the
parent `Process.wait`s. Caveats: database connections are shared and must be reconnected, threads do
not survive `fork`, file descriptors are inherited, and Windows has no `fork`. Loading the app before
forking (`preload_app!`) lets children share the heap copy-on-write.

## Fibers

A Fiber is a cooperative coroutine with its own stack. It runs until it yields, then control returns
to the resumer. There is no preemption: a fiber that never yields blocks the thread.

```ruby
fiber = Fiber.new do |first|
  second = Fiber.yield(first + 1)
  second * 2
end

fiber.resume(1)    # => 2   (runs to the first yield)
fiber.resume(10)   # => 20  (runs to completion)
fiber.resume(1)    # FiberError: dead fiber called
```

## Fiber.scheduler and the async gem

Ruby 3.0 added `Fiber.scheduler`, a hook that lets a library intercept blocking operations
(`IO#wait`, `sleep`, `Process.wait`) and suspend the fiber instead of the thread.

```ruby
require "async"
require "async/http/internet"

Async do
  internet = Async::HTTP::Internet.new
  tasks = 5.times.map { |i| Async { internet.get("https://example.com/#{i}").read } }
  tasks.each(&:wait)
end
# One thread, five overlapping requests
```

In Rails, `falcon` is a Rack server built on this model. The limitation: every gem in the call path
must be fiber-aware. A blocking driver without scheduler support parks the whole thread.

:::caution[Ruby has no async/await]
There is no `await` keyword. The `async` gem's `task.wait` is the closest equivalent, with
`Fiber#resume` underneath. Any claim that Ruby supports `async/await` syntax is wrong.
:::

## Ractors

Ractors (Ruby 3.0+) are isolated units of parallelism with no shared mutable objects, communicating by
message passing — which sidesteps the GVL. `Ractor.new(10) { |n| (1..n).reduce(:+) }.take` runs on
another core. Objects passed between Ractors must be shareable (frozen) or moved, and most gems are
not Ractor-safe, so it is promising but not yet a default choice for application code.

## EventMachine and Sidekiq

EventMachine is a reactor-pattern event loop predating fibers. It is callback-based, does not compose
with blocking code, and is legacy — use `async` for new code.

Most production Ruby concurrency is a job queue backed by Redis. Sidekiq runs N **threads** per
process; since jobs are usually I/O-bound, the GVL is released often enough that this is real
concurrency (`HardWorker.perform_async(user.id)`). For CPU-bound jobs add Sidekiq *processes*, not
threads, and count cores. Sidekiq is not a scheduler; `sidekiq-cron` adds periodic jobs.

Choose threads (or fibers with a scheduler) to overlap I/O inside one request, processes or Ractors
for parallel CPU work, Sidekiq to survive timeouts and retries, and JRuby or TruffleRuby if you need
parallel Ruby without a GVL.

## Follow-up questions

1. If threads cannot run Ruby in parallel, why does Puma default to threads?
2. What exactly does `fork` share with the child, and what must be re-established?
3. When does a fiber block the whole thread?
4. Why are Ractors not widely adopted yet?
5. How would you size a Sidekiq concurrency setting?

## Common traps

- **Claiming Ruby threads give CPU parallelism.** They do not on MRI.
- **Assuming the GVL makes code thread-safe.** Compound operations still race.
- **Forking with an open connection** without reconnecting — corrupted protocol state.
- **Thinking Fibers are threads.** They are cooperative and never preempt.
- **Saying Ruby has `async/await`.** It does not.

## Further reading

- [Ruby `Thread`](https://docs.ruby-lang.org/en/master/Thread.html) · [Async gem](https://socketry.github.io/async/) · [Sidekiq wiki](https://github.com/sidekiq/sidekiq/wiki)
