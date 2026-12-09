import { queryCollectionSearchSections } from '@nuxt/content/server'
import { createError, defineHandler, getRouterParam } from 'nuxt/server'
import { isContentCollectionName } from '#shared/content-collections'

/**
 * Returns searchable text sections for a collection.
 * @remarks
 * Returns text only; the route rule caches the response.
 */
export default defineHandler(async (event) => {
  const collection = getRouterParam(event, 'collection') ?? ''

  if (!isContentCollectionName(collection)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid collection',
    })
  }

  return queryCollectionSearchSections(event, collection, { ignoredTags: [ 'style' ] })
})
