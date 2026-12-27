---
title: Lists
description: Add, remove and reorder rows, and each row keeps its text, its errors and its state.
---

Rows in a form have no name of their own, only a position. Tie state to the position, and removing row 1 leaves its error on the row that took its place.

An **array field** gives every row an identity. Rows can move, and what belongs to a row moves with it.

Leave the second guest empty and press the button. Then move that guest up.

<Example name="guests">
<include cwd>examples/guests.vue</include>
</Example>

## Items

`form.arrayField('guests')` has `items`, one for each row. An item is a [field](/docs/learn/fields) with a little more:

- `item.id` is the identity. Use it as the `key`, never the index.
- `item.index` is the current position.
- `item.field('name')` is a field inside the row. The path starts at the row.

In a list of plain values, such as `string[]`, the item itself is the field: `<Field :field="item">`.

## Change the list

<include cwd>examples/snippets/learn.ts#list-methods</include>

Use these methods instead of `form.values.guests.push()` or `.splice()`. A change behind the list's back leaves it guessing: it only sees that the length is different, so state can end up on the wrong row.

Values you pass are copied. An index that does not exist is ignored.

## Errors of the list itself

"Add at least one guest" is about the list, not about a row. It sits at the path of the list, so show it with `<ErrorMessage :errors="arrayField" />`. Every change to the list checks it.

## A list in a list

An item can hold a list too. Ask the item for it with `item.arrayField()`:

<Example name="teams">
<include cwd>examples/teams.vue</include>
</Example>
