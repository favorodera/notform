import { buildNuxt, loadNuxt } from '@nuxt/kit'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { beforeAll, describe, expect, it } from 'vitest'
import notformModule, { type ModuleOptions } from '../src/module'

/** An app that has its own `Form` component and `useForm` composable. */
const appDirectory = fileURLToPath(new URL('fixtures/app', import.meta.url))

/**
 * Prepares the fixture app with the module installed.
 * @param options The module's options.
 * @returns The type declarations Nuxt generated for the app's components and auto-imports.
 */
async function prepareApp(options: ModuleOptions = {}): Promise<string> {
  const nuxt = await loadNuxt({
    cwd: appDirectory,
    overrides: { _prepare: true, modules: [ [ notformModule, options ] ], telemetry: false },
  })

  try {
    await buildNuxt(nuxt)

    const files = await Promise.all([ 'components.d.ts', 'imports.d.ts' ].map((file) => readFile(`${nuxt.options.buildDir}/${file}`, 'utf8')))

    return files.join('\n')
  } finally {
    await nuxt.close()
  }
}

describe('without aliases', () => {
  let declarations: string

  beforeAll(async () => {
    declarations = await prepareApp()
  }, 60_000)

  it.for([ 'Field', 'ArrayField', 'ErrorMessage', 'FieldError' ])('registers %s from notform', (name) => {
    expect(declarations).toMatch(new RegExp(String.raw`^export const ${name}: .*/vue/dist/index"\)\['${name}'\]`, 'm'))
  })

  it('keeps the component and the composable the app defines itself', () => {
    expect(declarations).toMatch(/^export const Form: .*\/app\/components\/form"/m)
    expect(declarations).toMatch(/^export \{ useForm \} from '.*\/app\/composables\/use-form'/m)
  })
})

describe('with aliases', () => {
  let declarations: string

  beforeAll(async () => {
    declarations = await prepareApp({ aliases: { Form: 'NotForm', useForm: 'useNotForm' } })
  }, 60_000)

  it('registers notform under the aliases, next to the versions of the app', () => {
    expect(declarations).toMatch(/^export const NotForm: .*\/vue\/dist\/index"\)\['Form'\]/m)
    expect(declarations).toMatch(/^export \{ useForm as useNotForm \} from '.*\/vue\/dist\/index'/m)
    expect(declarations).toMatch(/^export const Form: .*\/app\/components\/form"/m)
    expect(declarations).toMatch(/^export \{ useForm \} from '.*\/app\/composables\/use-form'/m)
  })
})
