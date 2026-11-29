import { isContentCollectionName } from '#shared/content-collections'

/** Returns the navigation tree of a collection. Cached, because it only changes on deploy. */
export default defineCachedEventHandler(
  async (event) => {
    const collection = getRouterParam(event, 'collection') ?? ''

    if (!isContentCollectionName(collection)) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid collection',
      })
    }

    const navigation = await queryCollectionNavigation(event, collection)

    // the first level is the collection folder itself
    return navigation[0]?.children ?? []
  },
  {
    getKey: (event) => {
      const collection = getRouterParam(event, 'collection') ?? ''

      if (!isContentCollectionName(collection)) {
        throw createError({
          statusCode: 400,
          statusMessage: 'Invalid collection',
        })
      }

      return collection
    },
    maxAge: 60 * 60, // 1 hour
    name: 'content:navigation',
  },
)
