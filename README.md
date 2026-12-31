<div align="center">
  <img alt="NotForm logo" src="https://notform.favorodera.dev/logo.svg" width="50" height="50">
  <h1>NotForm</h1>
  <p>Vue forms without the friction</p>
</div>

<a href="https://notform.favorodera.dev/">
  <img alt="Five steps, each with its line of code above a working form: pick a field, connect your input, show its error, move a row with its error, and send valid data." src="./docs/public/notform.gif" width="1200">
</a>

NotForm is a headless form library. It holds the state, and you keep the markup.

- **Any schema.** Zod, Valibot, ArkType, or another [Standard Schema](https://standardschema.dev) library.
- **Lists that stay correct.** Move or remove a row, and [every error stays with its own row](https://notform.favorodera.dev/docs/learn/lists).
- **No late answers.** When a slow check finishes after the value has changed, [its result is ignored](https://notform.favorodera.dev/blog/late-answers).
- **Full types.** A wrong path or value is a type error.
- **Any UI.** Plain HTML, [Nuxt UI](https://notform.favorodera.dev/docs/ui-libraries/nuxt-ui), [shadcn-vue](https://notform.favorodera.dev/docs/ui-libraries/shadcn-vue), [Reka UI](https://notform.favorodera.dev/docs/ui-libraries/reka-ui), [ui-sdk](https://notform.favorodera.dev/docs/ui-libraries/ui-sdk) or [your own components](https://notform.favorodera.dev/docs/ui-libraries/any-component).

## Get started

| Package | Works with | Guide |
| --- | --- | --- |
| [`notform`](./packages/vue) | Vue 3.5 or newer | [Vue quick start](https://notform.favorodera.dev/docs/get-started/vue) |
| [`@notform/nuxt`](./packages/nuxt) | Nuxt 4 | [Nuxt quick start](https://notform.favorodera.dev/docs/get-started/nuxt) |

## Contributing

Ask a question or share an idea in [Discussions](https://github.com/favorodera/notform/discussions). To work on the code, read [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

MIT © [Favour Emeka](https://github.com/favorodera)
