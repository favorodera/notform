---
title: ui-sdk
description: Bind the unstyled controls of ui-sdk, and let its Field connect the label and the error.
---

[ui-sdk](https://ui-sdk.dev) gives you controls with the right behaviour and no styles. Its `Field` connects the label, the control and the error. NotForm tells it what the error is.

<Example name="ui-sdk">
<include cwd>examples/ui-sdk.vue</include>
</Example>

## Set up

```npm
npm install @ui-sdk/vue @ui-sdk/core @lucide/vue
```

You need `@lucide/vue` only for the arrow of the select.

Both libraries have a `Field`. This page calls NotForm's `NotField`, and shows errors with the `FieldError` of ui-sdk:

```ts nocheck
import { Field, FieldError, FieldLabel } from '@ui-sdk/vue/field'
import { Form, Field as NotField, useForm } from 'notform'
```

In Nuxt, [set an alias](/docs/reference/nuxt-module#aliases) for `Field` and `FieldError` instead.

## A text input

<include cwd>examples/ui-sdk.vue#text</include>

- Call `onInput` from `@update:value`. With `v-bind="field.events"`, NotForm would check the old text, and an error would stay while someone fixes it.
- `invalid` on `Field` shows the error, and sets `aria-invalid` on the control. There is no `id` or `for` to write.
- `match` tells `FieldError` that the message is yours, not the browser's.

## Every control

| Control | Changed | Left |
| --- | --- | --- |
| `Input`, `Textarea` | `onInput`, and `onChange` on `@change` | `@blur` |
| `NumberInput` | `onChange` | `@blur` on `NumberInputControl` |
| `Select` | [`onChange`](#a-select) | `@focusout` on the `Field` |
| `Checkbox`, `Switch` | `onChange` | `@blur` |
| `RadioGroup`, `CheckboxGroup` | `onChange` | `@focusout` |
| `DateInput` | `onChange` | `@focusout` |

`@focusout` calls `onGroupBlur`, the [function for controls with several parts](/docs/ui-libraries/any-component#controls-with-several-parts).

`Checkbox` and `Switch` have `v-model:checked`, and report a change with `@update:checked`. The others have `v-model:value` and `@update:value`.

Do not call `onChange` from `@value-change` or `@checked-change`. They run before the value is written, so NotForm would check the old one.

Give every control a starting value, even if it is `null`. One that starts with `undefined` still shows its old value after a [reset](/docs/learn/submit#start-over).

## A number

<include cwd>examples/ui-sdk.vue#number</include>

## A select

<include cwd>examples/ui-sdk.vue#select</include>

An empty select is `null` in ui-sdk, so start with `null`. With `''`, the placeholder does not show.

The schema `z.string().nullable().pipe(z.string('Pick a role.'))` lets the form begin with `null`, and still asks for a choice.

The focus moves into the list when it opens. `@blur` on `SelectTrigger` would check the field before anyone has chosen, so listen on the `Field` around both.

## Groups

`FieldLabel` names the group, and each item has a label of its own.

<include cwd>examples/ui-sdk.vue#radio</include>

## A date

`DateInput` works with a text such as `2026-12-31`, so there is nothing to convert.

<include cwd>examples/ui-sdk.vue#date</include>

## A switch

A `<label>` around the switch names it. The same goes for a checkbox.

<include cwd>examples/ui-sdk.vue#switch</include>
