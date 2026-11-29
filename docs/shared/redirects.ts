/**
 * Documentation URLs that moved, mapped to where their content lives now.
 * @remarks
 * `nuxt.config.ts` turns each entry into a permanent redirect, for the page and
 * for its `.md` variant, so links from the README, npm, search engines and AI
 * tools keep working. Add a line here whenever a page is renamed or merged.
 */
export const legacyRedirects: Readonly<Record<string, string>> = {
  '/docs/ai/working-with-ai': '/docs/ai/llms-txt',
  '/docs/components/array-field': '/docs/api/array-field',
  '/docs/components/field': '/docs/api/field',
  '/docs/components/field-error': '/docs/api/field-error',
  '/docs/components/form': '/docs/api/form',
  '/docs/composables/use-form': '/docs/api/use-form',
  '/docs/guides/schema-input-output': '/docs/getting-started/core-concepts',
  '/docs/integrations/custom-components': '/docs/integrations/overview',
  '/docs/reference/faq': '/docs/getting-started/introduction',
  '/docs/reference/troubleshooting': '/docs/guides/troubleshooting',
  '/docs/reference/types': '/docs/api/types',
}
