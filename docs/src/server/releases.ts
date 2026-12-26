import { type ChangelogEntry, fetchGitHubReleases } from '@vuesho/changelog'
import { site } from '~/site/site'

export interface Contributor {
  /** The GitHub name, when the release or the site gives it. */
  login?: string
  name: string
}

export interface Release {
  contributors: Contributor[]
  date: string
  notes: string
  version: string
}

const CONTRIBUTORS = /^### [^\n]*Contributors[\s\S]*?(?=^### |(?![\s\S]))/m

/** A link to a file of the repository, which only works on GitHub. */
const RELATIVE_LINK = /\]\((?![a-z]+:|#)(?:\.{0,2}\/)*([^)]+)\)/g
const FILES = `https://github.com/${site.git.user}/${site.git.repo}/blob/main/`

const logins = new Map<string, string>(Object.entries(site.authors).map(([ login, { name } ]) => [ name, login ]))

/**
 * Turns a GitHub release into what the page shows.
 * @param entry The release. Its list of contributors can hold email addresses, which stay out of the result.
 * @returns The release, with the contributors apart from the notes.
 */
export function toRelease(entry: ChangelogEntry): Release {
  const content = (entry.content ?? '').replaceAll('\r\n', '\n')
  const people = (CONTRIBUTORS.exec(content)?.[0] ?? '').matchAll(/^- ([^<(\n]+)(?:\(\[@([\w-]+)\])?/gm)
  const notes = content
    .replace(CONTRIBUTORS, '')
    .replace(/^\[compare changes\].*$/m, '')
    .replaceAll(RELATIVE_LINK, (_, path: string) => `](${FILES}${path})`)
    .trim()

  return {
    contributors: Array.from(people, ([ , text = '', login ]) => {
      const name = text.trim().replaceAll(/\s+/g, ' ')

      return { login: login ?? logins.get(name), name }
    }),
    date: entry.date,
    notes,
    version: entry.id,
  }
}

const DAY = 24 * 60 * 60 * 1000
interface ReleaseCache {
  releases: Promise<Release[]>
  time: number
}

// Global, because the dev server loads this file again after each edit, and once more for the search.
const shared = globalThis as typeof globalThis & { notformReleases?: ReleaseCache }
const cache = shared.notformReleases ??= { releases: Promise.resolve([]), time: 0 }

/**
 * Reads the ten newest releases from GitHub, without the early ones, and keeps them for a day.
 * @returns The releases, newest first.
 */
export function getReleases(): Promise<Release[]> {
  if (Date.now() - cache.time > DAY) {
    cache.time = Date.now()
    cache.releases = fetchReleases()
  }

  return cache.releases
}

async function fetchReleases() {
  try {
    // shortcut: one page of 30 also counts the early releases, read a second page if ten are ever not in it
    const { entries } = await fetchGitHubReleases({ owner: site.git.user, repo: site.git.repo, token: process.env.GITHUB_TOKEN })

    return entries.filter((entry) => !entry.prerelease).slice(0, 10)
      .map((entry) => toRelease(entry))
  } catch (error) {
    // The next reader asks again, instead of getting this failure for a day.
    cache.time = 0
    throw error
  }
}
