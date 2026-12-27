---
title: shadcn-vue
description: Bind the components of shadcn-vue, and use its Field for the label and the error.
---

[shadcn-vue](https://www.shadcn-vue.com) copies its components into your project. Its `Field` family lays out the label and the error, and works well with NotForm's fields.

<Example name="shadcn-vue" styles="own">
<include cwd>examples/shadcn-vue.vue</include>
</Example>

Your copies of the components can differ from the ones used here, so look at your own files if a binding does not fit.

## Set up

Add the components your form needs:

```npm
npx shadcn-vue@latest add field input select checkbox button
```

Both libraries have a `Field`. This page calls NotForm's `NotField`, and shows errors with the `FieldError` of shadcn-vue:

```ts nocheck
import { Form, Field as NotField, useForm } from 'notform'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
```

In Nuxt, [set an alias](/docs/reference/nuxt-module#aliases) for `Field` and `FieldError` instead.

## A text input

<include cwd>examples/shadcn-vue.vue#text</include>

- `Input` passes on the [native events](/docs/ui-libraries/any-component#native-events).
- `FieldError` takes the whole list of errors, and shows nothing when it is empty.
- `data-invalid` on `Field` colours the label. `aria-invalid` on the input colours the input, and tells screen readers.
- Nothing connects the label for you. Use `field.path` for `id` and `for`.

## Every control

| Control | Changed | Left |
| --- | --- | --- |
| `Input`, `Textarea` | `v-bind="field.events"` | The same |
| `Select` | `onChange` | `@blur` on `SelectTrigger` |
| `Checkbox`, `Switch` | `onChange` | `@blur` |
| `RadioGroup` | `onChange` | [`@focusout`](/docs/ui-libraries/any-component#controls-with-several-parts) |
| `NumberField` | `onChange` | `@blur` on `NumberFieldInput` |
| `Calendar` in a `Popover` | [Convert the value](#a-date-picker) | `@blur` on the button |

The `id` and `aria-invalid` go on the part that takes the focus. For a select, that is the trigger:

<include cwd>examples/shadcn-vue.vue#select</include>

## Several checkboxes

There is no group for checkboxes. Bind each one to whether its value is in the array, and build a new array when it changes:

<include cwd lang="ts">examples/shadcn-vue.vue#toggle</include>

<include cwd>examples/shadcn-vue.vue#checkboxes</include>

## A date picker

`Calendar` works with a `DateValue` of `@internationalized/date`. The form keeps the text:

<include cwd>examples/shadcn-vue.vue#date</include>
