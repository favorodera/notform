---
name: notform
description: 'Use when building, debugging, reviewing, or migrating forms with NotForm (the notform package for Vue or @notform/nuxt for Nuxt), including useForm, Form, Field, ArrayField, FieldError, form.field() and form.arrayField(), and when connecting NotForm to Nuxt UI, ShadcnVue, Reka UI, or another component library, including date pickers, file uploads, and checkbox or radio groups. Routes the agent to the right NotForm documentation pages before it writes code, instead of answering from memory.'
user-invocable: true
---

# NotForm

NotForm's API is small but specific, and its names (`Field`, `useForm`, `form.field()`) are easy to confuse with other form libraries. This skill does not describe the API. It tells you which documentation to read for the task in front of you. Read the pages, then write the code.

Docs: `https://notform.favorodera.dev`

## Procedure

1. **Identify the stack and version.** Check `package.json` for `notform` (Vue) or `@notform/nuxt` (Nuxt), and note the version. In Nuxt, `useForm` and the components are auto-imported. Import types from `@notform/nuxt`; you do not need to add `notform` directly.
2. **Handle v3 first.** If the project is on `notform` 3.x, or uses `useNotForm`, `NotForm`, `NotField`, `NotArrayField`, or `NotMessage`, read `migrations/notform-v3` before anything else. The docs describe v4.
3. **Read the index.** Fetch `https://notform.favorodera.dev/llms.txt` to see which pages exist.
4. **Load only the pages the task needs** (table below). Fetch a page as Markdown with `https://notform.favorodera.dev/docs/<section>/<page>.md`. Fetch `https://notform.favorodera.dev/llms-full.txt` only when a task spans many sections or you cannot fetch several pages.
5. **Write code from those pages.** If a behavior or option is not documented, say so. Do not invent NotForm options, props, or methods.
6. **Say which pages you used,** so the user can check your work.

## Choose pages by task

Sections are `getting-started`, `guides`, `recipes`, `integrations`, `api`, `migrations`, and `ai`.

| Task | Read (`<section>/<page>`) |
| --- | --- |
| New form, setup | `getting-started/installation`, `getting-started/quickstart` |
| Nuxt setup, type imports, aliases, auto-import problems | `getting-started/nuxt-module` |
| How the pieces fit: schema, input vs output, initial values, paths, baseline | `getting-started/core-concepts` |
| Binding native inputs (checkbox, radio, select, number, file) | `guides/binding-inputs` |
| When errors appear, debounce, validation config, async rules, reactive schema | `guides/validation`, `api/field` |
| Rendering or adding errors, accessible markup | `guides/errors`, `api/field-error` |
| Submit, reset, form flags | `guides/submission-and-reset`, `guides/form-state` |
| Repeatable or nested lists | `guides/array-fields`, `api/array-field` |
| Typing props, passing a form to a child, naming schema types | `guides/typescript`, `api/types` |
| Errors returned by an API | `recipes/server-errors` |
| Confirm password, dependent fields | `recipes/cross-field-validation` |
| Async checks such as availability | `recipes/async-validation` |
| Editing saved data, unsaved-changes guard | `recipes/editing-existing-data` |
| Multi-step wizard | `recipes/multi-step-forms` |
| Custom component, reusable field wrapper, a library not listed below | `integrations/overview` |
| Date or time pickers, file inputs with previews, checkbox or radio groups, `Field` or `FieldError` name collisions in any library | `integrations/overview`, then the library page |
| Nuxt UI, ShadcnVue, Reka UI | `integrations/overview`, then `integrations/nuxt-ui`, `integrations/shadcn-vue`, or `integrations/reka-ui` |
| Exact contract of a component or composable | `api/use-form`, `api/form`, `api/field`, `api/array-field`, `api/field-error` |
| Something misbehaves | `guides/troubleshooting` |
| Migrating from NotForm v3 | `migrations/notform-v3`, then the page for each API it names |
| Pointing an assistant at the docs | `ai/llms-txt`, `ai/agent-skill` |

For a task that touches several rows, read each row's pages. For example, "a registration form with a repeatable phone list and API errors" needs the quickstart, array fields, and server errors.

`integrations/overview` defines the three binding patterns (native events, value events, manual) and the shared recipes for converting date and time values, reporting blur on grouped controls, and file inputs. Each library page then names the pattern for every one of its controls and covers only what is specific to that library. Use the pattern the page assigns, not a guess, and take shared recipes from the overview, not from a library page.

## Rules that are easy to break

The pages explain each of these. Check them before you finish.

- Create fields with `form.field(path)` and `form.arrayField(path)` and pass the instance to `Field` or `ArrayField`. `Form` provides no context, and `Field` has no `path` prop.
- Bind `field.model` and spread `field.events`, with `v-model` first. A control that emits only `update:modelValue` needs explicit handlers instead.
- Schema **input** is what users edit (`form.values`). Schema **output** is what `onSubmit` receives.
- Give `initialValues` for every bound field.
- Array items: key by `item.id`, and change the array only through its methods.
- `field.model` writes and `form.setValue` do not validate.
- Field config is read once, on the first `form.field(path, config)` call for that path.
- Show field errors with `<FieldError :errors="field" />`, which renders the first message, and form-level errors from `form.errors`. A component library that renders its own error text takes the messages from `field.errors`.
- NotForm must be the only owner of a form's state. Do not combine it with another form library, or with a component library's own form validation (`UForm`, `v-form` and `rules`, or Reka UI's `FormRoot` and the validation props of `FieldRoot`), on the same form.
- A control that holds an object, such as a `DateValue`, needs converting to and from the schema's value at the boundary. Assign `field.model` first, then call `field.events.onChange()`.
- A group of focusable parts (checkbox group, radio group, segmented date field) reports blur once, on `focusout`, after focus has left the group. `@blur` on the group's root never fires.
- A file input uses the manual pattern, and a native one is keyed by `form.resetCount` so a reset clears it.
- Libraries that export `Field` or `FieldError` collide with NotForm's. Rename on import, or use `notform.aliases` in Nuxt.
- Controls without a visible label, such as array items, need an `aria-label`. Buttons inside `Form` submit by default so give non-submit/reset buttons `type="button"` so they don't submit the form. Give submit buttons `type="submit"` and reset buttons `type="reset"`
- Import only from the public package exports for the current stack. Do not use internal modules.
- In Nuxt, import types from `@notform/nuxt`; the module re-exports the public `notform` types.

## When sources disagree

- If the installed package or its types differ from the published docs, trust the installed package's public exports and tell the user about the mismatch.
- If you cannot fetch the docs, say so and ask the user for the pages the task needs. Do not fall back to memory.
- Do not copy documentation prose into application code, and do not write new documentation unless the user asks for it.