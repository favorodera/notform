---
title: Nuxt UI
description: Bind the inputs of Nuxt UI, and let UFormField show the errors.
---

[Nuxt UI](https://ui.nuxt.com) has a `UFormField` that lays out the label, the input and the error. NotForm tells it what the error is.

<Example name="nuxt-ui" styles="framed">
<include cwd>examples/nuxt-ui/src/app.vue</include>
</Example>

## Set up

Follow the [installation of Nuxt UI](https://ui.nuxt.com/docs/getting-started/installation/nuxt), then add both modules:

```ts title="nuxt.config.ts" nocheck
export default defineNuxtConfig({
  modules: [ '@nuxt/ui', '@notform/nuxt' ],
})
```

Use NotForm's `<Form>`, not `<UForm>`: [a form has one owner](/docs/ui-libraries/any-component#one-owner).

## A text input

<include cwd>examples/nuxt-ui/src/app.vue#text</include>

`UFormField` connects the label and the error to the input, so there is no `id` or `aria-invalid` to write. `UInput` reports typing with `update:model-value`, which is why it calls `onInput`.

## Every control

| Control | Changed | Left |
| --- | --- | --- |
| `UInput`, `UTextarea` | `onInput`, and `onChange` on `@change` | `@blur` |
| `USelect`, `UInputNumber`, `UCheckbox`, `USwitch` | `onChange` | `@blur` |
| `UCheckboxGroup`, `URadioGroup` | `onChange` | [`@focusout`](#groups) |
| `UInputDate`, `UInputTime` | [Convert the value](#dates) | `@blur` |
| `UFileUpload` | `onChange` | Nothing to bind |

They all use [value events](/docs/ui-libraries/any-component#value-events). A select, for example:

<include cwd>examples/nuxt-ui/src/app.vue#select</include>

## Dates

`UInputDate` works with a `DateValue`. Turn the text into one on the way in, and back on the way out:

<include cwd>examples/nuxt-ui/src/app.vue#date</include>

`parseDate` comes from `@internationalized/date`. For `UInputTime`, use `parseTime`. Unlike the groups below, both report one `blur` for the whole input.

## Groups

`UCheckboxGroup` and `URadioGroup` do not report a `blur`. `onGroupBlur` is the [function for controls with several parts](/docs/ui-libraries/any-component#controls-with-several-parts):

<include cwd>examples/nuxt-ui/src/app.vue#group</include>

## Files

`UFileUpload` has a `v-model`, and it empties itself on a reset:

<include cwd>examples/nuxt-ui/src/app.vue#file</include>
