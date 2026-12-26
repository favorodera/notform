import { siteConfig } from '#shared/site'

/**
 * Fetches a typed response from GitHub.
 * @template TData Response data type.
 * @param path Path inside the NotForm repository, appended to its API URL.
 * @returns The decoded API response.
 * @throws Rejects when the request fails or times out after five seconds.
 * @example
 * ```ts
 * const stars = await githubFetch<{ count: number }>('/stargazers/count')
 * ```
 */
export async function githubFetch<TData>(path: string): Promise<TData> {
  return $fetch<TData>(`${siteConfig.github.api}${path}`, {
    headers: {
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2026-03-10',
    },
    timeout: 5000,
  })
}
