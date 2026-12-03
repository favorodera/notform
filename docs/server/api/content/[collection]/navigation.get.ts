import { queryCollectionNavigation } from '@nuxt/content/server'
import { createError, defineHandler, getRouterParam } from 'nuxt/server'
import { isContentCollectionName } from '#shared/content-collections'

/** Returns cached collection navigation. */
export default defineHandler(async (event) => {
  const collection = getRouterParam(event, 'collection') ?? ''

  if (!isContentCollectionName(collection)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid collection',
    })
  }

  const navigation = await queryCollectionNavigation(event, collection)

  // The first item is the collection folder.
  return navigation[0]?.children ?? []
})
