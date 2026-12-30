---
title: Reka UI
description: Bind the unstyled controls of Reka UI, and know which part of each one takes the focus.
---

[Reka UI](https://reka-ui.com) gives you controls with the right behaviour and no styles. Each one is made of parts, so the question is which part gets which binding.

<Example name="reka-ui">
<include cwd>examples/reka-ui.vue</include>
</Example>

Reka UI has a `FormRoot` and a `FieldRoot` that check fields themselves. This form uses neither: [a form has one owner](/docs/ui-libraries/any-component#one-owner).

```npm
npm install reka-ui @internationalized/date @lucide/vue
```

You need `@internationalized/date` only for dates and times, and `@lucide/vue` only for the arrow of the select.

## Every control

| Control | Changed, on the root | Left |
| --- | --- | --- |
| `NumberFieldRoot` | `onChange` | `@blur` on `NumberFieldInput` |
| `SelectRoot` | `onChange` | `@blur` on `SelectTrigger` |
| `CheckboxRoot`, `SwitchRoot` | `onChange` | `@blur` on the root |
| `RadioGroupRoot`, `CheckboxGroupRoot` | `onChange` | [`@focusout`](/docs/ui-libraries/any-component#controls-with-several-parts) on the root |
| `DateFieldRoot`, `TimeFieldRoot` | [By hand](/docs/ui-libraries/any-component#by-hand) | `@focusout` on the root |

Put `aria-invalid` on the part that takes the focus, too.

## A select

<include cwd>examples/reka-ui.vue#select</include>

## A number

The `id` goes on the root, which hands it to the input.

<include cwd>examples/reka-ui.vue#number</include>

## Groups

The root takes the value and both handlers. The items only need a value and a label.

<include cwd>examples/reka-ui.vue#radio</include>

## A switch

A `<label>` around the switch names it, because it is a `<button>` underneath. The same goes for a checkbox.

<include cwd>examples/reka-ui.vue#switch</include>
