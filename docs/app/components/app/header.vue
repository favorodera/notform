<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import { type ContentCollectionName, isContentCollectionName } from '#shared/content-collections'
import { siteConfig, type SiteLink } from '#shared/site'

const search = useSearch()

const route = useRoute()

/** Collection selected from the first route path segment. */
const collection = computed<ContentCollectionName | undefined>(() => {
  const routeCollection = route.path.split('/').find(Boolean)

  return routeCollection && isContentCollectionName(routeCollection)
    ? routeCollection
    : undefined
})

const navigation = useCollectionNavigation(collection)

const githubStars = useFetch('/api/github/stars', {
  default: () => {
    return '20' // shown while pending or on error
  },
  key: 'github:stars',
  lazy: true, // don't block navigation
  transform: (stars: number) => {
    const numberFormatter = new Intl.NumberFormat('en', {
      maximumFractionDigits: 1,
      notation: 'compact',
    })

    return numberFormatter.format(stars)
  },
})

/**
 * Checks whether the current route matches a navigation link.
 * @param link Link from `siteConfig`.
 * @returns `true` when the route matches the link's active prefix.
 * @remarks
 * Matches full path segments, so `/docs` doesn't match `/docs-archive`.
 */
function isLinkActive(link: SiteLink) {
  const { activePrefix } = link

  if (!activePrefix) {
    return false
  }

  return route.path === activePrefix || route.path.startsWith(`${activePrefix}/`)
}

/**
 * Builds primary navigation items for desktop and mobile.
 * @remarks
 * Recomputed on route changes to update active states.
 */
const navigationItems = computed<NavigationMenuItem[]>(() => {
  return siteConfig.navigation.map((link) => {
    return {
      active: isLinkActive(link),
      external: link.external,
      label: link.label,
      target: link.external ? '_blank' : undefined,
      to: link.to,
    }
  })
})

/**
 * Adds the GitHub link and star count to the mobile menu.
 * @remarks
 * The desktop header hides its GitHub button on small screens.
 */
const mobileNavigationItems = computed<NavigationMenuItem[]>(() => {
  return [
    ...navigationItems.value,
    {
      badge: {
        label: githubStars.data.value,
        size: 'sm',
        variant: 'subtle',
      },
      external: true,
      label: siteConfig.links.github.label,
      target: '_blank',
      to: siteConfig.links.github.to,
    },
  ]
})
</script>

<template>
  <Header
    to="/"
    :ui="{
      root: 'border-none',
      title: 'items-center',
    }"
    :toggle="{
      variant: 'subtle',
    }"
    mode="slideover"
  >
    <template #title>
      <AppLogo />

      <Badge
        :label="`v${siteConfig.version}`"
        variant="subtle"
        size="sm"
        class="block-4"
      />
    </template>

    <!-- Hidden below the `lg` breakpoint. -->
    <NavigationMenu
      :items="navigationItems"
      aria-label="Primary"
    />

    <template #right>
      <ContentSearchButton
        size="sm"
        :collapsed="false"
        variant="subtle"
        class="max-lg:hidden"
        label="Search"
      />

      <ContentSearchButton
        size="sm"
        variant="subtle"
        class="lg:hidden"
      />

      <ClientOnly>
        <LazyContentSearch
          :files="search.files.value"
          :links="search.links.value"
          :navigation="search.navigation.value"
          :loading="search.status.value === 'pending'"
          :color-mode="false"
          placeholder="Search documentation..."
          :ui="{
            itemLeadingIcon: 'hidden',
          }"
        />
      </ClientOnly>

      <Button
        :aria-label="`${siteConfig.links.github.label} repository`"
        :label="githubStars.data.value"
        :to="siteConfig.links.github.to"
        external
        icon="simple-icons:github"
        size="sm"
        target="_blank"
        variant="subtle"
        class="max-lg:hidden"
      />

      <ColorModeButton
        size="sm"
        variant="subtle"
      />
    </template>

    <!-- Mobile navigation, route tree, then sponsor card. -->
    <template #body>
      <NavigationMenu
        :items="mobileNavigationItems"
        aria-label="Primary"
        orientation="vertical"
      />

      <template v-if="navigation.data.value.length > 0">
        <Separator class="my-4" />

        <ContentNavigation
          :navigation="navigation.data.value"
          :collapsible="false"
        />
      </template>

      <AppSponsorCard class="mbs-8" />
    </template>
  </Header>
</template>
