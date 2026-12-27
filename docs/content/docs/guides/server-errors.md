---
title: Show errors from your server
description: Put a refused username on its field, and tell people when the request itself failed.
---

Only your server knows that a username is taken. This form shows that answer on the field, and shows a message at the top when the request fails for another reason.

`ada` is taken. Press the button, then try another name.

<Example name="server-errors">
<include cwd>examples/server-errors.vue</include>
</Example>

It builds on [submitting](/docs/learn/submit) and [errors](/docs/learn/errors).

## 1. Send the request in `onSubmit`

The data has passed your schema at this point. Look at the status of the response before anything else.

## 2. Turn the answer into errors

Call `form.setError()` once for each problem, with the path of the field. For a field inside an object, or in a list, the path has more than one key:

| Your server says | Path |
| --- | --- |
| `email` | `['email']` |
| `address.city` | `['address', 'city']` |
| Row 2 of `guests`, `name` | `['guests', 1, 'name']` |

If your server uses the same schema library, its issues already look like this. Send them as they are, and pass each one to `form.setError()`.

## 3. Cover the rest

A `500` or a lost connection is about no field. Leave the path out, and [show it above the form](/docs/learn/errors#errors-of-the-whole-form).

## When the message goes away

The next check of that field removes it, because your schema has nothing against the value. The server still decides at the next submit.

To catch a taken name before the submit, [ask while someone types](/docs/guides/async-checks).
