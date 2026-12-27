---
title: New docs, written from scratch
description: Every page is new, every example runs, and your assistant can read them too.
date: 2026-12-26
authors: [favorodera]
---

The old docs explained the same thing in three places, and sometimes the three did not agree. So I started again with an empty folder.

## One place for each thing

[Learn](/docs/learn/schema) explains how a form works, one idea at a time, in an order you can read from start to end. The [guides](/docs/guides/native-inputs) each solve one task, such as [checking a username while someone types](/docs/guides/async-checks). The [reference](/docs/reference/use-form) lists what every function, component and type takes and returns. When a page needs something from another one, it links to it.

## Examples that run

Forms are hard to judge from code alone. The examples now run in the page. You can break the rules, move the rows, submit, and see the exact data that `onSubmit` gets.

The code beside a form is the file that is running, not a copy of it. It is type-checked with the library, so a change that breaks an example breaks the build.

## For your assistant

The docs have an [MCP server](/docs/ai/docs-for-ai-tools), and every page has a Markdown version.

## Moving to NotForm

There is a page for people [coming from VeeValidate](/docs/migrate/vee-validate), and one for those still [on NotForm 3](/docs/migrate/notform-3).

Something missing or wrong? [Open an issue](https://github.com/favorodera/notform/issues).
