---
title: Bind every native input
description: The select, the checkbox, the radio group, the number, the date and the file, each bound to a field.
---

Most inputs take the same two bindings as a text input: `v-model` for the value, and `field.events` for [when to check](/docs/learn/validation). The number and the file need one thing more.

All of them in one form:

<Example name="inputs">
<include cwd>examples/inputs.vue</include>
</Example>

| Input | The field holds | Binding |
| --- | --- | --- |
| Text, email, password, textarea | `string` | The usual two |
| Select | The `value` of the option | The usual two |
| Radio group | The `value` of the choice | The usual two, on each radio |
| One checkbox | `boolean` | The usual two |
| Several checkboxes | An array of their `value`s | The usual two, on each checkbox |
| Date, time | An ISO string, such as `2026-12-31` | The usual two |
| Number | `number` | `v-model.number` |
| File | `File` | [By hand](#a-file) |

## Text

<include cwd>examples/inputs.vue#textarea</include>

## A select

Start with `''` and a disabled first option, so nothing is picked for people.

<include cwd>examples/inputs.vue#select</include>

## A radio group

Every radio binds the same field. `field.path` as the `name` makes them one group for the arrow keys.

<include cwd>examples/inputs.vue#radio</include>

## Checkboxes

One checkbox is a `boolean`. "Must be checked" is a rule for the schema.

<include cwd>examples/inputs.vue#checkbox</include>

Several checkboxes with a `value` fill an array. Start with `[]`, or Vue treats the field as a boolean.

<include cwd>examples/inputs.vue#checkboxes</include>

## A number

An input holds text, even with `type="number"`. The `.number` modifier turns it into a number.

An empty box still gives `''`, and the schema refuses it with the message you gave `z.number()`.

<include cwd>examples/inputs.vue#number</include>

## A date

The browser shows the date the local way and gives you an ISO string. Check it with `z.iso.date()`, and compare dates as text: ISO dates sort in order.

<include cwd>examples/inputs.vue#date</include>

## A file

A file input has no `v-model`. Take the file from the event, write it to the field, then report the change:

<include cwd lang="ts">examples/inputs.vue#file</include>

<include cwd>examples/inputs.vue#file-input</include>

The `key` empties the input on a [reset](/docs/learn/submit#start-over). `accept` only filters the file picker, so check the type and the size in the schema too.

For several files, set `multiple` and write `[...input.files]` to an array.

## Next

- [Make a form accessible](/docs/guides/accessible-forms)
- [Bind any component](/docs/ui-libraries/any-component), for a control that is not a native input
