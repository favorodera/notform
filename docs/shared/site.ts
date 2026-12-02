import { version } from '../../packages/vue/package.json'

const owner = 'favorodera'
const repo = 'notform'
const repositoryUrl = `https://github.com/${owner}/${repo}`
const releasesUrl = `${repositoryUrl}/releases`
const sponsorUrl = `https://github.com/sponsors/${owner}`

const name = 'NotForm'
const tagline = 'Vue forms without the friction'

/**
 * A reusable site destination.
 * @remarks
 * Shared by navigation, search, and calls to action.
 */
export interface SiteLink {
  /**
   * Prefix used to mark nested routes active.
   * @remarks
   * Matches full path segments; omit for links that never become active.
   */
  activePrefix?: string

  /** One sentence describing the destination. Shown in content search. */
  description?: string

  /** Whether the link leaves the site and should open in a new tab. */
  external?: boolean

  /** Text displayed for the link. */
  label: string

  /** Route path for internal links, or an absolute URL for external ones. */
  to: string
}

/** Starter project or template with NotForm. */
export interface SiteTemplate {
  /** Summary shown on the template card. */
  description: string

  /** Name shown on the template card. */
  label: string

  /** Template URL. */
  url: string
}

const templates = {
  stackblitz: {
    nuxt: {
      description: 'A Nuxt 4 project with the @notform/nuxt module, auto-imports, and a working form.',
      label: 'Nuxt',
      url: 'https://stackblitz.com/edit/notform-nuxt',
    },
    vue: {
      description: 'A Vue 3 and Vite project that imports notform directly, with a working form.',
      label: 'Vue',
      url: 'https://stackblitz.com/edit/notform-vue',
    },
  },

} satisfies Record<string, Record<string, SiteTemplate> | SiteTemplate>

/**
 * Reusable site destinations, keyed by name.
 * @remarks
 * `satisfies` checks each link while preserving literal keys.
 */
const links = {
  docs: {
    activePrefix: '/docs',
    description: 'Guides, references, and recipes for building forms with NotForm.',
    label: 'Documentation',
    to: '/docs/getting-started/introduction',
  },
  github: {
    description: 'Browse the source code, report issues, and join the discussions.',
    external: true,
    label: 'GitHub',
    to: repositoryUrl,
  },
  releases: {
    description: 'See what changed in every NotForm release.',
    external: true,
    label: 'Releases',
    to: releasesUrl,
  },
  sponsor: {
    description: 'Help fund the ongoing development of NotForm.',
    external: true,
    label: 'Become a sponsor',
    to: sponsorUrl,
  },
} satisfies Record<string, SiteLink>

/**
 * Links shown in the primary navigation, in display order.
 * @remarks
 * Shown in the desktop header and mobile menu.
 */
const navigation: readonly SiteLink[] = [
  links.docs,
  links.releases,
]

/**
 * Descriptions for top-level docs sections, keyed by route path.
 * @remarks
 * Titles and first pages come from content navigation; sections without a
 * description omit it.
 */
const docsSectionDescriptions: Readonly<Record<string, string>> = {
  '/docs/ai': 'Give AI coding assistants accurate NotForm knowledge with llms.txt and an agent skill.',
  '/docs/api': 'Exact contracts for useForm, Form, Field, ArrayField, FieldError, and every public type.',
  '/docs/getting-started': 'Install NotForm, build your first form, and learn the ideas behind it.',
  '/docs/guides': 'Bind inputs, validate, show errors, submit, work with arrays and types, and fix problems.',
  '/docs/integrations': 'Use NotForm with Nuxt UI, ShadcnVue, Vuetify, or any component library.',
  '/docs/migrations': 'Move your forms from NotForm v3 to v4.',
  '/docs/recipes': 'Complete solutions for server errors, async checks, multi-step forms, and more.',
}

/**
 * Open Graph image variants generated for every page.
 * @remarks
 * `whatsapp` adds a square variant for chat previews.
 */
const ogImageVariants = [
  { key: 'og' },
  { height: 800, key: 'whatsapp', width: 800 },
]

/**
 * Static configuration shared across the site.
 * @remarks
 * Safe to import on both client and server; independent of Nuxt's runtime
 * `useSiteConfig()`.
 */
export const siteConfig = {
  /** The person or organization that maintains NotForm. */
  author: {
    name: 'Favour Emeka',
    twitter: '@favorodera',
    url: 'https://favorodera.dev',
  },

  /** Default meta description for pages that do not set their own. */
  description: `${tagline}.`,

  /** Documentation-specific configuration. */
  docs: {
    /** Descriptions for the top-level sections, keyed by route path. */
    sectionDescriptions: docsSectionDescriptions,
  },

  /** GitHub repository, API, and community URLs. */
  github: {
    api: `https://api.github.com/repos/${owner}/${repo}`,
    discussions: `${repositoryUrl}/discussions`,
    issues: `${repositoryUrl}/issues`,
    license: `${repositoryUrl}/blob/main/LICENSE`,
    owner,
    releases: releasesUrl,
    repo,
    sponsor: sponsorUrl,
    url: repositoryUrl,
  },

  /** Keywords for search engines. */
  keywords: [
    'Vue forms',
    'Nuxt forms',
    'Nuxt form library',
    'Vue form library',
  ],

  /** Destinations that appear in more than one place, by name. */
  links,

  /** Language of the site, used for `<html lang>` and the default locale. */
  locale: 'en',

  /** Product name. */
  name,

  /** Links in the primary navigation, in display order. */
  navigation,

  /** Package pages on npm. */
  npm: {
    nuxt: 'https://www.npmjs.com/package/@notform/nuxt',
    vue: 'https://www.npmjs.com/package/notform',
  },

  /** Open Graph image variants to generate for every page. */
  ogImageVariants,

  /** Starter projects listed on the playground page. */
  templates,

  /** Default page title and social card title. */
  title: `${name} - ${tagline}`,

  /** Production origin, without a trailing slash. */
  url: 'https://notform.favorodera.dev',

  /** Version of the `notform` package, shown next to the logo. */
  version,
}
