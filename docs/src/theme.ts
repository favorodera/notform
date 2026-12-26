import monoFont from '@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2?url'
import sansFont from '@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url'
import { inject } from '@vercel/analytics'
import { AIChat } from '@vuesho/ai/theme/chat'
import { defineAsyncComponent, h } from 'vue'
import { baseTheme, defineTheme } from 'vuesho/theme'
import type app from '~/vuesho.config'
import { site } from '~/site/site'
import DocsLayout from './layouts/docs.vue'

export default defineTheme<typeof app>({
  bodies: { 'og-image': () => import('./views/og-image.vue') },
  enhanceApp() {
    if (import.meta.env.PROD && !import.meta.env.SSR) {
      inject()
    }
  },
  extends: baseTheme,
  head: [
    { attrs: { href: `${import.meta.env.BASE_URL}favicon.svg`, rel: 'icon', type: 'image/svg+xml' }, tag: 'link' },
    // Without these the text shows in another font first, and moves when its own arrives.
    ...[ sansFont, monoFont ].map((href) => ({ attrs: { as: 'font', crossorigin: '', href, rel: 'preload', type: 'font/woff2' }, tag: 'link' })),
    // The dev server adds the CSS with JavaScript, after the page has shown without it. A build has it in the HTML.
    ...(import.meta.env.DEV ? [ { attrs: { href: '/src/theme.css', rel: 'stylesheet' }, tag: 'link' } as const ] : []),
  ],
  layoutProps: () => ({
    aiChat: {
      panel: () => h(AIChat, { suggestions: [ ...site.chat.suggestions ] }, { description: () => site.chat.description }),
    },
  }),
  layouts: {
    'blog.post': () => import('./views/blog-post.vue'),
    'default': DocsLayout,
  },
  ServerError: () => import('./views/server-error.vue'),
  slots: { 'search-dialog': defineAsyncComponent(() => import('./components/search-dialog.vue')) },
  views: { 'blog.index': () => import('./views/blog-index.vue') },
})
