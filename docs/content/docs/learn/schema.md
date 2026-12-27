---
title: The schema and the values
description: One schema gives the form its rules and its types. What people type goes in, and clean data comes out.
---

The rules of a form tend to end up in several places: a type for the data, a check before the request, a message in the template. Change one and the others are wrong.

A **schema** holds all of it. It says what the data looks like, which values are allowed, and what to tell the person when one is not. [`useForm`](/docs/reference/use-form) takes that schema and does the rest from it.

## Pick a schema library

NotForm speaks [Standard Schema](https://standardschema.dev), a small interface that schema libraries share. So there is no adapter to install, and nothing in NotForm is tied to one of them.

<Tabs :items="['Zod', 'Valibot', 'ArkType']" label="Schema library">
<Tab value="Zod">

<include cwd>examples/snippets/schemas.ts#zod</include>

</Tab>
<Tab value="Valibot">

<include cwd>examples/snippets/schemas.ts#valibot</include>

</Tab>
<Tab value="ArkType">

<include cwd>examples/snippets/schemas.ts#arktype</include>

</Tab>
</Tabs>

The schema has to describe an object, because a form is a set of named values. These docs use Zod from here on.

## What goes in, and what comes out

People type text. Your API wants a number of cents, or a list of tags. A schema can turn one into the other, so it has two sides:

- The **input** is what people edit. It is the shape of `form.values`.
- The **output** is what the schema makes of it. It is what `onSubmit` receives.

<Example name="input-output">
<include cwd>examples/input-output.vue</include>
</Example>

Both sides are typed. `form.values.price` is a string here, and `data.price` is a number.

A schema that changes nothing has the same input and output, and you can forget about the difference.

## Starting values

`initialValues` is what the form begins with. Give every field a value, even an empty one:

- An empty text input holds `''`. A field you leave out holds `undefined`, and a schema answers that with a message such as "expected string, received undefined".
- A [reset](/docs/learn/submit#start-over) goes back to these values, and `isDirty` compares with them.

NotForm copies them, so the form never changes your object.

`initialValues` may miss parts of the data. A file or a plan nobody has picked yet has no honest starting value, and the schema only decides when it checks.

## A schema that changes

Pass a function, a ref or a computed when the rules depend on something else. The form uses the current schema from then on.

<include cwd>examples/snippets/learn.ts#changing-schema</include>

A new schema does not check anything by itself. Errors on the page stay until the next check. [A form in steps](/docs/guides/steps) builds on this.

## What a value can be

Strings, numbers, booleans, `null`, arrays and plain objects, and built-in types such as `Date`, `File`, `Map` and `Set`.

NotForm copies a value when you set it, so your own object never changes with the form. It also copies the values before each check, so that typing cannot change the data halfway. A class of your own may not survive a copy: its private `#fields` are lost, and a constructor that needs arguments can throw. Keep plain data in the form, and build the class in `onSubmit`.

Vue does not see a change made inside a `Date`, such as `date.setFullYear(2030)`. Assign a new `Date` instead.

A name in the data can be anything without a dot or a square bracket. Those two have a meaning in [paths](/docs/learn/fields#paths), so a key such as `'first.name'` cannot be reached.
