import { google } from '@ai-sdk/google'
import { chatPlugin } from '@vuesho/ai/chat'
import { mcpPlugin } from '@vuesho/ai/mcp'
import { blogPlugin } from '@vuesho/blog'
import { readFile } from 'node:fs/promises'
import { createSite, recommendedPreset } from 'vuesho/config'
import { defineCollections, defineDocs } from 'vuesho/content'
import { ogImagePlugin } from 'vuesho/og'
import { site } from './site/site'
import { hideRegions } from './src/markdown/hide-regions'
import { chatLimit } from './src/server/chat-limit'
import { getReleases } from './src/server/releases'

const ogFont = 'node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2'

const docs = defineDocs({ dir: 'content/docs' })
const blog = defineCollections({ dir: 'content/blog', type: 'doc' })

async function indexReleases() {
  try {
    const releases = await getReleases()

    return releases.map(({ version }) => ({
      id: `/releases#${version}`,
      structuredData: { contents: [], headings: [] },
      title: `Release ${version}`,
      url: `/releases#${version}`,
    }))
  } catch {
    // The docs stay searchable when GitHub does not answer.
    return []
  }
}

export default createSite({
  blog: blog.toSource({ baseDir: 'blog' }),
  docs: docs.toSource({ baseDir: 'docs' }),
})
  .plugins(
    recommendedPreset({
      rss: {
        channel: { title: `${site.name} blog` },
        filter: ({ page }) => page?.type === 'blog',
      },
      search: {
        additionalIndexes: indexReleases,
      },
    }),
    ogImagePlugin({
      options: async () => ({
        fonts: [ { data: await readFile(ogFont), name: 'Geist' } ],
        images: [ { data: await readFile('site/og-image.png'), src: 'grain' } ],
      }),
    }),
    hideRegions,
    blogPlugin({ authors: site.authors, source: 'blog' }),
    mcpPlugin({ server: { name: `${site.name} docs`, version: site.version } }),
    chatLimit,
    chatPlugin({
      instructions: site.chat.instructions,
      model: google(site.chat.model),
      // The default of 5 can run out on searches, before the answer.
      stopWhen: ({ steps }) => steps.length >= 10,
    }),
  )
  .config({
    site: {
      baseUrl: site.url,
      description: site.description,
      git: site.git,
      lang: site.lang,
      name: site.name,
    },
    ui: { layoutProps: { links: [ ...site.nav ] } },
  })
