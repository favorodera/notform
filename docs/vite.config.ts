import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vuesho from 'vuesho/vite'
import { redirects } from './site/redirects.ts'

const folder = (path: string) => fileURLToPath(new URL(path, import.meta.url))

/**
 * Reads the stars once, when the site is built, because GitHub limits how often a reader can ask.
 * @returns The number, or 0 when GitHub does not answer: the button then shows without it.
 */
async function fetchStars() {
  try {
    const response = await fetch('https://api.github.com/repos/favorodera/notform', { signal: AbortSignal.timeout(5000) })
    const { stargazers_count: stars } = await response.json() as { stargazers_count?: number }

    return stars
  } catch {
    return 0
  }
}

// Vercel keeps the page, its data and its image for a day, then reads GitHub again in the background.
const DAILY = { isr: 86_400 }

// Every page is also there as Markdown.
const MOVED = Object.fromEntries(Object.entries(redirects).flatMap(([ from, to ]) => [
  [ from, { redirect: { status: 301, to } } ],
  [ `${from}.md`, { redirect: { status: 301, to: to.replace(/(?=#|$)/, '.md') } } ],
]))

export default defineConfig(async () => ({
  define: { 'import.meta.env.VITE_STARS': JSON.stringify(await fetchStars() ?? 0) },
  nitro: {
    routeRules: {
      ...MOVED,
      '/_vuesho/pages/releases.json': DAILY,
      '/releases': DAILY,
      '/releases.png': DAILY,
    },
  },
  plugins: [ vuesho() ],
  resolve: {
    // A list, because the first match wins.
    alias: [
      // The import a reader has in their own project, for the shadcn-vue example. The site has no such folder.
      { find: '@/components/ui', replacement: folder('examples/shadcn-vue') },
      { find: '@', replacement: folder('src') },
      { find: '~', replacement: folder('.').replace(/[\\/]$/, '') },
    ],
  },
}))
