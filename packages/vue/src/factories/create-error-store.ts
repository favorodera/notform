import { reactive } from 'vue'
import type { PathSegments } from '../types/path'
import type { ValidationIssue } from '../types/validation'
import type { IndexMapper } from '../utils/array'
import { isSamePath, splitPath } from '../utils/path'
import { remapIssueIndex } from '../utils/validation-issue'

/**
 * Creates the live list of a form's errors and the functions that change it.
 *
 * Errors are kept as the schema reports them, by path. Array mutations re-point them.
 * @param initialErrors The errors to start with. The store takes over this array.
 * @returns The reactive list and its functions.
 * @remarks One store per form.
 */
export function createErrorStore(initialErrors: ValidationIssue[]) {
  const errors = reactive(initialErrors) as ValidationIssue[]

  function replaceErrors(nextErrors: readonly ValidationIssue[]): void {
    errors.splice(0, errors.length, ...nextErrors)
  }

  function clearErrors(): void {
    errors.length = 0
  }

  function getFieldErrors(path: string): ValidationIssue[] {
    const targetPath = splitPath(path)

    return errors.filter((error) => isSamePath(error.path, targetPath))
  }

  /**
   * Replaces the errors sitting exactly at a path. Leaves the other errors alone.
   * @param segments The path whose errors are replaced.
   * @param nextIssues The new errors for that path.
   */
  function replaceErrorsAt(segments: PathSegments, nextIssues: ValidationIssue[]): void {
    const keptErrors = errors.filter((error) => !isSamePath(error.path, segments))

    // nothing to remove and nothing to add: don't wake up everything that watches `errors`
    if (keptErrors.length === errors.length && nextIssues.length === 0) {
      return
    }

    replaceErrors([ ...keptErrors, ...nextIssues ])
  }

  function setError(error: ValidationIssue): void {
    if (error.path) {
      replaceErrorsAt(error.path, [ error ])
    } else {
      errors.push(error)
    }
  }

  /**
   * Re-points the errors inside an array after it was mutated, so each error stays with its item.
   * @param arrayPath Path of the mutated array.
   * @param mapIndex Translates an item's old index to its new one (`undefined` drops the error).
   */
  function remapArrayErrors(arrayPath: string, mapIndex: IndexMapper): void {
    const arraySegments = splitPath(arrayPath)
    const remappedErrors: ValidationIssue[] = []
    let hasChanged = false

    for (const error of errors) {
      const remapped = remapIssueIndex(error, arraySegments, mapIndex)

      if (remapped !== error) {
        hasChanged = true
      }

      if (remapped) {
        remappedErrors.push(remapped)
      }
    }

    if (hasChanged) {
      replaceErrors(remappedErrors)
    }
  }

  return {
    clearErrors,
    errors,
    getFieldErrors,
    remapArrayErrors,
    replaceErrors,
    replaceErrorsAt,
    setError,
  }
}
