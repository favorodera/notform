# Changelog

## v4.2.1 [2027-01-02]

[compare changes](https://github.com/favorodera/notform/compare/v4.2.0...v4.2.1)

### Bug Fixes

- **vue:** Stop validating as soon as the checked value changes ([83de54d](https://github.com/favorodera/notform/commit/83de54d))

  isValidating stayed true until the old request returned, so a button disabled on it
  stayed blocked for a value nobody was checking. A field check now stops counting when
  its own value changes. Checks that will run again still count.


### Documentation

- Rewrite the readmes around a gif and add npm keywords ([d8f3384](https://github.com/favorodera/notform/commit/d8f3384))
- Drop the mention of an import the nuxt readme no longer shows ([3ca603d](https://github.com/favorodera/notform/commit/3ca603d))
- Shorten the readmes and remove repetition ([e955d19](https://github.com/favorodera/notform/commit/e955d19))

### Chores

- **deps:** Update patch dependencies ([e6a0d99](https://github.com/favorodera/notform/commit/e6a0d99))
- **deps:** Update pnpm to v12.31.0 ([cfc3498](https://github.com/favorodera/notform/commit/cfc3498))
- **deps:** Update @favorodera/eslint-config to v7 ([3193da3](https://github.com/favorodera/notform/commit/3193da3))

  Turn on the vitest and vue rules, which are opt-in since v6, and drop the overrides
  v7 no longer needs. Rename the private root package to notform-monorepo: pnpm refuses
  to install while the root and packages/vue share a name and a version.

- **deps:** Update @favorodera/eslint-config to v7.1 ([25123e3](https://github.com/favorodera/notform/commit/25123e3))

  It supports Node.js 24 to 26 again, like the packages here.

### ❤️ Contributors

- Favour Emeka <favorodera@gmail.com>


## v4.2.0 [2026-12-27]

[compare changes](https://github.com/favorodera/notform/compare/v4.1.3...v4.2.0)

### Features

- Ship the agent skill with both packages ([7881912](https://github.com/favorodera/notform/commit/7881912))
- Add ErrorMessage, turn browser checks off by default and copy values that are set ([ecd1dbe](https://github.com/favorodera/notform/commit/ecd1dbe))

  FieldError stays as a deprecated alias of ErrorMessage. setValue and field.model
  now store a copy, so the form no longer shares objects with the caller.


### Bug Fixes

- **vue:** Keep field errors when another field changes during a check ([f0cbe26](https://github.com/favorodera/notform/commit/f0cbe26))

  A value change used to discard every running check, so a slow check lost its error as soon as the user typed in another field. The check now runs again with the latest values, follows list rows that move, and is cancelled when its row is removed. validate() also runs again when a value changes underneath it.

- **vue:** Cancel a submit when the component is removed ([013f2c5](https://github.com/favorodera/notform/commit/013f2c5))

  Leaving the page while a submit was still validating ran the check again and then called onSubmit. The cleanup now ends the submit attempt, as reset() does.

- **nuxt:** Let the app's own components and composables win ([95823cf](https://github.com/favorodera/notform/commit/95823cf))

  The module registered its names above the app's, so a Form.vue or useForm in the app was replaced. The app's versions now win; use notform.aliases to register NotForm's under other names.

- **vue:** Keep a check cancellable until its result is used ([7c3e580](https://github.com/favorodera/notform/commit/7c3e580))

  A reset or a removed row right after a check finished could not cancel it, so an old error came back.

- Record the lowercase names of two renamed files ([959d437](https://github.com/favorodera/notform/commit/959d437))

### Refactors

- Move misplaced files and clarify names ([258b17b](https://github.com/favorodera/notform/commit/258b17b))

  Test schemas and the schema contract test now live with the tests. src/types.ts is public-types.ts; the notform/types export is unchanged.

- Use kebab-case for the playground and test fixture files ([96d7cf7](https://github.com/favorodera/notform/commit/96d7cf7))

### Documentation

- Explain how to reach the internal form members ([2645210](https://github.com/favorodera/notform/commit/2645210))

  UseFormInstance narrows the type on purpose. The members it leaves out stay available by casting to FormInstance.

- Remove the install command from the landing page ([7b655a0](https://github.com/favorodera/notform/commit/7b655a0))

### Chores

- **deps:** Update @favorodera/eslint-config to v5 ([a8eac27](https://github.com/favorodera/notform/commit/a8eac27))

  Turn off jsonc/array-bracket-newline for package.json files, where pnpm's own formatting conflicts with it.

- Tidy test config and formatting ([267d9ff](https://github.com/favorodera/notform/commit/267d9ff))

### ❤️ Contributors

- Favour Emeka <favorodera@gmail.com>


## v4.1.3 [2026-12-25]

[compare changes](https://github.com/favorodera/notform/compare/v4.1.2...v4.1.3)

### Documentation

- **notform:** Clarify Form button type rules ([6b2c441](https://github.com/favorodera/notform/commit/6b2c441))

  Buttons inside Form submit by default, which can
  cause unexpected form submissions.

  - Explain default form submit behavior for buttons
  - Specify when to use button, submit, or reset


### Chores

- **deps:** Bump @favorodera/eslint-config to v4 ([7d7b654](https://github.com/favorodera/notform/commit/7d7b654))

  - Align formatting with updated ESLint rules
  - Use concise arrow syntax for functions and maps

- **deps:** Update non-major dependencies ([0985fc5](https://github.com/favorodera/notform/commit/0985fc5))
- **deps:** Update workspace deps and policy ([bad2415](https://github.com/favorodera/notform/commit/bad2415))

  - Add `nuxt-site-config` to catalog and docs
  - Exclude `@vercel/*` from pnpm trust policy
  - Unpin `@vitejs/plugin-vue` for 6.x updates

### ❤️ Contributors

- Favour Emeka <favorodera@gmail.com>


## v4.1.2 [2026-12-08]

[compare changes](https://github.com/favorodera/notform/compare/v4.1.1...v4.1.2)

### Bug Fixes

- **nuxt:** Allow Nuxt 4.0+ as peer dependency ([8fad99a](https://github.com/favorodera/notform/commit/8fad99a))

  `@notform/nuxt` previously required Nuxt 4.7.0 or later, which
  blocked projects on earlier Nuxt 4 releases from using the package.

  - Lower Nuxt peer dependency range to `^4.0.0`
  - Update Nuxt module compatibility metadata

### ❤️ Contributors

- Favour Emeka <favorodera@gmail.com>


## v4.1.1 [2026-12-08]

[compare changes](https://github.com/favorodera/notform/compare/v4.1.0...v4.1.1)

### Features

- **nuxt:** ⚠️  Bump minimum Nuxt version to 4.7.0 ([9f9f3ea](https://github.com/favorodera/notform/commit/9f9f3ea))

  The module now requires Nuxt 4.7.0 or later to ensure full compatibility with current Nuxt features and runtime requirements.

  - Require Nuxt 4.7.0 or higher in module meta
  - Update minimum version requirement in docs

  BREAKING CHANGE: Nuxt 4.7.0 or higher is now required. Users running older versions of Nuxt 4 must upgrade.


### Bug Fixes

- **nuxt:** Restrict nuxt compatibility to ^4.7.0 ([e735653](https://github.com/favorodera/notform/commit/e735653))

  Cap the supported Nuxt version range to major version 4
  to avoid implicit compatibility with future major releases.

  - Restrict nuxt compatibility range to ^4.7.0
  - Update lockfile dependencies


### Documentation

- **assets:** Update branding and favicon assets ([7db55fe](https://github.com/favorodera/notform/commit/7db55fe))

  Switch site logos and favicons to light/dark mode aware
  SVG assets and update site metadata for theme support.

  - Use theme-aware SVG logos across documentation
  - Add light and dark mode theme-color meta tags
  - Update Nuxt favicon links and schema logo path
  - Remove unused high-resolution PNG icons

- Clarify nuxt types and reproduction links ([87d0976](https://github.com/favorodera/notform/commit/87d0976))

  Help users import types correctly in Nuxt and provide
  targeted starter templates for issue reproductions.

  - Document explicit type imports for Nuxt
  - Add Vue 3 and Nuxt 4 StackBlitz starters


### Chores

- **deps:** Update non-major dependencies ([ed4eb1b](https://github.com/favorodera/notform/commit/ed4eb1b))
- **deps:** Update lockfile for nuxt-ui demo ([0605081](https://github.com/favorodera/notform/commit/0605081))
- **deps:** Bump project dependencies ([6708cac](https://github.com/favorodera/notform/commit/6708cac))

  Update workspace dependencies across catalogs and lockfile.

  - Update Nuxt and ecosystem packages
  - Upgrade Vue Router and Lucide icons
  - Refresh Rollup and Rolldown binaries

- **nuxt:** Remove nuxt peer dependency ([e863a0f](https://github.com/favorodera/notform/commit/e863a0f))

  Remove the unused nuxt peer dependency declaration from the package
  configuration.

- **deps:** Update peer dependencies for nuxt and vue ([760cdad](https://github.com/favorodera/notform/commit/760cdad))

  - Add nuxt ^4.0.0 peer dependency to nuxt package
  - Require vue ^3.5.0 peer dependency in vue package
  - Update installation docs to match requirements

- **deps:** Update non-major dependencies ([42a05df](https://github.com/favorodera/notform/commit/42a05df))
- **deps:** Pin @vitejs/plugin-vue to 6.0.11 ([0ead07b](https://github.com/favorodera/notform/commit/0ead07b))

  Pin `@vitejs/plugin-vue` to exact version 6.0.11 to prevent automatic
  upgrades to 6.1.1, which has unresolved issues.

  - Pin `@vitejs/plugin-vue` to exact version 6.0.11
  - Prevent auto-upgrades to version 6.1.1


#### ⚠️ Breaking Changes

- **nuxt:** ⚠️  Bump minimum Nuxt version to 4.7.0 ([9f9f3ea](https://github.com/favorodera/notform/commit/9f9f3ea))

  The module now requires Nuxt 4.7.0 or later to ensure full compatibility with current Nuxt features and runtime requirements.

  - Require Nuxt 4.7.0 or higher in module meta
  - Update minimum version requirement in docs

  BREAKING CHANGE: Nuxt 4.7.0 or higher is now required. Users running older versions of Nuxt 4 must upgrade.

### ❤️ Contributors

- Favour Emeka <favorodera@gmail.com>


## v4.1.0 [2026-11-28]

[compare changes](https://github.com/favorodera/notform/compare/v4.0.2...v4.1.0)

### Features

- **nuxt:** Re-export notform types ([d1b6598](https://github.com/favorodera/notform/commit/d1b6598))

  Nuxt applications can now import types directly from @notform/nuxt
  without needing notform as a direct dependency.

  - Re-export notform types from @notform/nuxt
  - Export ./types subpath from notform
  - Update documentation and snippets for Nuxt


### Chores

- Update vscode, ci, and pnpm config ([149ffc1](https://github.com/favorodera/notform/commit/149ffc1))

  - Remove Vercel status dispatch from CI
  - Enable ESLint flat config and en-GB cSpell
  - Enable `catalogMode` and `catalogPrune` in pnpm
  - Apply LF line endings to `pnpm-lock.yaml`

### ❤️ Contributors

- Favour Emeka <favorodera@gmail.com>


## v4.1.0-alpha.0 [2026-11-28]

[compare changes](https://github.com/favorodera/notform/compare/v4.0.2...v4.1.0-alpha.0)

### Features

- **nuxt:** Re-export notform types ([d1b6598](https://github.com/favorodera/notform/commit/d1b6598))

  Nuxt applications can now import types directly from @notform/nuxt
  without needing notform as a direct dependency.

  - Re-export notform types from @notform/nuxt
  - Export ./types subpath from notform
  - Update documentation and snippets for Nuxt


### Chores

- Update vscode, ci, and pnpm config ([149ffc1](https://github.com/favorodera/notform/commit/149ffc1))

  - Remove Vercel status dispatch from CI
  - Enable ESLint flat config and en-GB cSpell
  - Enable `catalogMode` and `catalogPrune` in pnpm
  - Apply LF line endings to `pnpm-lock.yaml`

### ❤️ Contributors

- Favour Emeka <favorodera@gmail.com>


## v4.0.2 [2026-11-23]

[compare changes](https://github.com/favorodera/notform/compare/v4.0.1...v4.0.2)

### Documentation

- Require package scope in PR title template ([893109d](https://github.com/favorodera/notform/commit/893109d))

### Chores

- Update workspace config and issue templates ([75cd45f](https://github.com/favorodera/notform/commit/75cd45f))

  Clean up project configuration and streamline contribution templates.

  - Remove release age exclusions in workspace config
  - Simplify reproduction steps in bug report template

- **deps:** Update non-major dependencies ([4483567](https://github.com/favorodera/notform/commit/4483567))

### ❤️ Contributors

- Favour Emeka <favorodera@gmail.com>


## v4.0.1 [2026-11-19]

[compare changes](https://github.com/favorodera/notform/compare/v4.0.0...v4.0.1)

### Bug Fixes

- **docs:** Update documentation site domain ([5254277](https://github.com/favorodera/notform/commit/5254277))

  - Point doc URLs to new custom domain
  - Update author profile URL references


### Documentation

- **contributing:** Update changelog inclusion list for chore commits ([2223d42](https://github.com/favorodera/notform/commit/2223d42))
- **contributing:** Update hidden commit types in changelog docs ([0e17fd7](https://github.com/favorodera/notform/commit/0e17fd7))

### Chores

- **deps:** Update non-major dependencies ([3f6650d](https://github.com/favorodera/notform/commit/3f6650d))
- **deps:** Update non-major dependencies ([f6bcdd2](https://github.com/favorodera/notform/commit/f6bcdd2))
- **deps:** Update eslint config and remove nuxt-llms ([fa11380](https://github.com/favorodera/notform/commit/fa11380))

  - Update @favorodera/eslint-config to 3.6.0
  - Remove unused nuxt-llms dependency as its now auto bundled with the seo package
  - Drop obsolete eslint rule overrides
  - Apply updated lint and formatting rules

- Update dependencies and configuration ([ffcf50d](https://github.com/favorodera/notform/commit/ffcf50d))

  - Updated `relizy` to version 2.2.1 and added `nuxtseo-devtools-host` at version 1.0.2 in `pnpm-workspace.yaml`.
  - Modified `buildCmd` in `relizy.config.ts` to filter builds for packages.
  - Enhanced changelog templates in `relizy.config.ts` for better clarity.
  - Set types for `build`, `ci`, and `test` to false in `relizy.config.ts`.
  - Added dependency on `build` for the `play` task in `turbo.json`.

- **config:** Remove redundant packages property from relizy config ([376852b](https://github.com/favorodera/notform/commit/376852b))
- **deps:** Update non-major dependencies ([2d2ebd8](https://github.com/favorodera/notform/commit/2d2ebd8))
- **deps:** Update node.js to v26 ([511b7b3](https://github.com/favorodera/notform/commit/511b7b3))
- **deps:** Update Node.js engine constraints for Node 26 support ([45a70e7](https://github.com/favorodera/notform/commit/45a70e7))
- **deps:** Bump catalog deps and release config ([1786bb7](https://github.com/favorodera/notform/commit/1786bb7))

  Track dependency updates in future releases by
  enabling dependency commits in `relizy.config.ts`.

  - Update catalog dependency versions
  - Adjust minimum release age exclusions


### 🎨 Styles

- **playground:** Fix nested CSS self-selectors ([1bf24f2](https://github.com/favorodera/notform/commit/1bf24f2))

  - Target parent elements instead of descendants
  - Nest .state child rules consistently

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v4.0.1-alpha.0 [2026-11-17]

[compare changes](https://github.com/favorodera/notform/compare/v4.0.0...v4.0.1-alpha.0)

### Bug Fixes

- **docs:** Update documentation site domain ([5254277](https://github.com/favorodera/notform/commit/5254277))

  - Point doc URLs to new custom domain
  - Update author profile URL references


### Chores

- Update dependencies and configuration ([ffcf50d](https://github.com/favorodera/notform/commit/ffcf50d))

  - Updated `relizy` to version 2.2.1 and added `nuxtseo-devtools-host` at version 1.0.2 in `pnpm-workspace.yaml`.
  - Modified `buildCmd` in `relizy.config.ts` to filter builds for packages.
  - Enhanced changelog templates in `relizy.config.ts` for better clarity.
  - Set types for `build`, `ci`, and `test` to false in `relizy.config.ts`.
  - Added dependency on `build` for the `play` task in `turbo.json`.


### 🎨 Styles

- **playground:** Fix nested CSS self-selectors ([1bf24f2](https://github.com/favorodera/notform/commit/1bf24f2))

  - Target parent elements instead of descendants
  - Nest .state child rules consistently

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v3.0.1...v4.0.0

[compare changes](https://github.com/favorodera/notform/compare/v3.0.1...v4.0.0)

### Added

- **core:** Add core types and issue helpers ([453287e](https://github.com/favorodera/notform/commit/453287e))

  - Define schema and component types for v4
  - Add support for Standard Schema specification
  - Add utility functions for issue path matching

- **nuxt:** Add Nuxt module for NotForm ([f57f7ec](https://github.com/favorodera/notform/commit/f57f7ec))

  - Enable seamless NotForm integration in Nuxt apps
  - Auto-import components and composables
  - Allow aliasing component and composable names
  - Update workspace setup and ESLint rules

- **vue:** Add core form and field handling ([c3e164e](https://github.com/favorodera/notform/commit/c3e164e))

  - Add useForm composable and state factories
  - Add Form and Field components for reactive forms
  - Export Vue primitives and update playground app

- **vue:** Add form validation and submission ([fbf097e](https://github.com/favorodera/notform/commit/fbf097e))

  - Manage async runs and prevent stale validations
  - Add submit handling and submission tracking
  - Expose form dirty, valid, and submitted states
  - Wire submit events to the form component

- **vue:** Add touched state tracking and field events ([d829868](https://github.com/favorodera/notform/commit/d829868))

  - Track touched state for fields and whole form
  - Expose event handlers on fields for validation
  - Invalidate validation on schema and value changes

- **vue:** Add validation states and error helpers ([3a7736a](https://github.com/favorodera/notform/commit/3a7736a))

  - Add isValidating and errors state to fields
  - Expose getFieldErrors and setError on form
  - Allow checking validation status across scopes

- **vue:** Add FieldError component and form reset ([76810be](https://github.com/favorodera/notform/commit/76810be))

  - add FieldError component for error display
  - implement form reset to clear form state
  - export FieldError component and its types

- **vue:** Add ArrayField component and factory ([78e5699](https://github.com/favorodera/notform/commit/78e5699))

  - introduce ArrayField component for array handling
  - add createArrayField reactive factory function
  - export array field component and public types

- **vue:** Support dynamic array fields ([9e5881d](https://github.com/favorodera/notform/commit/9e5881d))

  - Enable dynamic form lists with array mutations
  - Keep field identity and state across renders
  - Preserve validation issues across list updates
  - Add FieldError to simplify error rendering

- **docs:** Add documentation site and playground ([2bad47b](https://github.com/favorodera/notform/commit/2bad47b))

  - Add docs site with interactive REPL playground
  - Export UseFormInstance type for type inference
  - Include FieldError in Nuxt module auto-imports
  - Add scripts to sync playground worker files

- **docs:** Update content and components for v4 ([8b8a8a4](https://github.com/favorodera/notform/commit/8b8a8a4))

  - Introduce AppCard component for better content display
  - Overhaul ArrayField item removal logic
  - Update getting started content for v4
  - Revamp landing page features
  - Adjust app config and dependencies

- **deps:** Restrict pnpm version to <13.0.0 ([41be96d](https://github.com/favorodera/notform/commit/41be96d))
- **v4:** Replace implicit form context with explicit field instances ([#114](https://github.com/favorodera/notform/pull/114))

### Fixed

- **vue:** Make disposed fields and scopes inert ([7eaff5f](https://github.com/favorodera/notform/commit/7eaff5f))

  - Prevent stale handles from writing to form state
  - Ignore mutations and validation on disposed fields
  - Mark fields created from disposed scopes as inert


### Refactors

- **workspace:** Prepare repository for v4 rewrite ([45add4c](https://github.com/favorodera/notform/commit/45add4c))

  - Remove legacy docs and Nuxt module packages
  - Clear core package components and composables
  - Add local playground for core package
  - Update workspace config and dependencies

- **packages:** Rename core to vue ([a3ec15a](https://github.com/favorodera/notform/commit/a3ec15a))

  - Align package name with framework targeting
  - Prepare directory structure for v4 release

- **vue:** Simplify playground layout ([f1898a8](https://github.com/favorodera/notform/commit/f1898a8))

  - Simplify App.vue template in playground
  - Remove unused playground components
  - Add dedicated index.css stylesheet
  - Remove unused Zod catalog dependency

- **vue:** Clean up form and field API types ([f354193](https://github.com/favorodera/notform/commit/f354193))

  - Limit useForm return to safe public methods
  - Remove redundant helper methods on array items
  - Improve field validation result generic typing

- **repo:** Update project name to notform ([5e550ff](https://github.com/favorodera/notform/commit/5e550ff))

  - Standardize monorepo references to notform
  - Remove unused CSS and page transitions in docs
  - Update docs metadata for clarity


### Documentation

- **app:** Update header UI variants to subtle ([01fc2c1](https://github.com/favorodera/notform/commit/01fc2c1))

  - Use subtle variant for header badge and toggle
  - Fix formatting in TOC footer links

- **app:** Add footer component ([698830b](https://github.com/favorodera/notform/commit/698830b))

  - Display copyright and license details
  - Include footer across doc layouts

- **docs:** Remove raw markdown endpoint and update configuration ([a28ff30](https://github.com/favorodera/notform/commit/a28ff30))

  - Remove legacy raw markdown server route
  - Update path logic for markdown assets
  - Consolidate documentation configuration settings

- **installation:** Add installation guide ([eb057e4](https://github.com/favorodera/notform/commit/eb057e4))

  - Detail requirements and package manager options
  - Cover Vue 3, Vite, and Nuxt 4 setup
  - Add usage examples with Standard Schema

- **quickstart:** Add quickstart guide ([92414ac](https://github.com/favorodera/notform/commit/92414ac))

  - Provide step-by-step sign-in form tutorial

- **nuxt:** Add guide for Nuxt module ([bfe6a59](https://github.com/favorodera/notform/commit/bfe6a59))

  - Explain installation and auto-imported items
  - Document aliases to resolve naming conflicts
  - Add guidance on importing types and SSR setup

- **getting-started:** Introduce core concepts of NotForm ([fb6770c](https://github.com/favorodera/notform/commit/fb6770c))

  - Explain fundamental ideas like schemas and fields
  - Detail what happens on user input and submission
  - Provide a glossary of key terms

- **config:** Temporarily disable link checker errors ([2df88f8](https://github.com/favorodera/notform/commit/2df88f8))
- **guides:** Add navigation file for guides section ([1284060](https://github.com/favorodera/notform/commit/1284060))
- **vscode:** Add shadcn to spelling dictionary ([7441a19](https://github.com/favorodera/notform/commit/7441a19))
- **guides:** Add guide for binding inputs ([0907450](https://github.com/favorodera/notform/commit/0907450))

  - Document input binding patterns for NotForm
  - Cover native controls, files, and accessibility

- **guides:** Add guide for schema input and output ([8b854f8](https://github.com/favorodera/notform/commit/8b854f8))

  - explain input and output shape distinction
  - document SchemaInput and SchemaOutput helpers

- **guides:** Add validation guide ([91e67f6](https://github.com/favorodera/notform/commit/91e67f6))

  - Cover triggers, presets, and eager/lazy modes
  - Explain debounce, async rules, and stale state
  - Detail explicit validation and reactive schemas

- **eslint:** Ignore vue/no-root-v-if in markdown ([5517fdf](https://github.com/favorodera/notform/commit/5517fdf))

  - Allow root v-if directives in doc code snippets

- **config:** Fail build on broken links ([c4c3c03](https://github.com/favorodera/notform/commit/c4c3c03))
- **guides:** Add error handling documentation ([556300a](https://github.com/favorodera/notform/commit/556300a))

  - Explain rendering field and form-level errors
  - Detail server errors and error state lifecycle
  - Add examples for accessible error markup

- **guides:** Add submission and reset guide ([3a13cf0](https://github.com/favorodera/notform/commit/3a13cf0))

  - Explain form submission lifecycle and errors
  - Detail programmatic submission and validation
  - Cover form reset mechanics and baselines

- **guides:** Add form state guide ([c355ca0](https://github.com/favorodera/notform/commit/c355ca0))

  - Document form and field reactive state
  - Explain common patterns and isValid pitfalls

- **guides:** Add array fields guide ([5eaf4c2](https://github.com/favorodera/notform/commit/5eaf4c2))

  - Document how to build repeatable form sections.
  - Explain item identity, validation, and nesting.

- **guides:** Add TypeScript guide ([a3fb2ec](https://github.com/favorodera/notform/commit/a3fb2ec))

  - Document path inference and schema types
  - Explain typing reusable components and props

- **guides:** Update typescript guide examples ([1f9749f](https://github.com/favorodera/notform/commit/1f9749f))

  - Fix linting for vue prop mutations in docs
  - Add missing form component example snippet
  - Update workspace spellcheck dictionary

- **examples:** Remove file names from code blocks ([2c26aa1](https://github.com/favorodera/notform/commit/2c26aa1))
- **recipes:** Add navigation configuration ([90f1bcf](https://github.com/favorodera/notform/commit/90f1bcf))

  - define section title and hide icon in navigation

- **recipes:** Add server errors recipe ([04b7fb4](https://github.com/favorodera/notform/commit/04b7fb4))

  - Explain how to display API errors
  - Cover field-level and form-level errors
  - Show error duration and nested paths

- **recipes:** Add cross-field validation recipe ([96ce577](https://github.com/favorodera/notform/commit/96ce577))

  - Explain cross-field schema rules with Zod path
  - Show how to keep dependent fields up to date

- **recipes:** Add async validation recipe ([6786aa4](https://github.com/favorodera/notform/commit/6786aa4))

  - Add guide for debounced async server checks
  - Show caching and loading state with Zod
  - Address stale results and cache invalidation

- **recipes:** Add guide for editing existing data ([24c2fef](https://github.com/favorodera/notform/commit/24c2fef))

  - Explain loading data into forms
  - Cover tracking unsaved changes
  - Show how to make saved data the new baseline
  - Provide tips for handling input/output shapes

- **recipes:** Add multi-step form recipe ([9b6c9e3](https://github.com/favorodera/notform/commit/9b6c9e3))

  - Document step-by-step schema validation
  - Provide Vue and Zod implementation example
  - Detail navigation and value persistence

- **components:** Add navigation for components section ([880e3ce](https://github.com/favorodera/notform/commit/880e3ce))
- **form:** Add new Form component documentation ([e0ca334](https://github.com/favorodera/notform/commit/e0ca334))

  - Introduce Form component to docs
  - Explain usage with useForm
  - Detail props, slots, and behavior
  - Clarify attributes forwarding
  - Note Form does not provide context

- **eslint:** Disable tailwind unknown classes rule ([5a0cbe2](https://github.com/favorodera/notform/commit/5a0cbe2))
- **field:** Add new Field component documentation ([e3a003e](https://github.com/favorodera/notform/commit/e3a003e))

  - Introduce `Field` component usage and props
  - Detail slot props for `field` instance
  - Explain validation configuration for fields
  - Show direct usage of field instances
  - Link to related binding and state guides

- **array-field:** Add ArrayField component documentation ([42283c5](https://github.com/favorodera/notform/commit/42283c5))

  - Introduce ArrayField for rendering arrays
  - Detail usage with examples
  - Document props, slot props, and members
  - Explain array and item specific behaviors

- **components:** Add FieldError component documentation ([b07ddf9](https://github.com/favorodera/notform/commit/b07ddf9))
- **components:** Update FieldError example to full template ([e90efb4](https://github.com/favorodera/notform/commit/e90efb4))
- **composables:** Add navigation for composables section ([4890887](https://github.com/favorodera/notform/commit/4890887))
- **composables:** Add useForm composable documentation ([22d0f8f](https://github.com/favorodera/notform/commit/22d0f8f))

  - Describe configuration options
  - Detail returned instance properties
  - Explain field and arrayField methods
  - Document form actions
  - Cover typed paths and values

- **integrations:** Add custom components guide ([75881a2](https://github.com/favorodera/notform/commit/75881a2))

  - Explain how to integrate any Vue component
  - Guide on mapping values and events
  - Examples for various binding scenarios
  - Introduce reusable field wrappers

- **integrations:** Add Nuxt UI integration guide ([86ce3da](https://github.com/favorodera/notform/commit/86ce3da))
- **integrations:** Add new integration section navigation ([926bd06](https://github.com/favorodera/notform/commit/926bd06))
- **integrations:** Add shadcn-vue integration guide ([a437a6f](https://github.com/favorodera/notform/commit/a437a6f))

  - Resolve Field and FieldError naming conflict
  - Provide examples for text input, checkbox, and select
  - Explain handling of field errors and different versions

- **reka-ui:** Add integration guide for Reka UI ([f9ca3f0](https://github.com/favorodera/notform/commit/f9ca3f0))

  - Document NotForm integration with Reka UI
  - Add examples for Checkbox, Select, and Switch

- **migrations:** Add NotForm v3 to v4 guide ([5d93a89](https://github.com/favorodera/notform/commit/5d93a89))

  - Document API renames and structural changes
  - Explain field instances and validation configs
  - Provide migration checklist for v3 users

- Update link to working with AI documentation ([eab3c42](https://github.com/favorodera/notform/commit/eab3c42))
- **ai:** Add initial AI documentation pages ([ec32690](https://github.com/favorodera/notform/commit/ec32690))

  - Introduce new AI section in docs
  - Explain how to use NotForm with AI assistants
  - Cover llms.txt, Markdown, and agent skill
  - Provide quick start guide for AI integration

- **ai:** Add llms.txt integration guide ([1c15e27](https://github.com/favorodera/notform/commit/1c15e27))

  - Document llms.txt and per-page markdown endpoints
  - Explain best practices for AI assistant usage

- **ai:** Add agent skill documentation ([ec49dde](https://github.com/favorodera/notform/commit/ec49dde))

  - explain setup and installation via skills CLI
  - detail doc routing behavior for AI assistants
  - list core NotForm rules reinforced by skill

- Add reference section and agent skill ([6e34420](https://github.com/favorodera/notform/commit/6e34420))

  - Add reference pages for types, troubleshooting, FAQ
  - Add NotForm agent skill for AI assistants
  - Configure doc search sections and content source
  - Fix input label binding in shadcn-vue guide

- **ai:** Update internal links to /docs/ai ([9105a66](https://github.com/favorodera/notform/commit/9105a66))

  - Fix broken links referencing old path
  - Align URLs with updated AI docs structure

- **config:** Remove doc sections from nuxt config ([d9db277](https://github.com/favorodera/notform/commit/d9db277))

  - Remove unused section filters from Nuxt config
  - Simplify docs configuration for v4 release

- Update playground example to use FieldError ([8b91834](https://github.com/favorodera/notform/commit/8b91834))
- **vue:** Update readme and feature highlights ([75c5e37](https://github.com/favorodera/notform/commit/75c5e37))

  - Refresh README to highlight core v4 features
  - Correct validation triggers on landing page

- **nuxt:** Clarify package usage in README ([53b9c7a](https://github.com/favorodera/notform/commit/53b9c7a))

  - Clarify auto-import and dependency requirements
  - Improve wording for API consistency with Vue

- **app:** Redirect doc links to introduction ([458c96c](https://github.com/favorodera/notform/commit/458c96c))

  - Rename getting started index to introduction
  - Update route redirects to introduction page
  - Direct hero CTA button to main docs route

- **playground:** Style template with class names ([922cae0](https://github.com/favorodera/notform/commit/922cae0))

  - Replace bare tag selectors with explicit classes
  - Prevent global style leaks in playground preview
  - Fix ShadcnVue casing in documentation

- **nuxt:** Update npm url to scoped package ([8619a3c](https://github.com/favorodera/notform/commit/8619a3c))
- **content:** Expand source glob pattern ([400fe20](https://github.com/favorodera/notform/commit/400fe20))

  - Include all file types in docs collection

- Reorder documentation sections ([cc9f866](https://github.com/favorodera/notform/commit/cc9f866))

  - update section prefixes to adjust menu ordering

- **app:** Set dynamic title template in seo meta ([d0599d0](https://github.com/favorodera/notform/commit/d0599d0))

  - Format page titles dynamically using appConfig

- **recipes:** Add Pinia guide to multi-step forms ([eb4b24b](https://github.com/favorodera/notform/commit/eb4b24b))

  - Add example for multi-step forms using Pinia
  - Explain component caching with KeepAlive

- **app:** Centralize github and nav links in config ([8b8f92c](https://github.com/favorodera/notform/commit/8b8f92c))

  - Move header and TOC link config to app config
  - Reuse link properties across nav components

- **shadcn-vue:** Expand integration guide ([f7f997b](https://github.com/favorodera/notform/commit/f7f997b))

  - Add binding guide for complex input types
  - Document select, switch, and array fields
  - Provide a complete multi-input form example

- **nuxt-ui:** Update integration guide for v4 ([5aedcd3](https://github.com/favorodera/notform/commit/5aedcd3))

  - Add usage examples for Nuxt UI components
  - Document control bindings and error handling
  - Add complete multi-input form example

- **integrations:** Remove Reka UI integration ([440b879](https://github.com/favorodera/notform/commit/440b879))

  - Remove Reka UI guide and obsolete references
  - Add docs section settings to Nuxt config

- **landing:** Link directly to introduction page ([5553d11](https://github.com/favorodera/notform/commit/5553d11))

  - Point hero button directly to intro page
  - Remove unnecessary route redirect rules
  - Remove unused documentation section config

- **vue:** Remove explicit error type from JSDoc ([0d4c07c](https://github.com/favorodera/notform/commit/0d4c07c))

### Chores

- **playground:** Improve layout and state tracking ([380685d](https://github.com/favorodera/notform/commit/380685d))

  - Track form field states reactively
  - Modernize and responsive playground styles

- **nuxt:** Run prepare before build ([fd3af06](https://github.com/favorodera/notform/commit/fd3af06))

  - Ensure generated types exist before build
  - Align build script with dev and lint tasks

- **vscode:** Add beforeunload to cspell dictionary ([a5f8add](https://github.com/favorodera/notform/commit/a5f8add))
- **config:** Remove safetyCheck option ([a46fd99](https://github.com/favorodera/notform/commit/a46fd99))

  - stop relying on CI environment variable for safety checks

- **pkg:** Update engine configuration schema ([279771e](https://github.com/favorodera/notform/commit/279771e))

  - Update devEngines structure across workspace
  - Add automatic download strategy for engines

- **vue:** Disable jsonc array newline rule ([8dd172c](https://github.com/favorodera/notform/commit/8dd172c))

  - Allow flexible array formatting in package.json

- **eslint:** Disable jsonc array-bracket-newline ([1df18ba](https://github.com/favorodera/notform/commit/1df18ba))

### Tests

- **vue:** Add FieldError tests and schema helpers ([c1c0737](https://github.com/favorodera/notform/commit/c1c0737))

  - Add unit tests for FieldError component
  - Add mount helper for testing Vue form setup
  - Add Standard Schema fixtures for testing

- **vue:** Add tests for Form component ([f0215c7](https://github.com/favorodera/notform/commit/f0215c7))

  - Add tests for form rendering, submit, and reset
  - Remove default novalidate from Form component

- **vue:** Add test suites for form factories ([514c914](https://github.com/favorodera/notform/commit/514c914))

  - Cover form validation, reset, and race behavior
  - Test field events, debouncing, and dirty state
  - Verify array item remapping, move, and swap ops
  - Remove unused setup arg from mountForm helper

- **debounce:** Add unit tests for normalizeDebounce utility ([5c93ea1](https://github.com/favorodera/notform/commit/5c93ea1))
- **validation-scope:** Add tests for validation scope utilities ([91dd6c1](https://github.com/favorodera/notform/commit/91dd6c1))
- **utils:** Add tests for validation issue remapping ([121f2ac](https://github.com/favorodera/notform/commit/121f2ac))

  - Validate error-to-issue conversion
  - Verify index remapping for arrays
  - Test issue dropping and path updates

- **path:** Add unit tests for path utils ([8c3332b](https://github.com/favorodera/notform/commit/8c3332b))

  - Cover various path manipulation functions
  - Ensure correct behavior for different segment types
  - Validate path comparison and access logic

- **array:** Add tests for array utility functions ([6dbde59](https://github.com/favorodera/notform/commit/6dbde59))
- **validation:** Add tests for run registry factory ([e9e0164](https://github.com/favorodera/notform/commit/e9e0164))
- **array-field:** Improve array field test coverage ([7447694](https://github.com/favorodera/notform/commit/7447694))
- **useForm:** Add cleanup tests for useForm ([2948da1](https://github.com/favorodera/notform/commit/2948da1))

  - Ensure useForm instances clean up
  - Test debounced validation cancellation
  - Verify pending validation discard
  - Confirm fields become inert after unmount

- **FieldError:** Add tests for component states ([8cff141](https://github.com/favorodera/notform/commit/8cff141))
- **form:** Add DOM interaction tests for submit and reset ([fe0d1f9](https://github.com/favorodera/notform/commit/fe0d1f9))
- **vue:** Remove flushPromises and add field component tests ([175da26](https://github.com/favorodera/notform/commit/175da26))

  - Remove unneeded flushPromises calls
  - Add new test file for Field component
  - Test basic rendering and slot functionality
  - Test two-way binding of Field
  - Test Field component state tracking

- **vue:** Add array field and schema tests ([0067b8e](https://github.com/favorodera/notform/commit/0067b8e))

  - Verify ArrayField rendering and identity handling
  - Ensure engine adheres to Standard Schema spec
  - Exclude src/types/ from coverage calculations


### 🎨 Styles

- **playground:** Reorder and format form fields ([914ad70](https://github.com/favorodera/notform/commit/914ad70))
- **docs:** Reformat playground code and CSS ([0a40adb](https://github.com/favorodera/notform/commit/0a40adb))

  - standardize arrow function formatting
  - simplify nested CSS selectors in editor
  - remove unnecessary eslint disable comment

- **nuxt:** Fix indentation in eslint config ([ebf65f7](https://github.com/favorodera/notform/commit/ebf65f7))

### ❤️ Contributors

- Favour  Emeka ([@favorodera](https://github.com/favorodera))
- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v4.0.0-alpha.3...v4.0.0-beta.0

[compare changes](https://github.com/favorodera/notform/compare/v4.0.0-alpha.3...v4.0.0-beta.0)

No relevant changes for this release


## v4.0.0-alpha.2...v4.0.0-alpha.3

[compare changes](https://github.com/favorodera/notform/compare/v4.0.0-alpha.2...v4.0.0-alpha.3)

### Documentation

- Reorder documentation sections ([cc9f866](https://github.com/favorodera/notform/commit/cc9f866))

  - update section prefixes to adjust menu ordering

- **app:** Set dynamic title template in seo meta ([d0599d0](https://github.com/favorodera/notform/commit/d0599d0))

  - Format page titles dynamically using appConfig

- **recipes:** Add Pinia guide to multi-step forms ([eb4b24b](https://github.com/favorodera/notform/commit/eb4b24b))

  - Add example for multi-step forms using Pinia
  - Explain component caching with KeepAlive

- **app:** Centralize github and nav links in config ([8b8f92c](https://github.com/favorodera/notform/commit/8b8f92c))

  - Move header and TOC link config to app config
  - Reuse link properties across nav components

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v4.0.0-alpha.1...v4.0.0-alpha.2

[compare changes](https://github.com/favorodera/notform/compare/v4.0.0-alpha.1...v4.0.0-alpha.2)

### Chores

- **eslint:** Disable jsonc array-bracket-newline ([1df18ba](https://github.com/favorodera/notform/commit/1df18ba))

### 🎨 Styles

- **nuxt:** Fix indentation in eslint config ([ebf65f7](https://github.com/favorodera/notform/commit/ebf65f7))

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v4.0.0-alpha.0...v4.0.0-alpha.1

[compare changes](https://github.com/favorodera/notform/compare/v4.0.0-alpha.0...v4.0.0-alpha.1)

### Documentation

- **playground:** Style template with class names ([922cae0](https://github.com/favorodera/notform/commit/922cae0))

  - Replace bare tag selectors with explicit classes
  - Prevent global style leaks in playground preview
  - Fix ShadcnVue casing in documentation

- **nuxt:** Update npm url to scoped package ([8619a3c](https://github.com/favorodera/notform/commit/8619a3c))
- **content:** Expand source glob pattern ([400fe20](https://github.com/favorodera/notform/commit/400fe20))

  - Include all file types in docs collection


### Chores

- **vue:** Disable jsonc array newline rule ([8dd172c](https://github.com/favorodera/notform/commit/8dd172c))

  - Allow flexible array formatting in package.json

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v3.0.1...v4.0.0-alpha.0

[compare changes](https://github.com/favorodera/notform/compare/v3.0.1...v4.0.0-alpha.0)

### Added

- **core:** Add core types and issue helpers ([453287e](https://github.com/favorodera/notform/commit/453287e))

  - Define schema and component types for v4
  - Add support for Standard Schema specification
  - Add utility functions for issue path matching

- **nuxt:** Add Nuxt module for NotForm ([f57f7ec](https://github.com/favorodera/notform/commit/f57f7ec))

  - Enable seamless NotForm integration in Nuxt apps
  - Auto-import components and composables
  - Allow aliasing component and composable names
  - Update workspace setup and ESLint rules

- **vue:** Add core form and field handling ([c3e164e](https://github.com/favorodera/notform/commit/c3e164e))

  - Add useForm composable and state factories
  - Add Form and Field components for reactive forms
  - Export Vue primitives and update playground app

- **vue:** Add form validation and submission ([fbf097e](https://github.com/favorodera/notform/commit/fbf097e))

  - Manage async runs and prevent stale validations
  - Add submit handling and submission tracking
  - Expose form dirty, valid, and submitted states
  - Wire submit events to the form component

- **vue:** Add touched state tracking and field events ([d829868](https://github.com/favorodera/notform/commit/d829868))

  - Track touched state for fields and whole form
  - Expose event handlers on fields for validation
  - Invalidate validation on schema and value changes

- **vue:** Add validation states and error helpers ([3a7736a](https://github.com/favorodera/notform/commit/3a7736a))

  - Add isValidating and errors state to fields
  - Expose getFieldErrors and setError on form
  - Allow checking validation status across scopes

- **vue:** Add FieldError component and form reset ([76810be](https://github.com/favorodera/notform/commit/76810be))

  - add FieldError component for error display
  - implement form reset to clear form state
  - export FieldError component and its types

- **vue:** Add ArrayField component and factory ([78e5699](https://github.com/favorodera/notform/commit/78e5699))

  - introduce ArrayField component for array handling
  - add createArrayField reactive factory function
  - export array field component and public types

- **vue:** Support dynamic array fields ([9e5881d](https://github.com/favorodera/notform/commit/9e5881d))

  - Enable dynamic form lists with array mutations
  - Keep field identity and state across renders
  - Preserve validation issues across list updates
  - Add FieldError to simplify error rendering

- **docs:** Add documentation site and playground ([2bad47b](https://github.com/favorodera/notform/commit/2bad47b))

  - Add docs site with interactive REPL playground
  - Export UseFormInstance type for type inference
  - Include FieldError in Nuxt module auto-imports
  - Add scripts to sync playground worker files

- **docs:** Update content and components for v4 ([8b8a8a4](https://github.com/favorodera/notform/commit/8b8a8a4))

  - Introduce AppCard component for better content display
  - Overhaul ArrayField item removal logic
  - Update getting started content for v4
  - Revamp landing page features
  - Adjust app config and dependencies

- **deps:** Restrict pnpm version to <13.0.0 ([41be96d](https://github.com/favorodera/notform/commit/41be96d))

### Fixed

- **vue:** Make disposed fields and scopes inert ([7eaff5f](https://github.com/favorodera/notform/commit/7eaff5f))

  - Prevent stale handles from writing to form state
  - Ignore mutations and validation on disposed fields
  - Mark fields created from disposed scopes as inert


### Refactors

- **workspace:** Prepare repository for v4 rewrite ([45add4c](https://github.com/favorodera/notform/commit/45add4c))

  - Remove legacy docs and Nuxt module packages
  - Clear core package components and composables
  - Add local playground for core package
  - Update workspace config and dependencies

- **packages:** Rename core to vue ([a3ec15a](https://github.com/favorodera/notform/commit/a3ec15a))

  - Align package name with framework targeting
  - Prepare directory structure for v4 release

- **vue:** Simplify playground layout ([f1898a8](https://github.com/favorodera/notform/commit/f1898a8))

  - Simplify App.vue template in playground
  - Remove unused playground components
  - Add dedicated index.css stylesheet
  - Remove unused Zod catalog dependency

- **vue:** Clean up form and field API types ([f354193](https://github.com/favorodera/notform/commit/f354193))

  - Limit useForm return to safe public methods
  - Remove redundant helper methods on array items
  - Improve field validation result generic typing

- **repo:** Update project name to notform ([5e550ff](https://github.com/favorodera/notform/commit/5e550ff))

  - Standardize monorepo references to notform
  - Remove unused CSS and page transitions in docs
  - Update docs metadata for clarity


### Documentation

- **app:** Update header UI variants to subtle ([01fc2c1](https://github.com/favorodera/notform/commit/01fc2c1))

  - Use subtle variant for header badge and toggle
  - Fix formatting in TOC footer links

- **app:** Add footer component ([698830b](https://github.com/favorodera/notform/commit/698830b))

  - Display copyright and license details
  - Include footer across doc layouts

- **docs:** Remove raw markdown endpoint and update configuration ([a28ff30](https://github.com/favorodera/notform/commit/a28ff30))

  - Remove legacy raw markdown server route
  - Update path logic for markdown assets
  - Consolidate documentation configuration settings

- **installation:** Add installation guide ([eb057e4](https://github.com/favorodera/notform/commit/eb057e4))

  - Detail requirements and package manager options
  - Cover Vue 3, Vite, and Nuxt 4 setup
  - Add usage examples with Standard Schema

- **quickstart:** Add quickstart guide ([92414ac](https://github.com/favorodera/notform/commit/92414ac))

  - Provide step-by-step sign-in form tutorial

- **nuxt:** Add guide for Nuxt module ([bfe6a59](https://github.com/favorodera/notform/commit/bfe6a59))

  - Explain installation and auto-imported items
  - Document aliases to resolve naming conflicts
  - Add guidance on importing types and SSR setup

- **getting-started:** Introduce core concepts of NotForm ([fb6770c](https://github.com/favorodera/notform/commit/fb6770c))

  - Explain fundamental ideas like schemas and fields
  - Detail what happens on user input and submission
  - Provide a glossary of key terms

- **config:** Temporarily disable link checker errors ([2df88f8](https://github.com/favorodera/notform/commit/2df88f8))
- **guides:** Add navigation file for guides section ([1284060](https://github.com/favorodera/notform/commit/1284060))
- **vscode:** Add shadcn to spelling dictionary ([7441a19](https://github.com/favorodera/notform/commit/7441a19))
- **guides:** Add guide for binding inputs ([0907450](https://github.com/favorodera/notform/commit/0907450))

  - Document input binding patterns for NotForm
  - Cover native controls, files, and accessibility

- **guides:** Add guide for schema input and output ([8b854f8](https://github.com/favorodera/notform/commit/8b854f8))

  - explain input and output shape distinction
  - document SchemaInput and SchemaOutput helpers

- **guides:** Add validation guide ([91e67f6](https://github.com/favorodera/notform/commit/91e67f6))

  - Cover triggers, presets, and eager/lazy modes
  - Explain debounce, async rules, and stale state
  - Detail explicit validation and reactive schemas

- **eslint:** Ignore vue/no-root-v-if in markdown ([5517fdf](https://github.com/favorodera/notform/commit/5517fdf))

  - Allow root v-if directives in doc code snippets

- **config:** Fail build on broken links ([c4c3c03](https://github.com/favorodera/notform/commit/c4c3c03))
- **guides:** Add error handling documentation ([556300a](https://github.com/favorodera/notform/commit/556300a))

  - Explain rendering field and form-level errors
  - Detail server errors and error state lifecycle
  - Add examples for accessible error markup

- **guides:** Add submission and reset guide ([3a13cf0](https://github.com/favorodera/notform/commit/3a13cf0))

  - Explain form submission lifecycle and errors
  - Detail programmatic submission and validation
  - Cover form reset mechanics and baselines

- **guides:** Add form state guide ([c355ca0](https://github.com/favorodera/notform/commit/c355ca0))

  - Document form and field reactive state
  - Explain common patterns and isValid pitfalls

- **guides:** Add array fields guide ([5eaf4c2](https://github.com/favorodera/notform/commit/5eaf4c2))

  - Document how to build repeatable form sections.
  - Explain item identity, validation, and nesting.

- **guides:** Add TypeScript guide ([a3fb2ec](https://github.com/favorodera/notform/commit/a3fb2ec))

  - Document path inference and schema types
  - Explain typing reusable components and props

- **guides:** Update typescript guide examples ([1f9749f](https://github.com/favorodera/notform/commit/1f9749f))

  - Fix linting for vue prop mutations in docs
  - Add missing form component example snippet
  - Update workspace spellcheck dictionary

- **examples:** Remove file names from code blocks ([2c26aa1](https://github.com/favorodera/notform/commit/2c26aa1))
- **recipes:** Add navigation configuration ([90f1bcf](https://github.com/favorodera/notform/commit/90f1bcf))

  - define section title and hide icon in navigation

- **recipes:** Add server errors recipe ([04b7fb4](https://github.com/favorodera/notform/commit/04b7fb4))

  - Explain how to display API errors
  - Cover field-level and form-level errors
  - Show error duration and nested paths

- **recipes:** Add cross-field validation recipe ([96ce577](https://github.com/favorodera/notform/commit/96ce577))

  - Explain cross-field schema rules with Zod path
  - Show how to keep dependent fields up to date

- **recipes:** Add async validation recipe ([6786aa4](https://github.com/favorodera/notform/commit/6786aa4))

  - Add guide for debounced async server checks
  - Show caching and loading state with Zod
  - Address stale results and cache invalidation

- **recipes:** Add guide for editing existing data ([24c2fef](https://github.com/favorodera/notform/commit/24c2fef))

  - Explain loading data into forms
  - Cover tracking unsaved changes
  - Show how to make saved data the new baseline
  - Provide tips for handling input/output shapes

- **recipes:** Add multi-step form recipe ([9b6c9e3](https://github.com/favorodera/notform/commit/9b6c9e3))

  - Document step-by-step schema validation
  - Provide Vue and Zod implementation example
  - Detail navigation and value persistence

- **components:** Add navigation for components section ([880e3ce](https://github.com/favorodera/notform/commit/880e3ce))
- **form:** Add new Form component documentation ([e0ca334](https://github.com/favorodera/notform/commit/e0ca334))

  - Introduce Form component to docs
  - Explain usage with useForm
  - Detail props, slots, and behavior
  - Clarify attributes forwarding
  - Note Form does not provide context

- **eslint:** Disable tailwind unknown classes rule ([5a0cbe2](https://github.com/favorodera/notform/commit/5a0cbe2))
- **field:** Add new Field component documentation ([e3a003e](https://github.com/favorodera/notform/commit/e3a003e))

  - Introduce `Field` component usage and props
  - Detail slot props for `field` instance
  - Explain validation configuration for fields
  - Show direct usage of field instances
  - Link to related binding and state guides

- **array-field:** Add ArrayField component documentation ([42283c5](https://github.com/favorodera/notform/commit/42283c5))

  - Introduce ArrayField for rendering arrays
  - Detail usage with examples
  - Document props, slot props, and members
  - Explain array and item specific behaviors

- **components:** Add FieldError component documentation ([b07ddf9](https://github.com/favorodera/notform/commit/b07ddf9))
- **components:** Update FieldError example to full template ([e90efb4](https://github.com/favorodera/notform/commit/e90efb4))
- **composables:** Add navigation for composables section ([4890887](https://github.com/favorodera/notform/commit/4890887))
- **composables:** Add useForm composable documentation ([22d0f8f](https://github.com/favorodera/notform/commit/22d0f8f))

  - Describe configuration options
  - Detail returned instance properties
  - Explain field and arrayField methods
  - Document form actions
  - Cover typed paths and values

- **integrations:** Add custom components guide ([75881a2](https://github.com/favorodera/notform/commit/75881a2))

  - Explain how to integrate any Vue component
  - Guide on mapping values and events
  - Examples for various binding scenarios
  - Introduce reusable field wrappers

- **integrations:** Add Nuxt UI integration guide ([86ce3da](https://github.com/favorodera/notform/commit/86ce3da))
- **integrations:** Add new integration section navigation ([926bd06](https://github.com/favorodera/notform/commit/926bd06))
- **integrations:** Add shadcn-vue integration guide ([a437a6f](https://github.com/favorodera/notform/commit/a437a6f))

  - Resolve Field and FieldError naming conflict
  - Provide examples for text input, checkbox, and select
  - Explain handling of field errors and different versions

- **reka-ui:** Add integration guide for Reka UI ([f9ca3f0](https://github.com/favorodera/notform/commit/f9ca3f0))

  - Document NotForm integration with Reka UI
  - Add examples for Checkbox, Select, and Switch

- **migrations:** Add NotForm v3 to v4 guide ([5d93a89](https://github.com/favorodera/notform/commit/5d93a89))

  - Document API renames and structural changes
  - Explain field instances and validation configs
  - Provide migration checklist for v3 users

- Update link to working with AI documentation ([eab3c42](https://github.com/favorodera/notform/commit/eab3c42))
- **ai:** Add initial AI documentation pages ([ec32690](https://github.com/favorodera/notform/commit/ec32690))

  - Introduce new AI section in docs
  - Explain how to use NotForm with AI assistants
  - Cover llms.txt, Markdown, and agent skill
  - Provide quick start guide for AI integration

- **ai:** Add llms.txt integration guide ([1c15e27](https://github.com/favorodera/notform/commit/1c15e27))

  - Document llms.txt and per-page markdown endpoints
  - Explain best practices for AI assistant usage

- **ai:** Add agent skill documentation ([ec49dde](https://github.com/favorodera/notform/commit/ec49dde))

  - explain setup and installation via skills CLI
  - detail doc routing behavior for AI assistants
  - list core NotForm rules reinforced by skill

- Add reference section and agent skill ([6e34420](https://github.com/favorodera/notform/commit/6e34420))

  - Add reference pages for types, troubleshooting, FAQ
  - Add NotForm agent skill for AI assistants
  - Configure doc search sections and content source
  - Fix input label binding in shadcn-vue guide

- **ai:** Update internal links to /docs/ai ([9105a66](https://github.com/favorodera/notform/commit/9105a66))

  - Fix broken links referencing old path
  - Align URLs with updated AI docs structure

- **config:** Remove doc sections from nuxt config ([d9db277](https://github.com/favorodera/notform/commit/d9db277))

  - Remove unused section filters from Nuxt config
  - Simplify docs configuration for v4 release

- Update playground example to use FieldError ([8b91834](https://github.com/favorodera/notform/commit/8b91834))
- **vue:** Update readme and feature highlights ([75c5e37](https://github.com/favorodera/notform/commit/75c5e37))

  - Refresh README to highlight core v4 features
  - Correct validation triggers on landing page

- **nuxt:** Clarify package usage in README ([53b9c7a](https://github.com/favorodera/notform/commit/53b9c7a))

  - Clarify auto-import and dependency requirements
  - Improve wording for API consistency with Vue

- **app:** Redirect doc links to introduction ([458c96c](https://github.com/favorodera/notform/commit/458c96c))

  - Rename getting started index to introduction
  - Update route redirects to introduction page
  - Direct hero CTA button to main docs route


### Chores

- **playground:** Improve layout and state tracking ([380685d](https://github.com/favorodera/notform/commit/380685d))

  - Track form field states reactively
  - Modernize and responsive playground styles

- **nuxt:** Run prepare before build ([fd3af06](https://github.com/favorodera/notform/commit/fd3af06))

  - Ensure generated types exist before build
  - Align build script with dev and lint tasks

- **vscode:** Add beforeunload to cspell dictionary ([a5f8add](https://github.com/favorodera/notform/commit/a5f8add))
- **config:** Remove safetyCheck option ([a46fd99](https://github.com/favorodera/notform/commit/a46fd99))

  - stop relying on CI environment variable for safety checks

- **pkg:** Update engine configuration schema ([279771e](https://github.com/favorodera/notform/commit/279771e))

  - Update devEngines structure across workspace
  - Add automatic download strategy for engines


### Tests

- **vue:** Add FieldError tests and schema helpers ([c1c0737](https://github.com/favorodera/notform/commit/c1c0737))

  - Add unit tests for FieldError component
  - Add mount helper for testing Vue form setup
  - Add Standard Schema fixtures for testing

- **vue:** Add tests for Form component ([f0215c7](https://github.com/favorodera/notform/commit/f0215c7))

  - Add tests for form rendering, submit, and reset
  - Remove default novalidate from Form component

- **vue:** Add test suites for form factories ([514c914](https://github.com/favorodera/notform/commit/514c914))

  - Cover form validation, reset, and race behavior
  - Test field events, debouncing, and dirty state
  - Verify array item remapping, move, and swap ops
  - Remove unused setup arg from mountForm helper

- **debounce:** Add unit tests for normalizeDebounce utility ([5c93ea1](https://github.com/favorodera/notform/commit/5c93ea1))
- **validation-scope:** Add tests for validation scope utilities ([91dd6c1](https://github.com/favorodera/notform/commit/91dd6c1))
- **utils:** Add tests for validation issue remapping ([121f2ac](https://github.com/favorodera/notform/commit/121f2ac))

  - Validate error-to-issue conversion
  - Verify index remapping for arrays
  - Test issue dropping and path updates

- **path:** Add unit tests for path utils ([8c3332b](https://github.com/favorodera/notform/commit/8c3332b))

  - Cover various path manipulation functions
  - Ensure correct behavior for different segment types
  - Validate path comparison and access logic

- **array:** Add tests for array utility functions ([6dbde59](https://github.com/favorodera/notform/commit/6dbde59))
- **validation:** Add tests for run registry factory ([e9e0164](https://github.com/favorodera/notform/commit/e9e0164))
- **array-field:** Improve array field test coverage ([7447694](https://github.com/favorodera/notform/commit/7447694))
- **useForm:** Add cleanup tests for useForm ([2948da1](https://github.com/favorodera/notform/commit/2948da1))

  - Ensure useForm instances clean up
  - Test debounced validation cancellation
  - Verify pending validation discard
  - Confirm fields become inert after unmount

- **FieldError:** Add tests for component states ([8cff141](https://github.com/favorodera/notform/commit/8cff141))
- **form:** Add DOM interaction tests for submit and reset ([fe0d1f9](https://github.com/favorodera/notform/commit/fe0d1f9))
- **vue:** Remove flushPromises and add field component tests ([175da26](https://github.com/favorodera/notform/commit/175da26))

  - Remove unneeded flushPromises calls
  - Add new test file for Field component
  - Test basic rendering and slot functionality
  - Test two-way binding of Field
  - Test Field component state tracking

- **vue:** Add array field and schema tests ([0067b8e](https://github.com/favorodera/notform/commit/0067b8e))

  - Verify ArrayField rendering and identity handling
  - Ensure engine adheres to Standard Schema spec
  - Exclude src/types/ from coverage calculations


### 🎨 Styles

- **playground:** Reorder and format form fields ([914ad70](https://github.com/favorodera/notform/commit/914ad70))
- **docs:** Reformat playground code and CSS ([0a40adb](https://github.com/favorodera/notform/commit/0a40adb))

  - standardize arrow function formatting
  - simplify nested CSS selectors in editor
  - remove unnecessary eslint disable comment

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))
