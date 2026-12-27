import type { Plugin } from 'vuesho/config'

/**
 * Removes the lines that name a part of a file, which a page only needs to include that part.
 * @param code The code of a block.
 * @returns The code without them.
 */
export function withoutRegions(code: string) {
  return code.replaceAll(/^[ \t]*(?:\/\/|<!--) #(?:end)?region\b.*\n/gm, '').replaceAll(/\n{3,}/g, '\n\n')
}

/** Shows a whole file of `examples/` without the names of its parts, on the page and in its Markdown. */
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
