---
title: Introduction
description: What NotForm does for a form, and what it leaves to you.
---

A form starts as two inputs and a button. Then it needs rules, messages that show up at the right moment, a button that cannot be pressed twice, an answer from the server, and a list of rows that people reorder.

None of that is your product, yet each form asks for it again.

NotForm does that part. You describe the data once, with the schema library you already use, and get back a form that knows its values, its errors and its state.

<Example name="sign-up">
<include cwd>examples/sign-up.vue</include>
</Example>

## What it does

- Checks the data against your schema, and shows each message on the field it belongs to.
- Waits until someone leaves a field before it complains, and clears the message as they fix it.
- Types every path and every value from the schema.
- Keeps each row of a list together with its errors when the row moves.
- Drops the answer of a slow check once a newer one has started.

## What it leaves to you

NotForm renders a `<form>`, and a `<span>` for an error. It has no inputs, no styles and no opinion on your markup. That is why it works with plain HTML, and with [Nuxt UI, shadcn-vue, Reka UI, ui-sdk or your own components](/docs/ui-libraries/any-component).

It also does not send anything. You get valid data, and you decide where it goes.

## Where to go

<Cards>
<Card title="Quick start for Vue" href="/docs/get-started/vue">

Install it and build the form above.

</Card>
<Card title="Quick start for Nuxt" href="/docs/get-started/nuxt">

The same form, without the imports.

</Card>
<Card title="Learn" href="/docs/learn/schema">

How it works, one idea at a time.

</Card>
<Card title="Coming from VeeValidate" href="/docs/migrate/vee-validate">

What each part is called here, and what behaves differently.

</Card>
</Cards>
