---
title: Test a form
description: Fill in the inputs, submit, and look at what a person would see.
---

This test covers the [quick start form](/docs/get-started/vue): it shows errors when it is empty, and sends the data when it is right. It uses [Vitest](https://vitest.dev) and [Vue Test Utils](https://test-utils.vuejs.org).

<include cwd meta='title="sign-up.test.ts"'>examples/snippets/sign-up.test.ts</include>

## 1. Install the tools

```npm
npm install -D vitest @vue/test-utils happy-dom
```

The comment on the first line gives this file a DOM.

## 2. Act like a person

- `setValue()` writes to the input and fires its event.
- `trigger('blur')` leaves it. A field that is only typed in [stays quiet](/docs/learn/validation), so a test for a message on one field needs it.
- `trigger('submit')` on the form submits it.

## 3. Wait for the check

Every check is async, even when the schema is not. `await flushPromises()` before you look at the page.

With a `debounce`, the check waits on a timer. Use `vi.useFakeTimers()` and `vi.advanceTimersByTimeAsync(300)`, or `trigger('blur')`, which does not wait.

## 4. Test the rules without a form

A schema is a plain function of its input. Test complicated rules on the schema itself, and keep the form tests for what the page does.
