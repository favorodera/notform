import { isContentCollectionName } from '#shared/content-collections'

/**
 * Returns the searchable text sections of a collection.
 * @remarks
 * Text only, no rendered content. The browser requests it the first time the
 * search palette opens, instead of downloading the whole content database.
 */
export default defineCachedEventHandler(
  async (event) => {
    const collection = getRouterParam(event, 'collection') ?? ''

    if (!isContentCollectionName(collection)) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid collection',
      })
    }

    return queryCollectionSearchSections(
      event,
      collection,
      { ignoredTags: ['style'] },
    )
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
    name: 'content:search',
  },
)
