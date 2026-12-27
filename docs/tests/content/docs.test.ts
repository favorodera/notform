import { globSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'
import { describe, expect, it } from 'vitest'
import { redirects } from '~/site/redirects'

const content = fileURLToPath(new URL('../../content/docs', import.meta.url))
const library = fileURLToPath(new URL('../../../packages/vue/src', import.meta.url))

const read = (cwd: string, pattern: string) => globSync(pattern, { cwd }).map((file) => ({ file, text: readFileSync(`${cwd}/${file}`, 'utf8') }))
const parse = (text: string) => ts.createSourceFile('file.ts', text, ts.ScriptTarget.Latest, true).statements

const reference = read(content, 'reference/*.md')
  .map(({ text }) => text)
  .join('\n')

// Returns the reference section of an export.
const entry = (name: string) => reference.split(/^(?=## )/m).find((part) => part.split('\n', 1)[0]?.endsWith(`[#${name}]`))

const publicNames = [ 'index.ts', 'public-types.ts' ]
  .flatMap((file) => parse(readFileSync(`${library}/${file}`, 'utf8')))
  .flatMap((statement) => (ts.isExportDeclaration(statement) && statement.exportClause && ts.isNamedExports(statement.exportClause)
    ? statement.exportClause.elements.map(({ name }) => name.text)
    : []))

// Returns the members declared directly in a library type, without inherited ones.
function membersOf(typeName: string) {
  const declaration = read(library, 'types/*.ts')
    .flatMap(({ text }) => [ ...parse(text) ])
    .find((statement) => ts.isTypeAliasDeclaration(statement) && statement.name.text === typeName) as ts.TypeAliasDeclaration

  const parts = ts.isIntersectionTypeNode(declaration.type) ? declaration.type.types : [ declaration.type ]

  return parts.flatMap((part) => (ts.isTypeLiteralNode(part) ? part.members.map((member) => member.name?.getText() ?? '') : []))
}

describe('docs', () => {
  it('takes code from files that are type-checked, or says that it does not', () => {
    const unchecked = read(content, '**/*.md').flatMap(({ file, text }) => text
      .matchAll(/^```(?:ts|vue|vue-html)\b(?!.*\bnocheck\b).*$/gm)
      .map(([ line ]) => `${file}: ${line}`)
      .toArray())

    expect(unchecked).toStrictEqual([])
  })

  it('sends each address that moved to a page and a heading that exist', () => {
    const missing = Object.entries(redirects).filter(([ from, to ]) => {
      const [ path = '', heading ] = to.replace('/docs', '').split('#', 2)
      const [ page ] = read(content, `${path.slice(1) || 'index'}.md`)
      const headings = page?.text.matchAll(/^## (.+?)(?: \[#(\w+)\])?$/gm).map(([ , text, id ]) => id ?? text?.toLowerCase()
        .replaceAll(' ', '-'))
        .toArray()

      return from === to || !headings || (heading && !headings.includes(heading))
    })

    expect(missing).toStrictEqual([])
  })

  it('has every public name in the reference', () => {
    expect(publicNames.length).toBeGreaterThan(20)
    expect(publicNames.filter((name) => !entry(name) && !reference.includes(`\`${name}\`,`) && !reference.includes(`\`${name}\` |`))).toStrictEqual([])
  })

  it('has no entry for a name that is gone', () => {
    const entries = reference.matchAll(/^## .*\[#(\w+)\]$/gm)
      .map(([ , name ]) => name as string)
      .toArray()

    expect(entries.filter((name) => name !== 'aliases' && !publicNames.includes(name))).toStrictEqual([])
  })

  it.for([
    [ 'FormConfig', 'FormConfig' ],
    [ 'FormInstance', 'UseFormInstance', 'FormInstance' ],
    [ 'FieldInstance', 'FieldInstance' ],
    [ 'FieldConfig', 'FieldConfig' ],
    [ 'ArrayFieldInstance', 'ArrayFieldInstance' ],
    [ 'ArrayItemInstance', 'ArrayItemInstance' ],
  ])('lists every member of %s', ([ typeName, ...entries ]) => {
    const text = entries.map((name) => entry(name)).join('\n')
    const members = membersOf(typeName)

    expect(members.length).toBeGreaterThan(0)
    expect(members.filter((name) => !text.includes(`| \`${name}\` |`))).toStrictEqual([])
  })
})
