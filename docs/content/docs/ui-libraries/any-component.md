---
title: Bind any component
description: Every control fits one of three bindings. Find out which one, and it works with NotForm.
---

A field needs two things from a control: its value, and the moments when someone changes it or leaves it. Look at what the control gives you, and pick the binding.

| The control | Binding |
| --- | --- |
| Passes on the browser's own events | [Native events](#native-events) |
| Has `v-model`, and no `change` event | [Value events](#value-events) |
| Has neither, or holds another kind of value | [By hand](#by-hand) |

## Native events

A thin wrapper around an `<input>` takes the same two bindings as the [input itself](/docs/guides/native-inputs):

```vue-html nocheck
<Input v-model="field.model" v-bind="field.events" />
```

## Value events

Most components report a new value and nothing else. Tell the field yourself:

```vue-html nocheck
<Select
  v-model="field.model"
  @update:model-value="field.events.onChange"
  @blur="field.events.onBlur"
/>
```

Call the handler that fits what happened, because each one [checks at another moment](/docs/learn/validation):

- `onChange` for a value someone picked: an option, a date, a switch.
- `onInput` for a value that is still being typed.
- `onBlur` when the focus leaves the control.

## By hand

Write the value to `field.model`, then call the handler. In that order, because the check looks at the value that is there.

These stars have no `v-model`. They tell when a star is picked and when someone leaves.

<Example name="review">
<include cwd>examples/review.vue</include>
</Example>

Use the same binding to convert a value. Date pickers often work with their own date object, while your schema wants a text such as `2026-12-31`:

<include cwd>examples/reka-ui.vue#date</include>

Keep the text in the form. It is easy to check, to compare and to send, and [NotForm can copy it](/docs/learn/schema#what-a-value-can-be).

## Controls with several parts

A radio group, a set of checkboxes and a date field have several elements that take the focus. The `blur` event does not bubble, so `@blur` on the group never fires. On each part it fires too often: moving to the second radio would check the group before anyone has chosen.

Listen to `focusout`, and ignore it while the focus stays inside:

<include cwd lang="ts">examples/reka-ui.vue#group-blur</include>

The stars above do the same in their own file.

## Show the error

If the component has a place for an error, use it: `field.errors[0]?.message` is the text, and `!field.isValid` says that there is one. If not, put [`<FieldError>`](/docs/reference/components#FieldError) below it.

## One owner

Some libraries have a form of their own that checks fields, such as `UForm`. Do not put one around the same inputs. Two sets of rules and two sets of errors will disagree.

## Names that clash

A library may export a `Field` or a `FieldError` too. Rename one of them where you import it, or [in the Nuxt module](/docs/reference/nuxt-module#aliases):

```ts nocheck
import { Form, Field as NotField, useForm } from 'notform'
```
