# Changelog

## v4.2.1 [2027-01-02]

[compare changes](https://github.com/favorodera/notform/compare/v4.2.0...v4.2.1)

### Documentation

- Rewrite the readmes around a gif and add npm keywords ([d8f3384](https://github.com/favorodera/notform/commit/d8f3384))
- Drop the mention of an import the nuxt readme no longer shows ([3ca603d](https://github.com/favorodera/notform/commit/3ca603d))
- Shorten the readmes and remove repetition ([e955d19](https://github.com/favorodera/notform/commit/e955d19))

### Chores

- **deps:** Update @favorodera/eslint-config to v7 ([3193da3](https://github.com/favorodera/notform/commit/3193da3))

  Turn on the vitest and vue rules, which are opt-in since v6, and drop the overrides
  v7 no longer needs. Rename the private root package to notform-monorepo: pnpm refuses
  to install while the root and packages/vue share a name and a version.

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

- **nuxt:** Let the app's own components and composables win ([95823cf](https://github.com/favorodera/notform/commit/95823cf))

  The module registered its names above the app's, so a Form.vue or useForm in the app was replaced. The app's versions now win; use notform.aliases to register NotForm's under other names.

- Record the lowercase names of two renamed files ([959d437](https://github.com/favorodera/notform/commit/959d437))

### Refactors

- Use kebab-case for the playground and test fixture files ([96d7cf7](https://github.com/favorodera/notform/commit/96d7cf7))

### ❤️ Contributors

- Favour Emeka <favorodera@gmail.com>


## v4.1.3 [2026-12-25]

[compare changes](https://github.com/favorodera/notform/compare/v4.1.2...v4.1.3)

### Chores

- **deps:** Bump @favorodera/eslint-config to v4 ([7d7b654](https://github.com/favorodera/notform/commit/7d7b654))

  - Align formatting with updated ESLint rules
  - Use concise arrow syntax for functions and maps

- **deps:** Update non-major dependencies ([0985fc5](https://github.com/favorodera/notform/commit/0985fc5))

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
- **nuxt:** Remove nuxt peer dependency ([e863a0f](https://github.com/favorodera/notform/commit/e863a0f))

  Remove the unused nuxt peer dependency declaration from the package
  configuration.

- **deps:** Update peer dependencies for nuxt and vue ([760cdad](https://github.com/favorodera/notform/commit/760cdad))

  - Add nuxt ^4.0.0 peer dependency to nuxt package
  - Require vue ^3.5.0 peer dependency in vue package
  - Update installation docs to match requirements

- **deps:** Update non-major dependencies ([42a05df](https://github.com/favorodera/notform/commit/42a05df))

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

### ❤️ Contributors

- Favour Emeka <favorodera@gmail.com>


## v4.0.2 [2026-11-23]

[compare changes](https://github.com/favorodera/notform/compare/v4.0.1...v4.0.2)

### Chores

- **deps:** Update non-major dependencies ([4483567](https://github.com/favorodera/notform/commit/4483567))


## v4.0.1 [2026-11-19]

[compare changes](https://github.com/favorodera/notform/compare/v4.0.0...v4.0.1)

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

- **deps:** Update Node.js engine constraints for Node 26 support ([45a70e7](https://github.com/favorodera/notform/commit/45a70e7))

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

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v3.0.1...v4.0.0

[compare changes](https://github.com/favorodera/notform/compare/v3.0.1...v4.0.0)

### Added

- **nuxt:** Add Nuxt module for NotForm ([f57f7ec](https://github.com/favorodera/notform/commit/f57f7ec))

  - Enable seamless NotForm integration in Nuxt apps
  - Auto-import components and composables
  - Allow aliasing component and composable names
  - Update workspace setup and ESLint rules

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


### Refactors

- **workspace:** Prepare repository for v4 rewrite ([45add4c](https://github.com/favorodera/notform/commit/45add4c))

  - Remove legacy docs and Nuxt module packages
  - Clear core package components and composables
  - Add local playground for core package
  - Update workspace config and dependencies

- **repo:** Update project name to notform ([5e550ff](https://github.com/favorodera/notform/commit/5e550ff))

  - Standardize monorepo references to notform
  - Remove unused CSS and page transitions in docs
  - Update docs metadata for clarity


### Documentation

- **nuxt:** Clarify package usage in README ([53b9c7a](https://github.com/favorodera/notform/commit/53b9c7a))

  - Clarify auto-import and dependency requirements
  - Improve wording for API consistency with Vue


### Chores

- **nuxt:** Run prepare before build ([fd3af06](https://github.com/favorodera/notform/commit/fd3af06))

  - Ensure generated types exist before build
  - Align build script with dev and lint tasks

- **pkg:** Update engine configuration schema ([279771e](https://github.com/favorodera/notform/commit/279771e))

  - Update devEngines structure across workspace
  - Add automatic download strategy for engines

- **vue:** Disable jsonc array newline rule ([8dd172c](https://github.com/favorodera/notform/commit/8dd172c))

  - Allow flexible array formatting in package.json

- **eslint:** Disable jsonc array-bracket-newline ([1df18ba](https://github.com/favorodera/notform/commit/1df18ba))

### 🎨 Styles

- **nuxt:** Fix indentation in eslint config ([ebf65f7](https://github.com/favorodera/notform/commit/ebf65f7))

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v4.0.0-alpha.3...v4.0.0-beta.0

[compare changes](https://github.com/favorodera/notform/compare/v4.0.0-alpha.3...v4.0.0-beta.0)

No relevant changes for this release


## v4.0.0-alpha.2...v4.0.0-alpha.3

[compare changes](https://github.com/favorodera/notform/compare/v4.0.0-alpha.2...v4.0.0-alpha.3)

No relevant changes for this release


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

### Chores

- **vue:** Disable jsonc array newline rule ([8dd172c](https://github.com/favorodera/notform/commit/8dd172c))

  - Allow flexible array formatting in package.json

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))


## v3.0.1...v4.0.0-alpha.0

[compare changes](https://github.com/favorodera/notform/compare/v3.0.1...v4.0.0-alpha.0)

### Added

- **nuxt:** Add Nuxt module for NotForm ([f57f7ec](https://github.com/favorodera/notform/commit/f57f7ec))

  - Enable seamless NotForm integration in Nuxt apps
  - Auto-import components and composables
  - Allow aliasing component and composable names
  - Update workspace setup and ESLint rules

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


### Refactors

- **workspace:** Prepare repository for v4 rewrite ([45add4c](https://github.com/favorodera/notform/commit/45add4c))

  - Remove legacy docs and Nuxt module packages
  - Clear core package components and composables
  - Add local playground for core package
  - Update workspace config and dependencies

- **repo:** Update project name to notform ([5e550ff](https://github.com/favorodera/notform/commit/5e550ff))

  - Standardize monorepo references to notform
  - Remove unused CSS and page transitions in docs
  - Update docs metadata for clarity


### Documentation

- **nuxt:** Clarify package usage in README ([53b9c7a](https://github.com/favorodera/notform/commit/53b9c7a))

  - Clarify auto-import and dependency requirements
  - Improve wording for API consistency with Vue


### Chores

- **nuxt:** Run prepare before build ([fd3af06](https://github.com/favorodera/notform/commit/fd3af06))

  - Ensure generated types exist before build
  - Align build script with dev and lint tasks

- **pkg:** Update engine configuration schema ([279771e](https://github.com/favorodera/notform/commit/279771e))

  - Update devEngines structure across workspace
  - Add automatic download strategy for engines

### ❤️ Contributors

- Favour Emeka ([@favorodera](https://github.com/favorodera))
