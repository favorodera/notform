<div align="center">
  <img alt="NotForm logo" src="https://notform.favorodera.dev/logo.svg" width="50" height="50">
  <h1>NotForm for Nuxt</h1>
  <p>Vue forms without the friction, and without the imports</p>
</div>

<a href="https://notform.favorodera.dev/docs/get-started/nuxt">
  <img alt="Five steps, each with its line of code above a working form: pick a field, connect your input, show its error, move a row with its error, and send valid data." src="https://notform.favorodera.dev/notform.gif" width="1200">
</a>

NotForm is a form library for Vue and Nuxt. You bring a schema and your own inputs. It takes care of the values, the errors, the rows and the slow checks in between.

This module brings it to Nuxt 4. Install `@notform/nuxt` and add it to `modules` in `nuxt.config.ts`. NotForm's components and `useForm` are then imported for you. The [quick start](https://notform.favorodera.dev/docs/get-started/nuxt) takes you from there to a working form.

## What the module adds

- **Auto-imports.** `useForm`, `Form`, `Field`, `ArrayField` and `ErrorMessage` work in every page and component.
- **Other names if you need them.** When your app already has a `Form`, [give NotForm's another name](https://notform.favorodera.dev/docs/reference/nuxt-module#aliases).
- **The same API.** Everything in the docs works the same way in Nuxt. The types come from `@notform/nuxt` too.

## What you get

- **Your schema, without an adapter.** Zod, Valibot, ArkType, or anything else that implements [Standard Schema](https://standardschema.dev).
- **Rows that keep their errors.** Move or remove a row, and its errors and touched state stay with the right one.
- **No answers from the past.** When a slow check comes back about a value that is no longer there, the form ignores it.
- **Types from the schema.** A wrong path or a wrong value is a type error.
- **Your markup.** Use plain HTML, [Nuxt UI](https://notform.favorodera.dev/docs/ui-libraries/nuxt-ui), [shadcn-vue](https://notform.favorodera.dev/docs/ui-libraries/shadcn-vue), [Reka UI](https://notform.favorodera.dev/docs/ui-libraries/reka-ui), [ui-sdk](https://notform.favorodera.dev/docs/ui-libraries/ui-sdk) or [your own components](https://notform.favorodera.dev/docs/ui-libraries/any-component).

## Where to go

- [Quick start for Nuxt](https://notform.favorodera.dev/docs/get-started/nuxt)
- [Module options](https://notform.favorodera.dev/docs/reference/nuxt-module)
- [Questions and ideas](https://github.com/favorodera/notform/discussions)

## License

MIT © [Favour Emeka](https://github.com/favorodera)
