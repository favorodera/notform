---
title: Split a long form into steps
description: One form with several pages. Each step is checked before the next one opens, and the data is sent at the end.
---

One form holds the data of all steps, so going back loses nothing. "Next" is a submit: the step has to be right before the next one opens.

<Example name="steps">
<include cwd>examples/steps.vue</include>
</Example>

It builds on [a schema that changes](/docs/learn/schema#a-schema-that-changes).

## 1. Write a schema for each step

Each step adds its rules to the ones before it. The last schema covers everything, and what it returns is the data you send.

The cast tells TypeScript to use the type of the last schema. That is the shape of the whole form, and the only one you send.

## 2. Let the submit decide

`onSubmit` runs when the current step is right. On the last step it sends the data. Before that, it opens the next one.

## 3. Go back without a check

"Back" is a `type="button"`, so it does not submit. People can go back from a step that is not finished.

## 4. Give each step a key

Two fields in the same place look like one element to Vue. The `key` keeps the browser from carrying the focus and the text of one input to the other.

## With more steps

- Put each step in a component, and [pass it the form](/docs/guides/split-a-form#a-part-of-the-form).
- To jump to any step, keep the highest step that was reached, and offer only those.
- A server error can belong to an earlier step. After `form.setError()`, set `step` to the one with that field, or nobody sees it.
