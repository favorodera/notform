---
title: useForm
description: Makes a form from a schema. Its options, and everything the form it returns can do.
---

## useForm [#useForm]

```ts nocheck
function useForm<TSchema extends FormSchema>(
  config: FormConfig<TSchema>,
): UseFormInstance<TSchema>
```

Makes a form. Call it in `<script setup>`, so its checks stop when the component goes away. The object it returns is reactive: read `form.isDirty`, without `.value`.

Learn: [the schema and the values](/docs/learn/schema)

## FormConfig [#FormConfig]

The options of `useForm`.

| Option | Type | |
| --- | --- | --- |
| `schema` | A [`FormSchema`](/docs/reference/types#FormSchema), a ref or a function that returns one | Required. The rules and the types of the form. |
| `initialValues` | The input of the schema, with every part optional | The values to start with. `{}` if you leave it out. |
| `initialErrors` | [`ValidationIssue[]`](/docs/reference/types#ValidationIssue) | The errors to start with. |
| `onSubmit` | `(data) => void \| Promise<void>` | Gets the output of the schema after a submit that passed. |

Learn: [starting values](/docs/learn/schema#starting-values), [errors you add yourself](/docs/learn/errors#add-an-error-yourself), [submit](/docs/learn/submit)

## UseFormInstance [#UseFormInstance]

What `useForm` returns, and the type for a prop that takes a form: `UseFormInstance<typeof schema>`.

### Fields

| Member | Type | |
| --- | --- | --- |
| `field` | `(path, config?) => FieldInstance` | The [field](/docs/reference/fields#FieldInstance) at a path. The same path gives the same field. |
| `arrayField` | `(path, config?) => ArrayFieldInstance` | The [array field](/docs/reference/fields#ArrayFieldInstance) at a path that holds a list. |

`config` is a [`FieldConfig`](/docs/reference/fields#FieldConfig). It counts only in the call that makes the field.

### Values and errors

| Member | Type | |
| --- | --- | --- |
| `values` | The input of the schema | The current values. You can write to them. |
| `setValue` | `(path, value) => void` | Writes a copy of one value. |
| `errors` | [`ValidationIssue[]`](/docs/reference/types#ValidationIssue) | Every error on the form. |
| `setError` | `(issue) => void` | Adds an error, and replaces those at the same path. |

### State

| Member | Type | |
| --- | --- | --- |
| `isDirty` | `boolean` | True when a value differs from its starting value. |
| `isTouched` | `boolean` | True when a field was left, or a submit was tried. |
| `isValid` | `boolean` | True when there are no errors. |
| `isValidating` | `boolean` | True when a check is running. |
| `isSubmitting` | `boolean` | True when a submit is running. |
| `isSubmitted` | `boolean` | True when a submit was tried since the last reset. |
| `submitCount` | `number` | Counts the submits since the last reset. |
| `resetCount` | `number` | Counts the resets. |

### Actions

| Member | Type | |
| --- | --- | --- |
| `validate` | `() => Promise<ValidationResult>` | Checks the form, and replaces all errors. Returns the [result](/docs/reference/types#ValidationResult). |
| `submit` | `(event?) => Promise<void>` | Checks the form, then calls `onSubmit`. Rejects with what `onSubmit` throws. |
| `reset` | `(values?, errors?) => void` | Puts everything back. New values and errors become the ones to go back to. |

`submit` and `reset` also take a DOM event, so they can be handlers: `@click="form.submit()"`, `@reset.prevent="form.reset"`.

Learn: [fields](/docs/learn/fields), [errors](/docs/learn/errors), [the state of the form](/docs/learn/form-state), [submit and start over](/docs/learn/submit)

## FormInstance [#FormInstance]

The whole form, with members that `UseFormInstance` leaves out. They exist at runtime, for the rare case that the public ones do not cover. **They can change in any release.** Cast the form to reach them:

<include cwd>examples/snippets/learn.ts#cast</include>

| Member | Type | |
| --- | --- | --- |
| `getValue` | `(path) => value` | Reads one value. |
| `getFieldErrors` | `(path) => ValidationIssue[]` | The errors at exactly this path. |
| `replaceErrors` | `(issues) => void` | Swaps all errors for these. |
| `clearErrors` | `() => void` | Removes all errors. |
| `validateField` | `(path) => Promise<ValidationResult>` | Checks one path. |
| `isFieldValidating` | `(path) => boolean` | A check that concerns this path is running. |
| `initialValues` | The input of the schema, with every part optional | What a reset goes back to. |
| `initialErrors` | `ValidationIssue[]` | What a reset goes back to. |

Learn: [when a field is checked](/docs/learn/validation)
