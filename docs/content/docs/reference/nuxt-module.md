---
title: Nuxt module
description: What @notform/nuxt adds to your app, and how to rename it.
---

`@notform/nuxt` makes these names available without an import: `useForm`, `Form`, `Field`, `ArrayField` and `ErrorMessage`. They are the ones from `notform`, unchanged. `FieldError`, the old name of `ErrorMessage`, is there too.

Types are not global. Import them from the module, so `notform` does not have to be in your `package.json`:

```ts nocheck
import type { FieldInstance, UseFormInstance } from '@notform/nuxt'
```

## aliases [#aliases]

Gives a name of the module another one in your app. The names you do not list stay as they are.

```ts title="nuxt.config.ts" nocheck
export default defineNuxtConfig({
  modules: [ '@notform/nuxt' ],
  notform: {
    aliases: {
      Field: 'NotField',
      FieldError: 'NotFieldError',
    },
  },
})
```

You need this when another module has a component of the same name, such as the `Field` of shadcn-vue.

A component or a composable **in your own app** with one of these names wins over the module's, without a warning. If you want both, set an alias.

`ModuleOptions` is the type of the `notform` key.

Learn: [names that clash](/docs/ui-libraries/any-component#names-that-clash)
