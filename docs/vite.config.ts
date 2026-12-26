import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vuesho from 'vuesho/vite'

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

export default defineConfig(async () => ({
  define: { 'import.meta.env.VITE_STARS': JSON.stringify(await fetchStars() ?? 0) },
  nitro: { routeRules: { '/_vuesho/pages/releases.json': DAILY, '/releases': DAILY, '/releases.png': DAILY } },
  plugins: [ vuesho() ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('src', import.meta.url)),
      '~': fileURLToPath(new URL('.', import.meta.url)).replace(/[\\/]$/, ''),
    },
  },
}))
