---
title: Quick start for Vue
description: Install NotForm and build a sign-up form that checks what people type.
---

You need Vue 3.5 or newer. In a Nuxt app, take the [Nuxt quick start](/docs/get-started/nuxt) instead.

## 1. Install

NotForm needs a schema library beside it. This page uses Zod. [Valibot and ArkType work the same way](/docs/learn/schema#pick-a-schema-library).

```npm
npm install notform zod
```

## 2. Describe the form

Call [`useForm`](/docs/reference/use-form) with a schema, the values to start with, and what to do with valid data.

<include cwd meta='title="sign-up.vue"'>examples/sign-up.vue{1,16}</include>

`api` stands for your own code. Anything that takes the data works, such as `fetch`.

## 3. Bind the inputs

[`<Form>`](/docs/reference/components#Form) renders the `<form>`. [`<Field>`](/docs/reference/components#Field) hands you one field to bind, and [`<ErrorMessage>`](/docs/reference/components#ErrorMessage) shows its message.

<include cwd meta='title="sign-up.vue"'>examples/sign-up.vue{18,}</include>

## 4. Try it

Press the button while the form is empty, then fix the fields. The request at the bottom appears once the data is valid.

<Example name="sign-up">
<include cwd>examples/sign-up.vue</include>
</Example>

## Next

- [The schema and the values](/docs/learn/schema) is where Learn begins.
- [Bind every native input](/docs/guides/native-inputs) has the select, the checkbox and the file.
