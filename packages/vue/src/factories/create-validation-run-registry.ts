import { type MaybeRefOrGetter, reactive, readonly, toValue } from 'vue'
import type { ValidationOrigin, ValidationRun } from '../types/validation'
import { doesScopeCover, getValidationScope } from '../utils/validation-scope'

/**
 * Creates a tracker for validations that are currently running.
 *
 * Validation is async, so a second one can start before the first finishes.
 * The registry marks the older run stale, so its result is dropped instead of
 * overwriting fresher data.
 * @returns Functions to start, finish, invalidate and rerun runs.
 * @remarks One registry per form.
 * @example
 * const run = runs.startRun('field', 'email')
 * // ... await validation ...
 * if (!run.isStale) {
 *   applyResult()
 * }
 * runs.finishRun(run)
 */
export function createValidationRunRegistry() {
  /** Id of the most recently started run. Only ever goes up. */
  let latestRunId = 0

  /** Runs that started but have not finished, keyed by run id. */
  const activeRuns = reactive(new Map<number, ValidationRun>())

  /**
   * Registers a run and marks the older runs it replaces as stale.
   *
   * A run replaces another when its result would overwrite it (see `doesScopeCover`).
   * A running submit is never replaced by a non-submit run: a field check or a
   * manual `validate()` must not cancel a submit in progress.
   * @param origin What started the run.
   * @param path Dot-notation field path. Leave out for a whole-form run.
   * @param fieldId Id of the field that starts the run, if a field does.
   * @param isOutdated Tells whether the checked value has changed since. Leave out for a whole-form run.
   * @returns The new run. Check `run.isStale` and `run.needsRerun` after awaiting.
   */
  function startRun(
    origin: ValidationOrigin,
    path?: MaybeRefOrGetter<string>,
    fieldId?: symbol,
    isOutdated?: () => boolean,
  ): ValidationRun {
    const newRun: ValidationRun = {
      fieldId,
      id: ++latestRunId,
      isOutdated,
      isStale: false,
      needsRerun: false,
      origin,
      // read on demand, because a list item can move while it is being checked
      get scope() {
        return getValidationScope(toValue(path))
      },
    }

    for (const [ activeRunId, activeRun ] of activeRuns) {
      const isSparedSubmit = origin !== 'submit' && activeRun.origin === 'submit'

      if (isSparedSubmit || !doesScopeCover(newRun.scope, activeRun.scope)) {
        continue
      }

      activeRun.isStale = true
      activeRuns.delete(activeRunId)
    }

    activeRuns.set(newRun.id, newRun)

    return newRun
  }

  /**
   * Removes a run from the active list, whether it succeeded, failed or went stale. Safe to call twice.
   * @param run The run returned by `startRun`.
   */
  function finishRun(run: ValidationRun): void {
    activeRuns.delete(run.id)
  }

  /**
   * Marks the active runs of one field stale and removes them.
   * @param fieldId The field's id.
   */
  function markFieldRunsStale(fieldId: symbol): void {
    for (const [ runId, run ] of activeRuns) {
      if (run.fieldId !== fieldId) {
        continue
      }

      run.isStale = true
      activeRuns.delete(runId)
    }
  }

  /** Flags every active run to run again once it finishes (value change). */
  function markAllRunsForRerun(): void {
    for (const run of activeRuns.values()) {
      run.needsRerun = true
    }
  }

  /** Marks every active run stale and empties the list (form reset, schema change). */
  function markAllRunsStale(): void {
    for (const run of activeRuns.values()) {
      run.isStale = true
    }

    activeRuns.clear()
  }

  return {
    activeRuns: readonly(activeRuns),
    finishRun,
    markAllRunsForRerun,
    markAllRunsStale,
    markFieldRunsStale,
    startRun,
  }
}
