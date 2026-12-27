---
title: The answer that came too late
description: Your form asks whether a username is free. The answer is right, but it is about a name that is no longer in the box.
date: 2026-12-03
authors: [favorodera]
---

Type `ada2` below, without a pause. The name `ada` is taken, and `ada2` is free.

<Example name="late-answers">
<include cwd>examples/late-answers.vue</include>
</Example>

The first line ends up saying that `ada` is taken, under a box that says `ada2`. No request failed, and every answer was correct. They came back in another order than they were sent.

Here the server is slow for `ada` on purpose. On a real one, all it takes is one slow query or a phone on a train. You will rarely see it on your own machine, where every answer takes ten milliseconds.

## Waiting does not fix it

The usual advice is to debounce: wait until someone stops typing, then ask. That sends fewer requests, and you should do it. But people pause in the middle of a name too. Then two requests are on their way again, and the last one to arrive wins.

## Counting almost fixes it

The next idea is to number the checks, and to ignore an answer when a newer check has started. NotForm 3 did this. It handles the demo above, and it still has a hole.

A good form does not check on every key. It waits until you leave the box. So this can happen:

1. You type `ada` and leave the box. Check 1 starts.
2. You go back and add a `2`. You are still typing, so no check starts.
3. The answer to check 1 arrives. No newer check exists, so the form believes it.

The box says `ada2`, the message says it is taken, and the counter saw nothing wrong.

## Watch the value

The mistake is to compare checks with checks. An answer is about a value, so what matters is whether that value is still there.

NotForm 4 does that. When the value changes, every answer about the old one is worthless from that moment, whether a new check has started or not. When it arrives, it is thrown away.

A submit goes one step further. If you change something while it is checking, it checks again, so `onSubmit` never gets a value that did not pass.

You write none of this. An async rule in your schema is enough:

```ts nocheck
username: z.string().refine(async (name) => !(await isTaken(name)), 'That username is taken.')
```

For a real form, you also want to ask once per name and to say that you are checking. [Check a value on your server while someone types](/docs/guides/async-checks) builds the whole thing.
