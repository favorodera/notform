/** Returns the github stars count of the repo. */
export default defineCachedEventHandler(
  async () => {
    const data = await githubFetch<{ count: number }>(`/stargazers/count`)

    const stars = data?.count

    if (typeof stars !== 'number' || Number.isNaN(stars)) {
      throw createError({
        statusCode: 502,
        statusMessage: 'Unexpected API response shape',
      })
    }

    return stars
  },
  {
    getKey: () => {
      return 'stars'
    },
    maxAge: 60 * 60 * 24, // 24 hours
    name: 'github',
  },
)
