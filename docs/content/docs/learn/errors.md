---
title: Errors
description: Every error is a message and the place it belongs to, whether it comes from the schema, your server or your own code.
---

A form has errors from different places. The schema refuses a value, the server knows the name is taken, a payment fails for no field in particular. If each kind has its own variable, the template has to know them all.

NotForm keeps one list, `form.errors`. Each entry is an **issue**: a `message`, and a `path` that says where it belongs.

## Show the error of a field

A field finds its own issues in that list. [`<ErrorMessage>`](/docs/reference/components#ErrorMessage) shows the first message, and renders nothing when there is none:

```vue-html nocheck
<ErrorMessage :errors="field" />
```

It takes a tag or a component in `as`, and passes the message to its slot. If your component library has its own place for an error, skip it and give that component `field.errors`.

A field shows only what sits **exactly** at its path. An error at `address.city` does not show on `address`.

## Errors of the whole form

Some rules have no field. "Leave an email or a phone number" is wrong about both and neither. A rule without a path gives an issue without one, and no field picks it up. Show those with `level="form"`:

<Example name="contact">
<include cwd>examples/contact.vue</include>
</Example>

If a submit seems to do nothing, this is often why: there is an error, and nothing on the page shows it.

## Add an error yourself

`form.setError()` puts an issue in the list. A path is a list of keys here, the same way a schema reports it:

<include cwd>examples/snippets/learn.ts#set-error</include>

It replaces the errors that were at that path. Use `initialErrors` for errors the form should open with:

<include cwd>examples/snippets/learn.ts#initial-errors</include>

## How long an error stays

NotForm does not remember who added an error. It stays until something replaces it:

- A check of the field replaces the errors of that field.
- A check of the form, or a submit, replaces all of them.
- A reset goes back to `initialErrors`.

So a message you add to a field goes away when that field is next checked and the schema is happy with it. An error of the form stays until the next submit.

<Accordions>
<Accordion title="What if a rule throws?">

It becomes an issue with the message of the exception, on the field being checked, or on the form during a submit. A failed request in an async rule therefore stops the submit instead of letting the data through. Catch it in the rule if you want a friendlier message.

</Accordion>
</Accordions>
