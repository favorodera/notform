---
title: "NotForm 4: pass the field, not its name"
description: One change runs through the whole version, and it moves a silent bug from the page to your editor.
date: 2026-11-09
authors: [favorodera]
---

Can you see what is wrong with this field?

```vue-html nocheck
<NotField v-slot="{ events }" path="emial">
  <input v-model="form.values.email" v-bind="events">
  <NotMessage path="email" />
</NotField>
```

The path says `emial`. This is NotForm 3, and nothing complains. The input works and the form submits. But leaving the box checks a field that does not exist, so nobody hears that their address is wrong until they press the button.

TypeScript could not help. A field got its name as text and found its form while the page was running, so the type of `path` had to accept any text.

## Ask the form

In version 4 the form hands you the field, and you pass that on:

```vue-html nocheck
<Field v-slot="{ field }" :field="form.field('email')">
  <input v-model="field.model" v-bind="field.events">
  <FieldError :errors="field" />
</Field>
```

The form knows its schema, so `form.field('emial')` is a type error. `field.model` has the type that the schema gives it. And the name is written once instead of three times, so there is no second one to get wrong.

## What a field can do now

A field used to be a place in a template. Now it is a value, and you can do with it what you do with any other value.

**Make it in the script.** Its settings sit beside the schema, not in the markup:

```ts nocheck
const username = form.field('username', { debounce: 400, validateOn: { input: true } })
```

**Give it to a component.** A text field of your own takes one prop and never hears about the form:

```vue-html nocheck
<TextField label="Email" :field="form.field('email')" />
```

**Get it from a row.** In a list you ask the row for its fields, and never build a path like `guests.2.name` by hand:

```vue-html nocheck
<Field v-slot="{ field }" :field="guest.field('name')">
```

Move the row, and its fields and errors go with it. The [page about lists](/docs/learn/lists) has one to try.

## The names lost their "Not"

`useNotForm` is `useForm`, `NotField` is `Field`, and `NotMessage` is `FieldError`. The Nuxt module is now `@notform/nuxt`. If a name is taken in your app, [give ours another one](/docs/reference/nuxt-module#aliases).

## What it costs

You have to touch every form. The old names are gone, and no layer keeps them alive.

The type checker does show you the way. Each old name and each wrong path is an error, including the ones that were broken before you started. [Move from NotForm 3](/docs/migrate/notform-3) goes through it step by step.
