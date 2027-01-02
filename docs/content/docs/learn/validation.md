---
title: When a field is checked
description: A field speaks up after someone leaves it, and clears its message as soon as the value is right. You can change both.
---

Check on every key, and the form calls an email wrong while someone types its first letter. Check only on submit, and they fix ten things at the end.

NotForm waits until a field has been left. Once it shows an error, it checks on every key, so the message goes away the moment the value is right.

| Event | While the field is fine | While it shows an error |
| --- | --- | --- |
| Typing (`input`) | Quiet | Checks |
| A picked option, or an edited box that is left (`change`) | Checks | Checks |
| Leaving the field (`blur`) | Checks | Checks |

A submit checks everything, whatever the settings of a field say.

## Change when a field is checked

Pass settings when you make the field:

<include cwd>examples/snippets/learn.ts#config</include>

- `validateOn` turns an event on or off. What you leave out keeps its default.
- `debounce` waits for a pause of that many milliseconds after typing. Leaving the field does not wait.
- `validationMode: 'lazy'` turns off the second column of the table: a field with an error waits for its own events like any other.

The same rule with three settings. Type `12`, leave the box, then add two digits.

<Example name="when-it-checks">
<include cwd>examples/when-it-checks.vue</include>
</Example>

These settings belong to the [first call that makes the field](/docs/learn/fields#one-field-for-each-path).

## What one check covers

A check of one field runs the **whole schema**, then keeps only the issues at that field's path. Two things follow:

- A rule can compare fields. [Related fields](/docs/guides/related-fields) shows how.
- A slow rule runs when any field is checked, not only its own. [Check a value on your server](/docs/guides/async-checks) shows how to keep that cheap.

## Slow checks

A rule may be async. While one runs, `field.isValidating` and `form.isValidating` are true. A check that waits for its `debounce` does not count yet, and the check of a field stops counting as soon as its value changes.

Disable a button on `form.isSubmitting`, not on `isValidating`: a submit always checks the current values first.

Answers can arrive in the wrong order. Someone types `ada`, then `ada2`, and the answer for `ada` comes last. NotForm throws it away: a check counts only while the value it looked at is still there. You do not have to cancel anything.

<Accordions>
<Accordion title="What exactly happens when a value changes during a check?">

- If the field that is being checked changed, the result is dropped. The new value is checked by its own events.
- If another field changed, the check runs again, because a rule may compare the two.
- If the schema changed or the form was reset, the result is dropped.
- A submit starts its check again, so what you receive always passed as it is.

</Accordion>
</Accordions>

## Check from code

`field.validate()` checks one field. `form.validate()` checks the form without submitting it, and tells you the result:

<include cwd>examples/snippets/learn.ts#validate</include>

## The browser's own checks

`<input type="email">` and `required` can make the browser check too. It would then block the submit and show its own bubble, and your schema would never run. So [`<Form>`](/docs/reference/components#Form) turns these checks off with `novalidate`. You keep the right keyboard on phones.

Pass `:novalidate="false"` to turn them on again.
