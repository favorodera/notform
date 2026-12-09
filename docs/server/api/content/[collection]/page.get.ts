import { queryCollection, queryCollectionItemSurroundings } from '@nuxt/content/server'
import { createError, defineHandler, getQuery, getRouterParam } from 'nuxt/server'
import { isContentCollectionName } from '#shared/content-collections'

/**
 * Returns a page and its previous/next neighbors.
 * @remarks
 * The server queries the content database; the browser receives only this data.
 */
export default defineHandler(async (event) => {
  const collection = getRouterParam(event, 'collection') ?? ''
  const { path } = getQuery(event)

  if (typeof path !== 'string' || !path.startsWith('/') || !isContentCollectionName(collection)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid collection or path',
    })
  }

  const page = await queryCollection(event, collection)
    .path(path)
    .first()

  if (!page) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Page not found',
    })
  }

  const surround = await queryCollectionItemSurroundings(event, collection, path, { fields: [ 'description' ] })

  return { page, surround }
})
