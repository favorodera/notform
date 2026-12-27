---
title: Make one field depend on another
description: Compare two passwords, and ask for an address only when someone wants a delivery.
---

Two common cases, each with its own form. Both build on [errors](/docs/learn/errors) and [when a field is checked](/docs/learn/validation).

## Compare two fields

The second password has to match the first.

<Example name="related-fields">
<include cwd>examples/related-fields.vue</include>
</Example>

Three details make it work:

- **`path`** puts the message on the second field. Without it, the message is [about the form](/docs/learn/errors#errors-of-the-whole-form).
- **`when`** runs the rule early. Zod skips a rule on the whole object while any field in it is wrong, so without `when` people see the mismatch only after everything else is right.
- **The `watch`** checks the second field when the first one changes. A check belongs to the field someone edits, and here the other one is affected too. `isTouched` keeps it quiet until they have been there.

## Ask for a field only when it matters

The address is needed for a delivery, and not for a pickup.

<Example name="delivery">
<include cwd>examples/delivery.vue</include>
</Example>

`v-if` hides the input. The [value stays in the form](/docs/learn/fields#a-field-that-is-not-on-the-page), so the schema does the rest:

- The `refine` asks for the address only with a delivery.
- The `transform` leaves the address out of a pickup, even when someone typed one and changed their mind.

If the rest of the form depends on the choice, switch the [whole schema](/docs/learn/schema#a-schema-that-changes) instead.
