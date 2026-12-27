import type { Plugin } from 'vuesho/config'

/**
 * Removes `#region` and `#endregion` comments, which are only needed to include part of a file.
 * @param code The source code.
 * @returns The code without region comments.
 */
export function withoutRegions(code: string) {
  return code.replaceAll(/^[ \t]*(?:\/\/|<!--) #(?:end)?region\b.*\n/gm, '').replaceAll(/\n{3,}/g, '\n\n')
}

/** Strips region comments from included code, in the rendered page and in its Markdown version. */
export const hideRegions: Plugin = {
  markdown: () => ({
    markdownItPlugins: [
      (md) => {
        md.core.ruler.after('vue_include', 'hide_regions', ({ tokens }) => {
          for (const token of tokens) {
            if (token.type === 'fence') token.content = withoutRegions(token.content)
          }
        })
      },
    ],
  }),
  name: 'notform:hide-regions',
}
