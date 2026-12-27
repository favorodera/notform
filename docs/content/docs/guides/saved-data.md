---
title: Edit saved data
description: Load a record into the form, save the changes, and warn people who are about to lose them.
---

This form loads a profile, offers "Save" only when something changed, and starts from the new values after a save.

<Example name="edit-profile">
<include cwd>examples/edit-profile.vue</include>
</Example>

It builds on [the state of the form](/docs/learn/form-state) and [starting over](/docs/learn/submit#start-over).

## 1. Load the record

Create the form with empty values, and call `form.reset()` with the record when it arrives. The record becomes the starting point, so the form is not dirty.

If you have the data before the component is created, pass it as `initialValues` and skip this step. With `useFetch` in Nuxt:

```ts nocheck
const { data } = await useFetch('/api/profile')

const form = useForm({
  initialValues: data.value,
  schema,
})
```

## 2. Lock the form while it is busy

The `<fieldset>` disables everything in it while the record loads and while it is saved. That also keeps the next step safe: nobody can type something that the reset would remove.

## 3. Start over from what was saved

`form.reset(data)` makes the saved values the new starting point, and "Save" turns grey again.

This works when the schema does not change the data. If it does, [the output](/docs/learn/schema#what-goes-in-and-what-comes-out) no longer fits the form. Use `form.reset(form.values)` then.

## 4. Warn before leaving

`beforeunload` covers closing the tab and reloading it. For links inside your app, add a guard for Vue Router:

```ts nocheck
onBeforeRouteLeave(() => !form.isDirty || confirm('Leave without saving?'))
```
