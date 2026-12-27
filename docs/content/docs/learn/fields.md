---
title: Fields and paths
description: A field ties one input to one value of the form, and knows whether that value was touched, changed or refused.
---

An input needs more than its value. It has to know when someone left it, whether the value is wrong, and which message to show. Written by hand, that is three or four variables for each input.

A **field** is those variables for one value. Ask the form for it with `form.field()`.

## Paths

A **path** says which value you mean. It is the keys on the way to the value, joined with dots.

| Path | Value |
| --- | --- |
| `email` | `form.values.email` |
| `address.city` | `form.values.address.city` |
| `guests.0.name` | `form.values.guests[0].name` |

Paths come from the [input of the schema](/docs/learn/schema#what-goes-in-and-what-comes-out), so your editor completes them and a typo is a type error.

For the rows of a list, take the [items of the list](/docs/learn/lists) instead of writing the number yourself.

## Bind an input

A field has two parts to bind:

- `field.model` is the value. Read it, assign to it, or give it to `v-model`.
- `field.events` holds the handlers for `blur`, `change` and `input`. They tell the form when to [check the field](/docs/learn/validation).

<include cwd>examples/sign-up.vue{23,38}</include>

[`<Field>`](/docs/reference/components#Field) adds no element to the page. It gives the field a short name in the template, and nothing else, so you can also call `form.field()` in the script and bind the result directly.

Put `v-model` before `v-bind="field.events"`. The value has to arrive before the event that checks it.

## What a field knows

Type in the box, clear it, and leave it.

<Example name="field-state">
<include cwd>examples/field-state.vue</include>
</Example>

- `isTouched` turns true when someone leaves the field, and for every field once the form is submitted.
- `isDirty` is true while the value differs from its [starting value](/docs/learn/schema#starting-values). Type the old value again and it is false.
- `isValid` is true while the field has no error. See [what that does not tell you](/docs/learn/form-state#valid-means-no-errors-yet).
- `path` is unique in the form, which makes it a good `id` for the input. `field.id` is a symbol for a `key` in a `v-for`, not for HTML.

The [reference](/docs/reference/fields#FieldInstance) lists the rest.

## One field for each path

`form.field('email')` makes the field the first time, and returns the same one after that. That is why you can call it in a template, which runs often, and the field still remembers that it was touched.

It has one consequence. The [settings of a field](/docs/learn/validation#change-when-a-field-is-checked) count only in the call that makes it. If a field has settings, make it once in the script and use that variable in the template.

## Change a value from code

`form.values` is a reactive object. Write to it as you would to any other.

<include cwd>examples/snippets/learn.ts#set-value</include>

## A field that is not on the page

Values live in the form, not in the input. Hide an input with `v-if` and its value stays, and it is still checked and submitted. The [guide on related fields](/docs/guides/related-fields#ask-for-a-field-only-when-it-matters) shows how to leave it out.
