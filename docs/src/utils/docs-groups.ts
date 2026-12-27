import type { Item, Node, Root } from 'vuesho/page-tree'

const isPage = (node: Node): node is Item => node.type === 'page'

/**
 * Groups the docs pages for the sidebar and the search dialog: top-level pages first, then one group per folder.
 * @param tree The page tree of the docs.
 * @returns The non-empty groups.
 */
export function docsGroups(tree: Root) {
  return [
    { pages: tree.children.filter((node) => isPage(node)), title: 'Overview' },
    ...tree.children.filter((node) => node.type === 'folder').map((folder) => ({
      pages: [ ...(folder.index ? [ folder.index ] : []), ...folder.children.filter((node) => isPage(node)) ],
      title: folder.name,
    })),
  ].filter((group) => group.pages.length)
}
