import { queryCollectionSearchSections } from '@nuxt/content/server'
import { createError, defineHandler, getRouterParam } from 'nuxt/server'
import { isContentCollectionName } from '#shared/content-collections'

/**
 * Returns the searchable text sections of a collection.
 * @remarks
 * Text only, no rendered content. Cached with a route rule.
 */
export default defineHandler(async (event) => {
  const collection = getRouterParam(event, 'collection') ?? ''

  if (!isContentCollectionName(collection)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid collection',
    })
  }

  return queryCollectionSearchSections(event, collection, { ignoredTags: ['style'] })
})
