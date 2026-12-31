<div align="center">
  <img alt="NotForm logo" src="https://notform.favorodera.dev/logo.svg" width="50" height="50">
  <h1>NotForm</h1>
  <p>Vue forms without the friction</p>
</div>

<a href="https://notform.favorodera.dev/">
  <img alt="Five steps, each with its line of code above a working form: pick a field, connect your input, show its error, move a row with its error, and send valid data." src="./docs/public/notform.gif" width="1200">
</a>

NotForm is a form library for Vue and Nuxt. You bring a schema and your own inputs. It takes care of the values, the errors, the rows and the slow checks in between.

It needs Vue 3.5 or newer. For Nuxt, there is [`@notform/nuxt`](./packages/nuxt). The [docs](https://notform.favorodera.dev/docs) have the setup and dozens of examples to try.

## What you get

- **Your schema, without an adapter.** Zod, Valibot, ArkType, or anything else that implements [Standard Schema](https://standardschema.dev).
- **Rows that keep their errors.** Move or remove a row, and its errors and touched state stay with the right one.
- **No answers from the past.** When a slow check comes back about a value that is no longer there, the form ignores it.
- **Types from the schema.** A wrong path or a wrong value is a type error.
- **Your markup.** NotForm renders a `<form>`, and a `<span>` for an error. Use plain HTML, [Nuxt UI](https://notform.favorodera.dev/docs/ui-libraries/nuxt-ui), [shadcn-vue](https://notform.favorodera.dev/docs/ui-libraries/shadcn-vue), [Reka UI](https://notform.favorodera.dev/docs/ui-libraries/reka-ui), [ui-sdk](https://notform.favorodera.dev/docs/ui-libraries/ui-sdk) or [your own components](https://notform.favorodera.dev/docs/ui-libraries/any-component).

## Where to go

- [Quick start for Vue](https://notform.favorodera.dev/docs/get-started/vue)
- [Quick start for Nuxt](https://notform.favorodera.dev/docs/get-started/nuxt)
- [Questions and ideas](https://github.com/favorodera/notform/discussions)

## Packages

| Package                            | Description                                                |
| ---------------------------------- | ---------------------------------------------------------- |
| [`notform`](./packages/vue)       | Core Vue 3 form state, validation, and headless components |
| [`@notform/nuxt`](./packages/nuxt) | Nuxt integration with auto-imports                         |

## Development

This repository is a pnpm workspace managed with Turborepo.

See [CONTRIBUTING.md](./CONTRIBUTING.md) for development and contribution guidelines.

## License

MIT © [Favour Emeka](https://github.com/favorodera)
