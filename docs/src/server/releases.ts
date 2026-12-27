import { type ChangelogEntry, fetchGitHubReleases } from '@vuesho/changelog'
import { site } from '~/site/site'

export interface Contributor {
  /** GitHub username, when known. */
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

/** Matches relative links to repository files, which only resolve on GitHub. */
const RELATIVE_LINK = /\]\((?![a-z]+:|#)(?:\.{0,2}\/)*([^)]+)\)/g
const FILES = `https://github.com/${site.git.user}/${site.git.repo}/blob/main/`

const logins = new Map<string, string>(Object.entries(site.authors).map(([ login, { name } ]) => [ name, login ]))

/**
 * Converts a GitHub release to the format of the releases page.
 * @param entry The GitHub release. Email addresses in its contributor list are omitted from the result.
 * @returns The release, with the contributors separated from the notes.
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

// Stored globally because the dev server evaluates this module more than once.
const shared = globalThis as typeof globalThis & { notformReleases?: ReleaseCache }
const cache = shared.notformReleases ??= { releases: Promise.resolve([]), time: 0 }

/**
 * Fetches the ten latest stable releases from GitHub and caches them for 24 hours.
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
    // shortcut: reads one page of 30 entries, which has fewer than ten stable releases if prereleases outnumber them
    const { entries } = await fetchGitHubReleases({ owner: site.git.user, repo: site.git.repo, token: process.env.GITHUB_TOKEN })

    return entries.filter((entry) => !entry.prerelease).slice(0, 10)
      .map((entry) => toRelease(entry))
  } catch (error) {
    // Failed requests are not cached, so the next call retries.
    cache.time = 0
    throw error
  }
}
