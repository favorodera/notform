---
title: Make a form accessible
description: Connect each error to its input, and take people to the first problem after a failed submit.
---

With this form, a screen reader says what is wrong with an input when someone reaches it, and a failed submit moves the focus to the first input that needs attention. Press the button to try it.

<Example name="accessible">
<include cwd>examples/accessible.vue</include>
</Example>

It builds on [fields](/docs/learn/fields) and [errors](/docs/learn/errors).

## 1. Name every input

Put the input inside its `<label>`, or connect the two with `for` and `id`. `field.path` is unique in the form, so it can be the `id`.

A placeholder is not a name. It goes away when someone types.

With two forms on one page, the same path can exist twice. Add a prefix of your own to the `id`.

## 2. Connect the error

- `aria-invalid` says that the input has a problem. It is also a good hook for the red border.
- `aria-describedby` points to the message, so it is read together with the input. Leave it out while there is no error, because the message is not on the page then.

[`<ErrorMessage>`](/docs/reference/components#ErrorMessage) puts the `id` you give it on its element.

## 3. Move to the first problem

After a failed submit, focus the first input that is marked. Wait for `isSubmitting` to turn false: the check has finished by then. `flush: 'post'` waits until Vue has updated the page.

## 4. Announce errors of the form

An [error without a field](/docs/learn/errors#errors-of-the-whole-form) has no input to be read with. Give it `role="alert"`, and it is read out when it appears.

Do not do that for the errors of fields. Ten alerts after one submit talk over each other.

## Next

[Split a form into components](/docs/guides/split-a-form) moves all of this into one text field you write once.
