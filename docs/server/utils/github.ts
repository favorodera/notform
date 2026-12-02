import { siteConfig } from '#shared/site'

/**
 * Fetches a typed response from GitHub.
 * @template TData Response data type.
 * @param path API path appended to the configured base URL.
 * @param query Optional query parameters.
 * @returns The decoded API response.
 * @throws Rejects when the request fails or times out after five seconds.
 * @example
 * ```ts
 * const stars = await githubFetch<{ stargazers_count: number }>('/repos/favorodera/notform')
 * ```
 */
export async function githubFetch<TData>(path: string, query?: Record<string, number | string>): Promise<TData> {
  return $fetch<TData>(`${siteConfig.github.api}${path}`, {
    headers: {
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2026-03-10',
    },
    query,
    timeout: 5000,
  })
}
