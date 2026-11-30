import tailwindcss from '@tailwindcss/vite'
import { defineOrganization } from 'nuxt-schema-org/schema'
import { legacyRedirects } from './shared/redirects'
import { siteConfig } from './shared/site'

export default defineNuxtConfig({
  aiReady: {
    agentSkills: {
      dir: '.agents/skills',
    },
  },
  app: {
    head: {
      htmlAttrs: {
        lang: siteConfig.locale,
      },
      link: [
        { href: '/favicon.ico', rel: 'icon', type: 'image/x-icon' },
        { href: '/icon-16x16.png', rel: 'icon', sizes: '16x16', type: 'image/png' },
        { href: '/icon-32x32.png', rel: 'icon', sizes: '32x32', type: 'image/png' },
        { href: '/icon-192x192.png', rel: 'icon', sizes: '192x192', type: 'image/png' },
        { href: '/icon-512x512.png', rel: 'icon', sizes: '512x512', type: 'image/png' },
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
  css: ['~/assets/css/index.css'],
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
    families: [{ global: true, name: 'Outfit', weights: [300, 400, 500, 600, 700] }],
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
    '@nuxtjs/seo',
    '@nuxt/ui',
    '@nuxtjs/mdc',
    '@nuxt/content',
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
    '/api/content/*/navigation': { cache: { maxAge: 60 * 60 } }, // 1 hour
    '/api/content/*/search': { cache: { maxAge: 60 * 60 } }, // 1 hour
    '/api/github/stars': { cache: { maxAge: 60 * 60 * 24 } }, // 24 hours

    // Moved pages keep working: see shared/redirects.ts.
    ...Object.fromEntries(Object.entries(legacyRedirects).flatMap(([from, to]) => {
      return [
        [from, { redirect: { statusCode: 301, to } }],
        [`${from}.md`, { redirect: { statusCode: 301, to: `${to}.md` } }],
      ]
    })),
  },
  schemaOrg: {
    identity: defineOrganization({
      description: siteConfig.description,
      founder: {
        name: siteConfig.author.name,
        url: siteConfig.author.url,
      },
      logo: `${siteConfig.url}/icon-512x512.png`,
      name: siteConfig.name,
      sameAs: [siteConfig.github.url, siteConfig.npm.vue, siteConfig.npm.nuxt],
      url: siteConfig.url,
    }),
  },
  // Nuxt Site Config module options. Unrelated to the `siteConfig` object above, which only supplies its values.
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
      include: ['@vueuse/core'],
    },
    plugins: [tailwindcss()],
  },
})
