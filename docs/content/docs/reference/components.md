---
title: Components
description: The props and the slots of Form, Field, ArrayField and FieldError.
---

## Form [#Form]

Renders a `<form>`. A submit calls `form.submit`, and a reset calls `form.reset`. Attributes such as `class`, `id` and `novalidate` go to the `<form>`.

| Prop | Type | |
| --- | --- | --- |
| `form` | [`UseFormInstance`](/docs/reference/use-form#UseFormInstance) | Required. The form from `useForm`. |

The default slot has no props. The form is not provided to the components inside.

Learn: [submit and start over](/docs/learn/submit)

## Field [#Field]

Hands a field to its slot. Renders nothing itself.

| Prop | Type | |
| --- | --- | --- |
| `field` | [`FieldInstance`](/docs/reference/fields#FieldInstance) | Required. A field, or an item of an array field. |

| Slot prop | Type |
| --- | --- |
| `field` | The same field |

Any other attribute you set on `<Field>` arrives as a slot prop too.

Learn: [bind an input](/docs/learn/fields#bind-an-input)

## ArrayField [#ArrayField]

Hands an array field to its slot. Renders nothing itself.

| Prop | Type | |
| --- | --- | --- |
| `arrayField` | [`ArrayFieldInstance`](/docs/reference/fields#ArrayFieldInstance) | Required. A field from `arrayField()`. |

| Slot prop | Type |
| --- | --- |
| `arrayField` | The same array field |

As with `<Field>`, other attributes arrive as slot props.

Learn: [lists](/docs/learn/lists)

## FieldError [#FieldError]

Shows the first message, and renders nothing when there is no error. Attributes go to its element.

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `errors` | [`ValidationIssue[]`](/docs/reference/types#ValidationIssue), or a field | | Required. |
| `as` | A tag name or a component | `'span'` | The element around the message. |

| Slot prop | Type |
| --- | --- |
| `message` | `string` |

Learn: [show the error of a field](/docs/learn/errors#show-the-error-of-a-field)

## Types of the props and slots

For a component that wraps one of these.

| Type | Describes |
| --- | --- |
| `FormProps`, `FormSlots` | `<Form>` |
| `FieldProps`, `FieldSlots` | `<Field>` |
| `ArrayFieldProps`, `ArrayFieldSlots` | `<ArrayField>` |
| `FieldErrorProps`, `FieldErrorSlots` | `<FieldError>` |
