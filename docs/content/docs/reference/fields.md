---
title: Fields
description: What a field, an array field and an item can do, and the settings of a field.
---

## FieldInstance [#FieldInstance]

What `form.field()` returns. `FieldInstance<string>` is a field that holds a string.

| Member | Type | |
| --- | --- | --- |
| `model` | The type of the value | The value. Assigning to it writes a copy to the form. |
| `events` | [`FieldEvents`](#FieldEvents) | The handlers to bind to an input. |
| `errors` | [`ValidationIssue[]`](/docs/reference/types#ValidationIssue) | The errors at exactly this path. |
| `path` | `string` | Where the value is now. Changes when a row moves. |
| `id` | `symbol` | Never changes. For a `key`. |
| `isDirty` | `boolean` | True when the value differs from its starting value. |
| `isTouched` | `boolean` | True when the field was left, or the form was submitted. |
| `isValid` | `boolean` | True when the field has no errors. |
| `isValidating` | `boolean` | True when a check of this field, of one inside it, or of the whole form is running. |
| `validate` | `() => Promise<ValidationResult>` | Checks this field now, without a `debounce`. |

Learn: [what a field knows](/docs/learn/fields#what-a-field-knows)

## FieldConfig [#FieldConfig]

The settings of a field, as the second argument of `field()` and `arrayField()`.

| Option | Type | Default | |
| --- | --- | --- | --- |
| `validateOn` | `{ blur?, change?, input? }` | `blur` and `change` | The events that check the field. |
| `validationMode` | `'eager' \| 'lazy'` | `'eager'` | Whether a field with an error is checked on every change. |
| `debounce` | `number` | None | Milliseconds to wait after `input` and `change`. |

Learn: [change when a field is checked](/docs/learn/validation#change-when-a-field-is-checked)

## FieldEvents [#FieldEvents]

`{ onBlur, onChange, onInput }`. Each one is a function without arguments. Bind all three with `v-bind`, or call one yourself.

Learn: [bind an input](/docs/learn/fields#bind-an-input)

## FieldValidationEvent [#FieldValidationEvent]

`'blur' | 'change' | 'input'`, the keys of `validateOn`.

Learn: [when a field is checked](/docs/learn/validation)

## ArrayFieldInstance [#ArrayFieldInstance]

What `form.arrayField()` returns. It has everything a [`FieldInstance`](#FieldInstance) has, for the list as a whole, and:

| Member | Type | |
| --- | --- | --- |
| `items` | [`ArrayItemInstance[]`](#ArrayItemInstance) | One for each row, in order. |
| `append` | `(value) => void` | Adds a row at the end. |
| `prepend` | `(value) => void` | Adds a row at the start. |
| `insert` | `(index, value) => void` | Adds a row at a position. |
| `move` | `(from, to) => void` | Takes a row to another position. |
| `swap` | `(indexA, indexB) => void` | Trades two rows. |
| `update` | `(index, value) => void` | Replaces the value of a row and drops its errors. The row keeps its identity. |
| `remove` | `(index) => void` | Removes a row. |

`insert` puts an index past the end at the end. The others ignore an index that does not exist. If the value is missing, adding a row makes the list.

Learn: [change the list](/docs/learn/lists#change-the-list)

## ArrayItemInstance [#ArrayItemInstance]

A row of an array field. It has everything a [`FieldInstance`](#FieldInstance) has, and:

| Member | Type | |
| --- | --- | --- |
| `index` | `number` | The position now. |
| `field` | `(path, config?) => FieldInstance` | A field inside the row. The path starts at the row. |
| `arrayField` | `(path, config?) => ArrayFieldInstance` | A list inside the row. |

A row uses the settings of its list. A field inside it has its own.

Learn: [items](/docs/learn/lists#items)
