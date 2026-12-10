import tailwindcss from '@tailwindcss/vite'
import { defineOrganization } from 'nuxt-schema-org/schema'
import { inlineDemos, logInlineDemosSummary } from './scripts/inline-demos'
import { legacyRedirects } from './shared/redirects'
import { siteConfig } from './shared/site'

export default defineNuxtConfig({
  aiReady: {
    agentSkills: {
      dir: '../.agents/skills',
    },
  },
  app: {
    head: {
      htmlAttrs: {
        lang: siteConfig.locale,
      },
      link: [
        { href: '/favicon.ico', rel: 'icon', type: 'image/x-icon' },
        { href: '/favicon.svg', rel: 'icon', type: 'image/svg+xml' },
        { href: '/icon-16x16.png', rel: 'icon', sizes: '16x16', type: 'image/png' },
        { href: '/icon-32x32.png', rel: 'icon', sizes: '32x32', type: 'image/png' },
        { href: '/apple-touch-icon.png', rel: 'apple-touch-icon', sizes: '180x180' },
      ],
    },
  },
  compatibilityDate: '2026-06-21',
  content: {
    build: {
      markdown: {
        toc: {
          searchDepth: 1,
        },
      },
    },
  },
  css: [ '~/assets/css/index.css' ],
  devtools: {
    enabled: false,
  },
  eslint: {
    config: {
      standalone: false,
    },
  },
  experimental: {
    asyncContext: true,
  },
  fonts: {
    families: [ { global: true, name: 'Outfit', weights: [ 300, 400, 500, 600, 700 ] } ],
  },
  hooks: {
    'ai-ready:page:markdown': async (context) => {
      const inlinedDemos = await inlineDemos(context.markdown, context.route)

      // eslint-disable-next-line require-atomic-updates
      context.markdown = inlinedDemos
    },
    'close': logInlineDemosSummary,
  },
  icon: {
    componentName: 'NuxtIcon',
    customCollections: [
      {
        dir: './app/assets/icons',
        prefix: 'custom',
      },
    ],
    mode: 'svg',
  },
  linkChecker: {
    failOnError: true,
    showLiveInspections: true,
  },
  mdc: {
    highlight: {
      noApiRoute: false,
      shikiEngine: 'javascript',
      theme: {
        dark: 'material-theme-palenight',
        default: 'material-theme-lighter',
      },
    },
  },
  modules: [
    '@nuxt/ui',
    '@nuxtjs/mdc',
    '@nuxt/content',
    '@nuxtjs/seo',
    '@vercel/analytics',
    '@nuxt/eslint',
  ],
  nitro: {
    prerender: {
      autoSubfolderIndex: false,
      crawlLinks: true,
      routes: [
        '/',
        '/sitemap.xml',
        '/robots.txt',
      ],
    },
  },
  ogImage: {
    zeroRuntime: true,
  },
  routeRules: {
    '/api/content/*/navigation': { cache: { maxAge: 60 * 60 } }, // One hour.
    '/api/content/*/search': { cache: { maxAge: 60 * 60 } }, // One hour.

    // Preserve moved URLs; see shared/redirects.ts.
    ...Object.fromEntries(Object.entries(legacyRedirects).flatMap(([ from, to ]) => [
      [ from, { redirect: { statusCode: 301, to } } ],
      [ `${from}.md`, { redirect: { statusCode: 301, to: `${to}.md` } } ],
    ])),
  },
  schemaOrg: {
    identity: defineOrganization({
      description: siteConfig.description,
      founder: {
        name: siteConfig.author.name,
        url: siteConfig.author.url,
      },
      logo: `${siteConfig.url}/apple-touch-icon.png`, // Expects a raster format (>=112x112px); reusing iOS touch icon (180x180).
      name: siteConfig.name,
      sameAs: [ siteConfig.github.url, siteConfig.npm.vue, siteConfig.npm.nuxt ],
      url: siteConfig.url,
    }),
  },
  typescript: {
    nodeTsConfig: {
      include: [ './scripts' ],
    },
  },
  // Nuxt Site Config options; values come from `siteConfig`.
  site: {
    defaultLocale: siteConfig.locale,
    description: siteConfig.description,
    indexable: true,
    name: siteConfig.name,
    url: siteConfig.url,
  },
  sitemap: {
    zeroRuntime: true,
  },
  ui: {
    experimental: {
      componentDetection: true,
    },
    prefix: '',
  },
  vite: {
    optimizeDeps: {
      include: [ '@vueuse/core' ],
    },
    plugins: [ tailwindcss() ],
  },
})
