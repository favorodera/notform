---
title: Quick start
description: Build a working sign-up form, from the schema to the submit.
---

This page is a sample that shows the design. The real text comes after you approve the look.

## Install

```npm
npm install notform zod
```

## Describe the form

The schema holds every rule. Read [the source](https://github.com/favorodera/notform) for the types.

```vue title="src/signup.vue"
<script setup lang="ts">
import { Field, FieldError, Form, useForm } from 'notform'
import { z } from 'zod'

const form = useForm({
  initialValues: { email: '' },
  onSubmit: (data) => save(data.email),
  schema: z.object({
    email: z.email('Enter a valid email.'), // [!code highlight]
  }),
})
</script>

<template>
  <Form :form="form">
    <Field
      v-slot="{ field }"
      :field="form.field('email')"
    >
      <input
        v-model="field.model"
        v-bind="field.events"
      >

      <FieldError :errors="field" />
    </Field>
  </Form>
</template>
```

<Callout title="Buttons submit by default">

A `<button>` inside `<Form>` submits it. Give every other button `type="button"`.

</Callout>

### When a field validates

| Event | On by default | Runs |
| --- | --- | --- |
| `blur` | Yes | When the reader leaves the field |
| `change` | Yes | When the browser reports a change |
| `input` | No | On every key |

- A field that already shows an error checks itself on every key.
- Turn events on or off in `form.field('email', config)`.

## Pick a schema library

<Tabs :items="['Zod', 'Valibot']" label="Schema library">
<Tab value="Zod">

```ts
const schema = z.object({ email: z.email() })
```

</Tab>
<Tab value="Valibot">

```ts
const schema = v.object({ email: v.pipe(v.string(), v.email()) })
```

</Tab>
</Tabs>

<Callout type="warn" title="Careful with Date values">

Text sits in the same block as its warning, in the warning pair.

</Callout>

<Callout type="error" title="Do not change the values yourself">

Errors use the destructive pair.

</Callout>

<Callout type="success" title="The form is valid">

Finished steps use the success pair.

</Callout>

## Questions

<Accordions>
<Accordion title="Does it render inputs?">

No. It renders a `<form>` and your markup.

</Accordion>
<Accordion title="Does it work without a schema?">

No. The schema is where the rules live.

</Accordion>
</Accordions>

> A quotation keeps the same type as the text around it.

<Cards>
<Card title="Introduction" href="/docs">

What NotForm does, and what it leaves to you.

</Card>
<Card title="Releases" href="/releases">

Every release and what changed in it.

</Card>
</Cards>
