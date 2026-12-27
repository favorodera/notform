---
title: Submit and start over
description: A submit checks the form, then hands you the data once. A reset puts everything back.
---

A submit handler tends to grow the same lines each time: stop the page from reloading, check the data, ignore the second click, remember that a request is running.

[`<Form>`](/docs/reference/components#Form) does them. Your `onSubmit` runs only with data that passed.

## What happens on submit

1. The page does not reload.
2. If a submit is already running, this one is ignored.
3. `form.isSubmitting` turns true.
4. The whole form is checked. If something is wrong, the errors show and it ends here.
5. `onSubmit` gets the [output of the schema](/docs/learn/schema#what-goes-in-and-what-comes-out).
6. When `onSubmit` is done, `form.isSubmitting` turns false.

Step 6 waits for the promise you return. Make `onSubmit` async, or return the request, and the button stays disabled for as long as the request takes.

## Which button does what

A `<button>` inside a form submits it unless it says otherwise. Give each one a type:

- `type="submit"` submits.
- `type="reset"` starts over.
- `type="button"` does neither. Use it for everything else, such as "Add row".

Outside the form, or without a button, call `form.submit()`.

## While the request runs

People can keep typing. The data you received does not change, but the page and your database no longer agree. If that matters, lock the inputs. One `<fieldset :disabled="form.isSubmitting">` around them is enough, as in [Edit saved data](/docs/guides/saved-data).

## When the request fails

NotForm does not catch what `onSubmit` throws. `isSubmitting` turns false, and the error goes to Vue's error handler, where your error tracking sees it. The person sees nothing.

Catch what you expect, and say what happened with `form.setError()`. [Show errors from your server](/docs/guides/server-errors) has the full version.

## Start over

A reset puts back the values and the errors the form began with, forgets what was touched, and cancels checks and submits that are still running.

<include cwd>examples/snippets/learn.ts#reset</include>

The values you pass **replace** the old ones, they are not merged. Pass all of them.

<Accordions>
<Accordion title="Why did a file input keep its file?">

A browser does not let code set the value of a file input, so Vue cannot clear it. `form.resetCount` goes up with each reset. Use it as the `key` of the input, and Vue makes a new one. The [guide on native inputs](/docs/guides/native-inputs#a-file) does this.

</Accordion>
<Accordion title="What if the component goes away during a submit?">

If the form is still being checked, the submit is cancelled and `onSubmit` never runs. If `onSubmit` has started, it finishes.

</Accordion>
</Accordions>
