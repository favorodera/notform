---
title: Check a value on your server while someone types
description: Ask whether a username is free, without a request for every key and without old answers on the page.
---

People find out that a name is taken before they submit. The form asks once they pause, asks once for each name, and never shows the answer for an older one.

<Example name="username">
<include cwd>examples/username.vue</include>
</Example>

It builds on [when a field is checked](/docs/learn/validation).

## 1. Put the request in the schema

An async `refine` is a rule like any other: return `false`, and the message shows.

## 2. Skip names that are wrong anyway

Zod runs a `refine` even when `min()` has failed. Test the plain rules first, and only ask about names that pass them.

## 3. Remember the answers

A check of any field [runs the whole schema](/docs/learn/validation#what-one-check-covers), and so does a submit. Without a memory, leaving the email field would ask about the username again. A `Map` in the script is enough. It holds the request, not the answer, so two checks at the same moment share one. A request that failed is forgotten, and the next check asks again.

## 4. Wait for a pause

`debounce` waits until someone stops typing. `validateOn: { input: true }` makes the field check before it is left. Make the field [once in the script](/docs/learn/fields#one-field-for-each-path), so the settings count.

## 5. Say that you are checking

`field.isValidating` is true while the request runs. It is false while the field waits for its `debounce`, and turns false as soon as the name changes.

The button is disabled on `form.isSubmitting` only. A submit always checks the current values first, so it does not have to wait for this check.

## Before you ship

- The name can be taken between the check and the submit. Your server has to check again, and the form has to [show that answer](/docs/guides/server-errors).
- A request that fails stops the submit, [as any rule that throws](/docs/learn/errors#how-long-an-error-stays).
