import { queryCollectionNavigation } from '@nuxt/content/server'
import { createError, defineHandler, getRouterParam } from 'nuxt/server'
import { isContentCollectionName } from '#shared/content-collections'

/** Returns the navigation tree of a collection. Cached with a route rule. */
export default defineHandler(async (event) => {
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
})
