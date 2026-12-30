---
name: notform
description: 'Use when building, debugging, reviewing, or migrating forms with NotForm (the notform package for Vue or @notform/nuxt for Nuxt), including useForm, Form, Field, ArrayField, ErrorMessage (formerly FieldError), form.field() and form.arrayField(), and when connecting NotForm to Nuxt UI, ShadcnVue, Reka UI, or another component library, including date pickers, file uploads, and checkbox or radio groups. Routes the agent to the right NotForm documentation pages before it writes code, instead of answering from memory.'
user-invocable: true
---

# NotForm

NotForm's API is small but specific, and its names (`Field`, `useForm`, `form.field()`) are easy to confuse with other form libraries. This skill does not describe the API. It tells you which documentation to read for the task in front of you. Read the pages, then write the code.

Docs: `https://notform.favorodera.dev`

## Procedure

1. **Identify the stack and version.** Check `package.json` for `notform` (Vue) or `@notform/nuxt` (Nuxt), and note the version. In Nuxt, `useForm` and the components are auto-imported. Import types from `@notform/nuxt`; you do not need to add `notform` directly.
2. **Handle v3 first.** If the project is on `notform` 3.x, or uses `useNotForm`, `NotForm`, `NotField`, `NotArrayField`, or `NotMessage`, read `migrate/notform-3` before anything else. The docs describe v4.
3. **Read the index.** Fetch `https://notform.favorodera.dev/llms.txt` to see which pages exist.
4. **Load only the pages the task needs** (table below). Fetch a page as Markdown with `https://notform.favorodera.dev/docs/<section>/<page>.md`. Fetch `https://notform.favorodera.dev/llms-full.txt` only when a task spans many sections or you cannot fetch several pages.
5. **Write code from those pages.** If a behavior or option is not documented, say so. Do not invent NotForm options, props, or methods.
6. **Say which pages you used,** so the user can check your work.

## Choose pages by task

Sections are `get-started`, `learn`, `guides`, `ui-libraries`, `reference`, `migrate`, and `ai`.

| Task | Read (`<section>/<page>`) |
| --- | --- |
| New form in Vue | `get-started/vue` |
| New form in Nuxt, renaming auto-imports, type imports | `get-started/nuxt`, `reference/nuxt-module` |
| Schema, input vs output, starting values, what a value can be, a schema that changes | `learn/schema` |
| Paths, binding, reading or writing a value from code | `learn/fields` |
| When errors appear, debounce, validation config, stale async results | `learn/validation` |
| Showing or adding errors, form-level errors | `learn/errors` |
| Submit, reset, buttons | `learn/submit` |
| Form flags such as `isDirty` and `isValid` | `learn/form-state` |
| Repeatable or nested lists | `learn/lists` |
| Native inputs (checkbox, radio, select, number, date, file) | `guides/native-inputs` |
| Accessible markup, focus after a failed submit | `guides/accessible-forms` |
| Errors returned by an API | `guides/server-errors` |
| Async checks such as availability | `guides/async-checks` |
| Confirm password, conditional fields | `guides/related-fields` |
| Editing saved data, unsaved-changes guard | `guides/saved-data` |
| Multi-step wizard | `guides/steps` |
| Reusable field component, passing a form to a child, typing props | `guides/split-a-form`, `reference/types` |
| Tests | `guides/test-a-form` |
| Custom component, or a library not listed below | `ui-libraries/any-component` |
| Nuxt UI, shadcn-vue, Reka UI, ui-sdk | `ui-libraries/any-component`, then `ui-libraries/nuxt-ui`, `ui-libraries/shadcn-vue`, `ui-libraries/reka-ui`, or `ui-libraries/ui-sdk` |
| Exact contract of a function, component or type | `reference/use-form`, `reference/components`, `reference/fields`, `reference/types` |
| Something misbehaves | `guides/troubleshooting` |
| Migrating from VeeValidate or NotForm v3 | `migrate/vee-validate`, `migrate/notform-3` |

For a task that touches several rows, read each row's pages. For example, "a registration form with a repeatable phone list and API errors" needs the quick start, lists, and server errors.

`ui-libraries/any-component` defines the three bindings (native events, value events, by hand), how to convert date values, and how to report blur on grouped controls. Each library page then says which binding each control takes. Use the binding the page assigns, not a guess.

## Rules that are easy to break

The pages explain each of these. Check them before you finish.

- Create fields with `form.field(path)` and `form.arrayField(path)` and pass the instance to `Field` or `ArrayField`. `Form` provides no context, and `Field` has no `path` prop.
- Bind `field.model` and spread `field.events`, with `v-model` first. A control that emits only `update:modelValue` needs explicit handlers instead.
- Schema **input** is what users edit (`form.values`). Schema **output** is what `onSubmit` receives.
- Give `initialValues` for every bound field.
- Array items: key by `item.id`, and change the array only through its methods.
- `field.model` writes and `form.setValue` do not validate.
- Field config is read once, on the first `form.field(path, config)` call for that path.
- Show field errors with `<ErrorMessage :errors="field" />`, which renders the first message, and form-level errors with `<ErrorMessage :errors="form" level="form" />`. `FieldError` is its deprecated name; versions up to 4.1.3 have only that name and no `level`. A component library that renders its own error text takes the messages from `field.errors`.
- NotForm must be the only owner of a form's state. Do not combine it with another form library, or with a component library's own form validation (`UForm`, `v-form` and `rules`, or Reka UI's `FormRoot` and the validation props of `FieldRoot`), on the same form.
- A control that holds an object, such as a `DateValue`, needs converting to and from the schema's value at the boundary. Assign `field.model` first, then call `field.events.onChange()`.
- A group of focusable parts (checkbox group, radio group, segmented date field) reports blur once, on `focusout`, after focus has left the group. `@blur` on the group's root never fires.
- A file input uses the manual pattern, and a native one is keyed by `form.resetCount` so a reset clears it.
- Libraries that export `Field`, `FieldError` or `ErrorMessage` collide with NotForm's. Rename on import, or use `notform.aliases` in Nuxt.
- Controls without a visible label, such as array items, need an `aria-label`. Buttons inside `Form` submit by default so give non-submit/reset buttons `type="button"` so they don't submit the form. Give submit buttons `type="submit"` and reset buttons `type="reset"`
- Import only from the public package exports for the current stack. Do not use internal modules.
- In Nuxt, import types from `@notform/nuxt`; the module re-exports the public `notform` types.

## When sources disagree

- If the installed package or its types differ from the published docs, trust the installed package's public exports and tell the user about the mismatch.
- If you cannot fetch the docs, say so and ask the user for the pages the task needs. Do not fall back to memory.
- Do not copy documentation prose into application code, and do not write new documentation unless the user asks for it.