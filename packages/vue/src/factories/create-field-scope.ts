import type { ArrayFieldInstance } from '../types/array-field'
import type { FieldConfig, FieldInstance } from '../types/field'
import type { FieldHost, FieldNode, FieldScope } from '../types/internal'
import { joinPath } from '../utils/path'
import { createArrayField } from './create-array-field'
import { createField } from './create-field'

/**
 * Creates a scope: the place that creates fields under a base path and keeps
 * one instance per relative path.
 *
 * Caching is what gives fields a stable identity. A template may call
 * `form.field('name')` on every render and always gets the same field, so its
 * id, touched state and pending validation survive re-renders.
 * @param host The form the fields belong to.
 * @param getBasePath Returns the base path. The form root uses `() => ''`; an array item
 * uses its own current path, so nested fields follow the item when it moves.
 * @returns The scope. After `dispose()`, fields it still hands out are inert.
 */
export function createFieldScope(host: FieldHost, getBasePath: () => string): FieldScope {
  const nodes = new Map<string, FieldNode<unknown>>()

  let isDisposed = false

  /**
   * Returns the cached field for a key, or creates it.
   * @param key Kind and relative path of the field.
   * @param create Creates the field and its teardown.
   * @returns The field instance.
   */
  function getOrCreate<TInstance>(key: string, create: () => FieldNode<TInstance>): TInstance {
    let node = nodes.get(key)

    if (!node) {
      node = create()
      nodes.set(key, node)

      // a stale handle (e.g. a removed array item) must not get live fields
      if (isDisposed) {
        node.dispose()
      }
    }

    return node.instance as TInstance
  }

  function field(path: string, config?: FieldConfig): FieldInstance<unknown> {
    return getOrCreate(`field:${path}`, () => createField<unknown>(host, {
      config,
      getPath: () => joinPath(getBasePath(), path),
    }))
  }

  function arrayField(path: string, config?: FieldConfig): ArrayFieldInstance<unknown> {
    return getOrCreate(`array:${path}`, () => createArrayField<unknown>(host, {
      config,
      createScope: (getItemPath) => createFieldScope(host, getItemPath),
      getPath: () => joinPath(getBasePath(), path),
    }))
  }

  function dispose(): void {
    isDisposed = true

    for (const node of nodes.values()) {
      node.dispose()
    }

    nodes.clear()
  }

  return { arrayField, dispose, field }
}
