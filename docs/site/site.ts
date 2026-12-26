import { version } from '../../packages/vue/package.json'

const MOTTO = [ 'Vue forms without', 'the friction' ] as const

/** The facts about NotForm that the pages share. */
export const site = {
  /** Shown as the byline of blog posts, by the id that a post lists in `authors`. */
  authors: {
    favorodera: {
      name: 'Favour Emeka',
      title: 'Maintainer',
      url: 'https://favorodera.dev',
    },
  },

  chat: {
    description: 'Answers come from these docs. Check them before you ship.',
    instructions: 'You answer questions about NotForm, a form library for Vue. Search the docs with one or two plain words, three times at most, then read the pages that fit. Always finish with an answer in text, link the pages you used, and say so when the docs do not cover something. Never invent an option, prop or method.',
    model: 'gemini-flash-lite-latest',
    suggestions: [
      'How do I show an error from my API?',
      'When does a field validate?',
      'How do I build a list of fields?',
    ],
  },

  description: 'Headless form state and validation for Vue. Bring your own schema and keep your own components.',
  git: { dir: 'docs', repo: 'notform', user: 'favorodera' },

  /** The language of the text, and how dates and numbers are written. */
  lang: 'en-GB',
  license: 'https://github.com/favorodera/notform/blob/main/LICENSE',
  motto: MOTTO.join(' '),

  /** Broken by hand, because a break that depends on the width moves when the font arrives. */
  mottoLines: MOTTO,
  name: 'NotForm',

  nav: [
    { active: 'nested-url', text: 'Docs', url: '/docs' },
    { active: 'nested-url', text: 'Blog', url: '/blog' },
    { active: 'nested-url', text: 'Releases', url: '/releases' },
  ],

  sponsor: 'https://github.com/sponsors/favorodera',

  /** Where a new reader begins. */
  start: '/docs/getting-started/quick-start',
  url: 'https://notform.favorodera.dev',
  version,
} as const
