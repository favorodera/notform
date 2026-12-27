---
title: Quick start for Nuxt
description: Add the NotForm module to a Nuxt app and build a form without a single import.
---

You need Nuxt 4.

## 1. Install

```npm
npm install @notform/nuxt zod
```

The module brings `notform` with it.

## 2. Add the module

```ts title="nuxt.config.ts" nocheck
export default defineNuxtConfig({
  modules: [ '@notform/nuxt' ],
})
```

[`useForm`](/docs/reference/use-form) and the four [components](/docs/reference/components) now work in every page and component. If your app already uses one of these names, [give NotForm's another one](/docs/reference/nuxt-module#aliases).

## 3. Build a page

```vue title="app/pages/newsletter.vue" nocheck
<script setup lang="ts">
import { z } from 'zod'

const form = useForm({
  initialValues: { email: '' },
  async onSubmit(data) {
    await $fetch('/api/subscribers', { body: data, method: 'POST' })
  },
  schema: z.object({
    email: z.email('Enter a valid email.'),
  }),
})
</script>

<template>
  <Form
    :form="form"
    novalidate
  >
    <Field
      v-slot="{ field }"
      :field="form.field('email')"
    >
      <label>
        Email
        <input
          v-model="field.model"
          v-bind="field.events"
          type="email"
        >
      </label>

      <FieldError :errors="field" />
    </Field>

    <button
      type="submit"
      :disabled="form.isSubmitting"
    >
      Subscribe
    </button>
  </Form>
</template>
```

## 4. Check it again on the server

A schema is plain code, so the same one can guard the API route. Move it to `shared/`, import it in the page as well, and the two cannot disagree.

```ts title="shared/subscriber.ts" nocheck
import { z } from 'zod'

export const subscriberSchema = z.object({
  email: z.email('Enter a valid email.'),
})
```

```ts title="server/api/subscribers.post.ts" nocheck
import { subscriberSchema } from '#shared/subscriber'

export default defineEventHandler(async (event) => {
  const result = await readValidatedBody(event, subscriberSchema.safeParse)

  if (!result.success) {
    throw createError({ statusCode: 422 })
  }

  return result.data
})
```

## Next

- [The schema and the values](/docs/learn/schema) is where Learn begins.
- [Show errors from your server](/docs/guides/server-errors) puts the answer of that route on the right field.
