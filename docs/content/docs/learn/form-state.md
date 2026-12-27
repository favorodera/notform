---
title: The state of the form
description: Whether anything changed, whether it is being sent, and why a form nobody has checked calls itself valid.
---

"Save" should be grey until something changed. "Leave this page?" should ask only when there is something to lose. Both need to know about the form as a whole.

The form keeps that for you. Change something, press the buttons, and watch.

<Example name="form-state">
<include cwd>examples/form-state.vue</include>
</Example>

| Name | True when |
| --- | --- |
| `isDirty` | Any value differs from its starting value |
| `isTouched` | Someone left a field, or tried to submit |
| `isValid` | There are no errors |
| `isValidating` | A check is running |
| `isSubmitting` | A submit is running, from the check to the end of `onSubmit` |
| `isSubmitted` | Someone tried to submit, even if it failed |

`submitCount` counts the attempts. A [reset](/docs/learn/submit#start-over) puts all of them back.

These are plain properties, not refs. Write `form.isDirty`, without `.value`, and do not destructure the form, or they stop updating.

## Valid means no errors yet

`isValid` looks at the list of errors. It does not check anything, so a form that was just opened is "valid", even when it is empty.

That makes `:disabled="!form.isValid"` a poor guard for a button. It lets the first click through, and then an error that only a submit clears, such as one [of the whole form](/docs/learn/errors#errors-of-the-whole-form), locks the button for good. Leave the button on: the submit checks everything and shows what is missing.

To know for sure without a submit, [ask for a check](/docs/learn/validation#check-from-code).

## Changed means different

`isDirty` compares the values, not the history. Type a letter and delete it, and the form is clean again. Lists and objects are compared by content.

It compares with `initialValues`. A field that is missing there turns the form dirty as soon as something writes to it, even an empty string, which is one more reason to [give every field a starting value](/docs/learn/schema#starting-values).
