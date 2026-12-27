---
title: Split a form into components
description: Write the label, the input and the error once, and move a group of fields into its own file.
---

At the end, a form reads like this, and each text field has its label, its error and its accessibility in one place.

<Example name="checkout">
<include cwd>examples/checkout.vue</include>
</Example>

It builds on [fields](/docs/learn/fields).

## One field

A component for text takes a [`FieldInstance<string>`](/docs/reference/fields#FieldInstance). TypeScript then refuses a field that holds something else.

<include cwd meta='title="text-field.vue"'>examples/text-field.vue</include>

- `inheritAttrs: false` and `$attrs` pass `type`, `autocomplete` and the rest to the input.
- The parent makes the field and passes it, so the same component works for `email`, for `address.city`, and for [a row of a list](/docs/learn/lists).

`v-model="props.field.model"` writes to the form, not to the prop. A lint rule such as `vue/no-mutating-props` cannot see the difference, so turn it off for this file.

## A part of the form

A section takes the whole form. [`UseFormInstance`](/docs/reference/use-form#UseFormInstance) is its type.

<include cwd meta='title="address-fields.vue"'>examples/address-fields.vue</include>

Keep the schema in its own file, so that both components can import its type:

<include cwd meta='title="checkout-schema.ts"'>examples/checkout-schema.ts</include>

## Pass the form, or provide it?

Pass it as a prop. It is typed, and you see where it comes from. Several levels down, use `provide` and `inject` with a typed key. NotForm does not provide the form by itself.
