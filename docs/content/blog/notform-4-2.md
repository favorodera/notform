---
title: "NotForm 4.2: the clear button that worked once"
description: Values are copied when you set them, one component shows every error, and the docs are new.
date: 2026-12-27
authors: [favorodera]
---

This button empties an address. It works the first time you press it, and never again:

```ts nocheck
const empty = { city: '', street: '' }

function clear() {
  form.setValue('address', empty)
}
```

The form did not copy `empty`. It kept it. So when someone typed a new city, the city went into `empty` as well, and the next press "cleared" the address to what was already there.

A "same as shipping" button had the same problem. Billing and shipping became one object, and a change to one changed both.

In 4.2, `form.setValue()` and `field.model` store a copy. Your objects stay yours.

## One component for every error

`<FieldError>` showed the error of a field. For an error of the whole form, such as "Leave an email or a phone number", you had to filter the list yourself. Now you say which one you want:

```vue-html nocheck
<ErrorMessage :errors="form" level="form" />
<ErrorMessage :errors="field" />
```

It is the same component with a better name, because it is no longer only for fields. `FieldError` still works, and goes away in version 5. [Errors of the whole form](/docs/learn/errors#errors-of-the-whole-form) has one to try.

## The browser stays quiet

With `type="email"` or `required` on an input, the browser could stop a submit and show its own bubble before your schema ran. `<Form>` now turns that off. If you want it back, pass `:novalidate="false"`.

## Fixed along the way

- A slow check lost its error when someone typed in another field. It now runs again with the latest values.
- Leaving a page during a submit could still call `onSubmit`. It no longer does.
- In Nuxt, a `Form` or `useForm` of your own was replaced by ours. Yours now wins, and [an alias](/docs/reference/nuxt-module#aliases) gives you both.

## A skill in the package

Both packages now carry a skill that tells a coding assistant which pages to read and which mistakes to avoid. With pnpm 12.11 or later, run `pnpm approve` once to add it. There are [other ways](/docs/ai/docs-for-ai-tools#agent-skill) too.

## New docs

The old docs explained the same thing in three places, and sometimes the three did not agree. So I started again with an empty folder.

Each topic now has one page. The examples run in the page, and the code beside a form is the file that is running, not a copy of it. If a change breaks an example, it breaks the build.

There are also guides for moving [from VeeValidate](/docs/migrate/vee-validate) and [from NotForm 3](/docs/migrate/notform-3).

## Before you update

Two things can behave differently:

- **You relied on the browser's checks.** Add `:novalidate="false"`, or put the rule in your schema.
- **You changed an object after giving it to the form.** The form no longer sees that. Change `form.values` instead.

Something missing or wrong? [Open an issue](https://github.com/favorodera/notform/issues).
