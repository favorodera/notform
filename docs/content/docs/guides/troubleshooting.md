---
title: Fix common problems
description: Find what you see, read why it happens, and go to the page that explains it.
---

## Errors

<Accordions>
<Accordion title="Nothing happens when I submit">

There is an error that the page does not show. Put `<pre>{{ form.errors }}</pre>` in the template to see it. It usually is an error [of the whole form](/docs/learn/errors#errors-of-the-whole-form), of a field that is hidden, or of a field without a `<ErrorMessage>`.

If the list is empty, the browser may have stopped the submit. Look for `:novalidate="false"` on [`<Form>`](/docs/learn/validation#the-browsers-own-checks), or for a plain `<form>` without `novalidate`.

</Accordion>
<Accordion title="No error shows while I type">

That is the default. A field speaks up [after someone leaves it](/docs/learn/validation).

</Accordion>
<Accordion title="The message is “expected string, received undefined”">

The field has no [starting value](/docs/learn/schema#starting-values).

</Accordion>
<Accordion title="The passwords differ, and no error shows">

The rule has no `path`, or Zod has not run it because another field is wrong. [Compare two fields](/docs/guides/related-fields#compare-two-fields) covers both.

</Accordion>
<Accordion title="The error from my server disappears">

A check of the field replaced it. That is [how long an error stays](/docs/learn/errors#how-long-an-error-stays).

</Accordion>
</Accordions>

## Fields

<Accordions>
<Accordion title="My settings for a field do nothing">

The field already existed when you passed them, often because the template asked for it first. Make it [once in the script](/docs/learn/fields#one-field-for-each-path).

</Accordion>
<Accordion title="My number arrives as text">

Use [`v-model.number`](/docs/guides/native-inputs#a-number), or turn the text into a number [in the schema](/docs/learn/schema#what-goes-in-and-what-comes-out).

</Accordion>
<Accordion title="The check looks at the value before my change">

`field.events` ran before the value was written. Put `v-model` first, or [assign before you call a handler](/docs/ui-libraries/any-component#by-hand).

</Accordion>
<Accordion title="TypeScript refuses my path">

The path is not in the input of the schema. If a `transform` renames a key, use the name from before it.

</Accordion>
<Accordion title="“Failed to resolve component: Field”">

Import it, or in Nuxt, [add the module](/docs/get-started/nuxt#2-add-the-module) and restart the dev server.

</Accordion>
</Accordions>

## The form

<Accordions>
<Accordion title="The form is valid, but it is empty">

Nobody has checked it. [Valid means no errors yet](/docs/learn/form-state#valid-means-no-errors-yet).

</Accordion>
<Accordion title="The form is dirty, and nobody changed it">

Something wrote a value that `initialValues` does not have. See [changed means different](/docs/learn/form-state#changed-means-different).

</Accordion>
<Accordion title="A button inside the form submits it">

Give it [`type="button"`](/docs/learn/submit#which-button-does-what).

</Accordion>
<Accordion title="After removing a row, its error is on another row">

The rows use the index as their `key`, or the list was changed without [its own methods](/docs/learn/lists#change-the-list).

</Accordion>
<Accordion title="My server gets too many requests">

An async rule runs with every check of every field. [Remember the answers](/docs/guides/async-checks#3-remember-the-answers).

</Accordion>
</Accordions>

Still stuck? [Open an issue](https://github.com/favorodera/notform/issues) with the schema, the template, and what you see.
