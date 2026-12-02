import { defineCachedEventHandler } from 'nitropack/runtime'
import { createError } from 'nuxt/server'
import { githubFetch } from '#server/utils/github'

/** Returns the cached GitHub star count. */
export default defineCachedEventHandler(async () => {
  const data = await githubFetch<{ count: number }>(`/stargazers/count`)

  const stars = data?.count

  if (typeof stars !== 'number' || Number.isNaN(stars)) {
    throw createError({
      statusCode: 502,
      statusMessage: 'Unexpected API response shape',
    })
  }

  return stars
}, {
  getKey: () => {
    return 'github-stars'
  },
  maxAge: 60 * 60 * 24, // One day
})
