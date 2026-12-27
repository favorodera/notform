---
title: Types
description: The types that go with a schema, its paths and its errors.
---

Import them from `notform`, or from `notform/types` for the types alone. In Nuxt, import them from `@notform/nuxt`.

What the main ones give you for one schema:

<include cwd>examples/snippets/types.ts#inferred</include>

## FormSchema [#FormSchema]

What `useForm` accepts: a [Standard Schema](https://standardschema.dev) with an object as its input and its output.

Learn: [pick a schema library](/docs/learn/schema#pick-a-schema-library)

## SchemaInput [#SchemaInput]

`SchemaInput<typeof schema>` is what people edit, the type of `form.values`.

## SchemaOutput [#SchemaOutput]

`SchemaOutput<typeof schema>` is what `onSubmit` receives.

Learn: [what goes in, and what comes out](/docs/learn/schema#what-goes-in-and-what-comes-out)

## InputPath [#InputPath]

`InputPath<typeof schema>` is every path that `form.field()` and `form.setValue()` accept.

## InputPathValue [#InputPathValue]

`InputPathValue<typeof schema, 'address.city'>` is the type of the value at a path of the input.

## InputArrayPath [#InputArrayPath]

`InputArrayPath<typeof schema>` is every path that holds a list, the ones `form.arrayField()` accepts.

## OutputPath [#OutputPath]

The same as `InputPath`, for the output of the schema.

## OutputPathValue [#OutputPathValue]

The same as `InputPathValue`, for the output of the schema.

Learn: [paths](/docs/learn/fields#paths)

## ArrayItem [#ArrayItem]

`ArrayItem<string[]>` is `string`: the type of one row of a list.

Learn: [items](/docs/learn/lists#items)

## ValidationIssue [#ValidationIssue]

One error.

| Member | Type | |
| --- | --- | --- |
| `message` | `string` | What to show. |
| `path` | A list of keys, such as `['guests', 0, 'name']` | Where it belongs. Without one, it is about the form. |

Learn: [errors](/docs/learn/errors)

## ValidationResult [#ValidationResult]

What a check returns: `{ value }` when it passed, `{ issues }` when it did not. `form.validate()` gives the output of the schema as `value`. `field.validate()` gives the current value of the field.

Learn: [check from code](/docs/learn/validation#check-from-code)
