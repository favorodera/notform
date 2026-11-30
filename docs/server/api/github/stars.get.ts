import { createError, defineHandler } from 'nuxt/server'
import { githubFetch } from '#server/utils/github'

/** Returns the github stars count of the repo. Cached with a route rule. */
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
