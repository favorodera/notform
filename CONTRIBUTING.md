# Contributing to NotForm

By participating, you agree to follow the [Code of Conduct](./CODE_OF_CONDUCT.md).

## Setup

Requires Node.js 24 or later and pnpm 12 (both pinned in `package.json`).

```bash
git clone https://github.com/favorodera/notform.git
cd notform
pnpm install
pnpm dev
```

| Path | Contents |
| --- | --- |
| `packages/vue` | `notform`, the core package |
| `packages/nuxt` | `@notform/nuxt`, the Nuxt module |
| `docs` | Documentation site |

## Before you open a pull request

Run the checks CI runs:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Or run all of them at once with `pnpm ready`.

- Add or update tests in `packages/vue/tests` when you change behavior.
- Update the docs in `docs/content/docs` when you change the public API. Code shown in the docs lives in `docs/examples`, and its tests in `docs/tests/examples`.
- If you add, rename, or remove a docs page, update the page table in `.agents/skills/notform/SKILL.md`. Both packages ship this skill.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org) with the appropriate scopes for example:

```text
fix(nuxt): resolve alias conflict
feat(vue): add field reset
docs: update installation guide
```

## Pull requests

Keep each pull request focused on one change, fill in the template, and link the issue it addresses.

## Issues and questions

Search existing issues first, then use the bug report or feature request template. A bug report needs a minimal reproduction. For questions and ideas, use [GitHub Discussions](https://github.com/favorodera/notform/discussions).