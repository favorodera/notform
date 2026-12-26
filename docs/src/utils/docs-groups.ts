import type { Item, Node, Root } from 'vuesho/page-tree'

const isPage = (node: Node): node is Item => node.type === 'page'

/**
 * The docs as the sidebar and the search list them: the pages at the top, then a group for each folder.
 * @param tree The page tree of the docs.
 * @returns The groups that have pages.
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
