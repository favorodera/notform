# Contributing to the docs

## How the docs are organized

Every section answers one question. A page belongs to the section whose question it answers, and each fact lives on exactly one page. Other pages link to it instead of repeating it.

| Section | Question it answers | What does not belong |
| --- | --- | --- |
| Getting started | How do I get a working form, and what is the model? | Option lists, edge cases |
| Guides | How do I do X? | Member tables (those are API), full solutions (those are recipes) |
| Recipes | How do I solve this whole problem? | Explaining a feature (link to the guide) |
| Integrations | How do I use NotForm with library Y? | Re-explaining bindings (link to the overview) |
| API | What is the exact contract? | Tutorials and opinions |
| Migrations | How do I move from version N? | Anything else |
| AI | How do I point an assistant at the docs? | Anything the other sections own |

Where each fact lives:

| Fact | Home |
| --- | --- |
| Install steps | `getting-started/installation` |
| Auto-imports, aliases, type imports in Nuxt | `getting-started/nuxt-module` |
| Schema, input vs output, initial values, paths, baseline | `getting-started/core-concepts` |
| Validation triggers, config, debounce, stale results | `guides/validation` |
| Rendering and adding errors, when errors change | `guides/errors` |
| Submit and reset behavior | `guides/submission-and-reset` |
| Member tables of the form, fields, and array fields | `api/*` |
| The three bindings and the error helpers | `integrations/overview` |

If you are about to write a paragraph that exists elsewhere, link to it.

## Writing rules

- Start a page with what it is for. Skip introductions about why forms are hard.
- One idea per heading. Headings are linked to, so rename them carefully.
- Code samples import from `notform`. In Nuxt the reader deletes that line, and the installation page says so.
- Prefer a live demo to a pasted full example. The demo shows its source from the real file, so it cannot drift.
- Internal links are absolute (`/docs/guides/validation#configure-a-field`). The link checker fails the build on a broken one, and `python3 docs/tools/check-links.py` (from the repo root) finds broken links, anchors, demo references, and skill pages before you push.

## Moving or renaming a page

1. Move the file. Nuxt Content strips the numeric prefixes, so `3.recipes/1.server-errors.md` is `/docs/recipes/server-errors`.
2. Add the old URL to `shared/redirects.ts`.
3. Update links to it, the section descriptions in `shared/site.ts`, and `.agents/skills/notform/SKILL.md`.

## Live demos

A demo runs in an iframe from `/demos/<library>/`. Each library is a separate small Vite app in `docs/demos/<library>`, built into `docs/public/demos/<library>`. That keeps one library's styles, resets, and plugins out of the docs site, and the site's out of the demo. The docs site never imports a demo library.

```text
docs/demos/
  shared/harness.ts      # picks the example from the URL hash, syncs theme, reports height
  shared/base.css        # layout rules every demo needs
  <library>/
    package.json
    vite.config.ts
    index.html
    src/main.ts          # installs the library's plugins, calls mountDemo()
    src/App.vue          # the library's root component (<UApp>, <v-app>, ...)
    src/style.css
    src/examples/*.vue   # one runnable component per example
```

Use one in Markdown:

```md
::docs-demo{library="vuetify" name="text" min-height="520"}
::
```

`name` is the file name in `src/examples`. `min-height` is optional, in pixels. Set it when the demo opens a popup, such as a select menu, because the iframe clips what overflows it. The component under `app/components/content/docs-demo.vue` shows the preview in Nuxt UI's `ProseCodePreview` and loads the example's source, as raw text, only when that demo is on the page.

### Add an example

1. Create `docs/demos/<library>/src/examples/<name>.vue`. It must run on its own: import `notform`, define the schema and `useForm`, and render the form. Show submitted data in the page, because `console.log` is invisible in an iframe.
2. Reference it from a page with `::docs-demo`.

### Add a library

1. Copy the closest app in `docs/demos`, for example `vuetify`, and rename the package to `@notform/demo-<library>`.
2. Install the library's plugins in `src/main.ts`, and wrap the example in the library's root component in `src/App.vue`.
3. Make `vite.config.ts` use `base: '/demos/<library>/'` and `outDir: '../../public/demos/<library>'`.
4. Pass the theme through: the harness toggles the `dark` class on `<html>`, and calls `onTheme` for libraries that keep their own theme state.
5. Add examples and the integration page.

### Run them

```bash
pnpm --filter docs demos:build     # build every demo once
pnpm --filter docs demos:watch     # rebuild on change, next to `nuxt dev`
pnpm --filter docs dev             # builds the demos, then starts Nuxt
```

`docs/public/demos` is generated and ignored by git. The shadcn-vue demo also needs its generated components: see `docs/demos/shadcn-vue/README.md`.

## Adding an integration page

Every library page has the same outline, so a reader who knows one page knows them all. Start from this and keep the headings:

```md
---
title: <Library>
description: Use NotForm with <Library> inputs, including text, textarea, select, checkbox, radio group, switch, and array fields.
---

<Two sentences: what the library provides, and that NotForm owns the state.>

## Setup

<Install or register steps, which of the library's own form components to avoid,
and any naming conflict with NotForm's components.>

## Bindings

| Control | Pattern | Binding |
| --- | --- | --- |
| `<Component>` | [Native events](/docs/integrations/overview#the-three-bindings) | `v-model="field.model" v-bind="field.events"` |

<Use the three patterns from the overview: Native events, Value events, Manual.>

## Showing errors

<How the library renders errors, and which helper from the overview feeds it.>

## Examples

### Text, textarea and select

::docs-demo{library="<library>" name="text"}
::

### Checkbox, checkbox group, radio group and switch

::docs-demo{library="<library>" name="choices"}
::

### Array field

::docs-demo{library="<library>" name="array"}
::

## Notes

<Gotchas specific to this library, as a short list.>
```

Keep the three examples identical in behavior across libraries: same fields, same schema, same messages. Differences between pages should come only from the library.
