<div align="center">
  <img alt="NotForm logo" src="https://notform.favorodera.dev/favicon.svg" width="50" height="50">
  <h1>NotForm Documentation</h1>
  <p>Vue forms without the friction</p>
</div>

The [documentation site](https://notform.favorodera.dev/) for NotForm, built with Nuxt, Nuxt Content, and Nuxt UI.

## Development

```bash
pnpm --filter docs dev       # builds the live demos, then starts Nuxt
pnpm --filter docs build     # production build
pnpm --filter docs lint
pnpm --filter docs typecheck
```

Pages are Markdown in `content/docs`. Live demos are small separate apps in `demos`, embedded as iframes. How both work, and how to add a page, an example, or an integration, is in [CONTRIBUTING.md](./CONTRIBUTING.md).

Documentation pages are served from `/api/content/*` on demand, so the browser never downloads the content database.

## License

MIT © [Favour Emeka](https://github.com/favorodera)
