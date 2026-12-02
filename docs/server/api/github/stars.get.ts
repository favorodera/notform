import { createError, defineHandler } from 'nuxt/server'
import { githubFetch } from '#server/utils/github'

/** Returns the cached GitHub star count. */
export default defineHandler(async () => {
  const data = await githubFetch<{ count: number }>(`/stargazers/count`)

  const stars = data?.count

  if (typeof stars !== 'number' || Number.isNaN(stars)) {
    throw createError({
      statusCode: 502,
      statusMessage: 'Unexpected API response shape',
    })
  }

  return stars
})
