/// <reference types="vitest/config" />
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vuesho from 'vuesho/vite'
import { redirects } from './site/redirects.ts'

const folder = (path: string) => fileURLToPath(new URL(path, import.meta.url))

/**
 * Fetches the GitHub star count at build time, which avoids the API rate limit for visitors.
 * @returns The star count, or 0 when the request fails. The header hides the count when it is 0.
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

// Cached by Vercel for 24 hours, then revalidated in the background.
const DAILY = { isr: 86_400 }

// Each page also has a `.md` version, so both addresses are redirected.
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
    // An array keeps the order: the first match wins, so the longer alias comes first.
    alias: [
      // Lets the shadcn-vue example use the import path that the CLI generates.
      { find: '@/components/ui', replacement: folder('examples/shadcn-vue') },
      { find: '@', replacement: folder('src') },
      { find: '~', replacement: folder('.').replace(/[\\/]$/, '') },
    ],
  },
  test: {
    include: [
      'tests/**/*.test.ts',
      // Shown in the guide on testing a form.
      'examples/snippets/sign-up.test.ts',
    ],
  },
}))
