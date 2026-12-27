---
title: Move from NotForm 3
description: Version 4 has new names, and fields that you pass instead of paths that are looked up.
---

In version 3, a field had a `path` and found its form by itself. In version 4 you ask the form for the field and pass it on. That is what lets TypeScript check the path and the type of the value.

## 1. New names

| Version 3 | Version 4 |
| --- | --- |
| `useNotForm` | [`useForm`](/docs/reference/use-form) |
| `NotForm` | [`Form`](/docs/reference/components#Form) |
| `NotField` | [`Field`](/docs/reference/components#Field) |
| `NotArrayField` | [`ArrayField`](/docs/reference/components#ArrayField) |
| `NotMessage` | [`ErrorMessage`](/docs/reference/components#ErrorMessage) |
| The package `notform-nuxt` | `@notform/nuxt` |

The options of `useNotForm` are the same in `useForm`.

## 2. Pass the field

<Tabs :items="['Version 3', 'Version 4']" label="Version">
<Tab value="Version 3">

```vue-html nocheck
<NotField v-slot="{ events, path }" path="email">
  <input :id="path" v-model="form.values.email" v-bind="events">
  <NotMessage path="email" />
</NotField>
```

</Tab>
<Tab value="Version 4">

```vue-html nocheck
<Field v-slot="{ field }" :field="form.field('email')">
  <input :id="field.path" v-model="field.model" v-bind="field.events">
  <ErrorMessage :errors="field" />
</Field>
```

</Tab>
</Tabs>

The slot has one prop, `field`, with everything on it. `form` is no longer provided to the components inside `<Form>`, so [pass it](/docs/guides/split-a-form) where you need it.

## 3. Move the settings

`validateOn`, `validationMode` and `debounce` were props. They are the second argument of `form.field()` now, and the events lost their "on":

```ts nocheck
// Version 3: <NotField path="email" :debounce="300" :validate-on="{ onInput: true }">
const email = form.field('email', { debounce: 300, validateOn: { input: true } })
```

There is no `onMount` any more. Call `form.validate()` in Vue's `onMounted` if a form has to open with its errors.

## 4. Lists

The methods have the same names. Use `item.id` as the `key`, where it was `item.key`, and take fields from the item instead of writing the index into a path:

```vue-html nocheck
<ArrayField v-slot="{ arrayField }" :array-field="form.arrayField('guests')">
  <Field v-for="item in arrayField.items" :key="item.id" v-slot="{ field }" :field="item.field('name')">
    <input v-model="field.model" v-bind="field.events">
  </Field>
</ArrayField>
```

`itemSchema` is gone. The type of a row comes from the schema of the form.

## 5. What left the form

| Version 3 | Version 4 |
| --- | --- |
| `form.getFieldErrors('email')` | `form.field('email').errors` |
| `form.validateField('email')` | `form.field('email').validate()` |

## Check your work

Run your type checker. A path that is wrong and a prop that is gone are both type errors now.
