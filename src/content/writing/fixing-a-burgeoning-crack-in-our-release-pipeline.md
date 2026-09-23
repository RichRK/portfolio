---
title: 'Fixing a burgeoning crack in our release pipeline'
description: 'How AI took away one kind of friction and quietly handed us another — a single stateful test API buckling under every branch at once.'
date: '2026-06-14'
draft: false
---

We had a problem. A problem that's probably very familiar to anyone working in software at the moment.

Increasingly capable AI models had eliminated previous sources of friction that we would encounter. Friction that was so everyday that we didn't even consider it to be friction before it disappeared.

Fix this bug. Easy. Refactor this pattern. Done. Open a PR with these changes. Trivial.

But as with all bottlenecks, as soon as you remove one, it shifts elsewhere — they're unvanquishable, immortal constructs. With some friction removed, we suddenly discovered our release pipeline was breaking far more frequently.

## A monolith with a memory

Part of our backend infrastructure consisted of a monolith API, and part of the problem with this setup is that it was packed full of stateful logic. Technical debt from right at the start of being a startup, when the longer term necessities of scaling weren't being considered — or, more likely, overcome by a pragmatic desire to "just get it out there and working."

The reasons don't matter too much, because the problem was the same either way. Many different feature branches, pointing at a single, manually deployed test API.

It forced every engineer into a tradeoff: ship fast, in the hope that you didn't break any of the tests you didn't run locally; or ship slow, deploying all of your branches to the test API before merge, hoping no one else is using it — and if they are, well, maybe we can create a branch with both of our changes, and both wait for that to deploy.

> "Oh, I have a fix to try — can I interrupt your tests so I can redeploy with this commit in place...?"

Frustrating for everyone. This approach does not scale to multiple engineers, each working on three worktrees in parallel. It barely scales to multiple engineers at all.

## Boxed in by state

But the stateful logic meant we were boxed in. How can we deploy a new instance of the API for each branch, if everything breaks when there's a second instance running?

The amount of work needed to remove the stateful logic entirely was daunting. Even with AI, the time investment was too significant.

So what to do? We couldn't continue with the status quo, and we couldn't afford the time to change it.

## Leader election

I decided to go with the leader election pattern. Each API instance created for a work-in-progress branch would have its stateful logic disabled — but we'd keep a "leader" test API instance which would remain responsible for handling that stateful logic.

There are tradeoffs here, of course, as with any engineering decision. A couple of the main ones:

**a)** If a branch updates any of the stateful logic — well, we're back to square one. Better get sharing deployment of the leader API! In practice this is not a big issue, as it's fairly rare that we modify that stateful logic. So this was an acceptable limitation.

**b)** It's a single point of failure. Not ideal, but also no different from the single point of failure already in the existing system.

It's important to note that this solution brings us closer to an "ideal" solution whereby stateful logic is removed entirely. That's the important part — we're not going in the wrong direction, and we're not shutting down future improvements.

## The boring technology part

I had originally intended this to be quite a tech-heavy writeup, but I realise I haven't mentioned any technology at all so far!

It was containerised with Docker, the images stored in AWS ECR, and then deployed with ECS. All written in Terraform. I suppose the underlying technology is almost irrelevant — it's the problem and the approach that are the most important to discuss, and interesting.

A couple of other interesting aspects to note:

Less friction means more PRs. I knew things would get expensive quickly if every instance stayed running, so I made sure we scaled to zero after tests finish running. Rather than figure out an auto wake-up, I just created a simple wakeup GitHub Actions job to associate an instance on request. In practice it doesn't get used much, but it's there when it's needed.
