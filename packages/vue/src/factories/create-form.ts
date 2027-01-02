import type { Promisable } from 'type-fest'
import { dequal } from 'dequal'
import { computed, getCurrentScope, type MaybeRefOrGetter, onScopeDispose, reactive, ref, shallowReactive, shallowRef, toValue, watch } from 'vue'
import type { DeepPartial } from '../types/deep-partial'
import type { FormConfig, FormInstance } from '../types/form'
import type { FieldHost } from '../types/internal'
import type { FormSchema, SchemaInput, SchemaOutput } from '../types/schema'
import type { ValidationIssue, ValidationOrigin, ValidationOutcome, ValidationResult } from '../types/validation'
import { cloneValue } from '../utils/clone'
import { getValueAtPath, isSamePath, setValueAtPath, splitPath } from '../utils/path'
import { createValidationIssueFromError } from '../utils/validation-issue'
import { isFieldAffectedByScope } from '../utils/validation-scope'
import { createErrorStore } from './create-error-store'
import { createFieldScope } from './create-field-scope'
import { createValidationRunRegistry } from './create-validation-run-registry'

/**
 * Builds a complete reactive form: values, errors, validation, submit handling,
 * and the registry that gives every field a stable identity.
 *
 * Single source of truth:
 * - values live in `values`; fields only point at them by path;
 * - errors live in `errors` as the schema reports them (by path); array mutations re-point them;
 * - touched state lives in `touchedFields`, keyed by field id, so it survives reordering;
 * - pending debounced validations live in `fieldTasks`, keyed by field id.
 * @template TSchema - The schema describing the form's data (must be an object schema).
 * @param config Schema, starting values/errors, and the submit handler.
 * @returns The full reactive form.
 * @remarks Internal building block. Prefer the `useForm` composable.
 */
export function createForm<TSchema extends FormSchema>(config: FormConfig<TSchema>): FormInstance<TSchema> {
  type ThisForm = FormInstance<TSchema>

  // State

  /*
   * Starting snapshots, deep-copied so later edits can never alter what the form started with.
   * Never mutated: `reset(values)` replaces them as a whole.
   */
  const initialValues = shallowRef(cloneValue(config.initialValues ?? {} as ThisForm['initialValues']))
  const initialErrors = shallowRef<ValidationIssue[]>(cloneValue(config.initialErrors ?? []))

  /** Live form data (a separate copy of the initial values). */
  const values = reactive(cloneValue(initialValues.value)) as ThisForm['values']

  /** Live validation errors (a separate copy of the initial errors). */
  const errorStore = createErrorStore(cloneValue(initialErrors.value))
  const { errors } = errorStore

  /** Ids of the fields that were blurred. */
  const touchedFields = shallowReactive(new Set<symbol>())

  /** Debounced validations waiting to fire, by field id. */
  const fieldTasks = new Map<symbol, ReturnType<typeof setTimeout>>()

  const isSubmitting = ref(false)
  const submitCount = ref(0)
  const resetCount = ref(0)

  // Derived state

  const isSubmitted = computed(() => submitCount.value > 0)

  const isTouched = computed(() => isSubmitted.value || touchedFields.size > 0)

  const isDirty = computed(() => !dequal(values, initialValues.value))

  const isValid = computed(() => errors.length === 0)

  // Touched state and delayed tasks (by field id)

  function touchField(id: symbol): void {
    touchedFields.add(id)
  }

  function untouchField(id: symbol): void {
    touchedFields.delete(id)
  }

  function isFieldTouched(id: symbol): boolean {
    return isSubmitted.value || touchedFields.has(id)
  }

  function cancelFieldTask(id: symbol): void {
    const timer = fieldTasks.get(id)

    if (timer === undefined) {
      return
    }

    clearTimeout(timer)
    fieldTasks.delete(id)
  }

  function cancelAllFieldTasks(): void {
    for (const timer of fieldTasks.values()) {
      clearTimeout(timer)
    }

    fieldTasks.clear()
  }

  function scheduleFieldTask(id: symbol, delay: number, task: () => void): void {
    cancelFieldTask(id)

    fieldTasks.set(id, setTimeout(() => {
      fieldTasks.delete(id)
      task()
    }, delay))
  }

  // Validation plumbing

  /** Tracks running validations so outdated results can be discarded. */
  const validationRuns = createValidationRunRegistry()

  /**
   * Increases every time a submit starts. A submit loop keeps going only while its own
   * attempt id is still the latest, so bumping this elsewhere cancels the submit in progress.
   */
  let latestSubmitAttemptId = 0

  const isValidating = computed(() => {
    for (const activeRun of validationRuns.activeRuns.values()) {
      if (!activeRun.isOutdated?.()) {
        return true
      }
    }

    return false
  })

  /**
   * Validates a snapshot of the current values against the schema.
   * @returns The schema result (`{ value }` or `{ issues }`), sync or async.
   */
  function validateAgainstSchema() {
    const schema = toValue(config.schema)

    // validate a plain deep copy: the user may keep typing while validation is still running
    const valuesSnapshot = cloneValue(values) as SchemaInput<TSchema>

    return schema['~standard'].validate(valuesSnapshot) as Promisable<ValidationResult<SchemaOutput<TSchema>>>
  }

  /**
   * Runs one validation. Never throws: a crashing schema becomes a normal issue.
   * The caller finishes the run, so a reset or a removed row can still cancel it until then.
   * @param origin What started this validation.
   * @param path Dot-notation field path. Leave out for a whole-form run.
   * @param fieldId Id of the field that starts the run, if a field does.
   * @param isOutdated Tells whether the checked value has changed since. Leave out for a whole-form run.
   * @returns The schema result and the run, still active.
   */
  async function runValidation(
    origin: ValidationOrigin,
    path?: MaybeRefOrGetter<string>,
    fieldId?: symbol,
    isOutdated?: () => boolean,
  ): Promise<ValidationOutcome<SchemaOutput<TSchema>>> {
    const run = validationRuns.startRun(origin, path, fieldId, isOutdated)

    try {
      return { result: await validateAgainstSchema(), run }
    } catch (error) {
      return { result: { issues: [ createValidationIssueFromError(error, toValue(path)) ] }, run }
    }
  }

  // a new schema makes every running validation pointless
  watch(
    () => toValue(config.schema),
    () => {
      validationRuns.markAllRunsStale()
    },
    { flush: 'sync' },
  )

  // new data only outdates them: dropping them would lose the errors of the fields that did not change
  watch(
    values,
    () => {
      validationRuns.markAllRunsForRerun()
    },
    { deep: true, flush: 'sync' },
  )

  // Values

  function getValue(path: string): unknown {
    return getValueAtPath(values, path)
  }

  function setValue(path: string, value: unknown): void {
    // a copy, so later edits never reach the object that was passed in
    setValueAtPath(values, path, cloneValue(value))
  }

  // Validation actions

  function isFieldValidating(path: string): boolean {
    const fieldSegments = splitPath(path)

    for (const activeRun of validationRuns.activeRuns.values()) {
      if (!activeRun.isOutdated?.() && isFieldAffectedByScope(activeRun.scope, fieldSegments)) {
        return true
      }
    }

    return false
  }

  /**
   * Validates a single field and updates only that field's errors.
   * The whole form is checked against the schema, but only issues sitting exactly at `path` are kept.
   * If another field changed meanwhile, the check runs again. If this field changed, the result is
   * dropped: its own events decide when to check the new value.
   * @param path Dot-notation path to the field. A ref or getter is followed when the field moves.
   * @param id The field's id, so the check can be cancelled when the field is disposed.
   * @returns `{ issues }` if the field is invalid, otherwise `{ value }` with its current input value.
   * A dropped result is returned, but the errors are left untouched.
   */
  async function validateField(path: MaybeRefOrGetter<string>, id?: symbol): Promise<ValidationResult<unknown>> {
    const fieldSegments = splitPath(toValue(path))
    const checkedValue = getValue(toValue(path))

    function isOutdated(): boolean {
      return !Object.is(getValue(toValue(path)), checkedValue)
    }

    const { result, run } = await runValidation('field', path, id, isOutdated)
    validationRuns.finishRun(run)

    if (!run.isStale && run.needsRerun && !isOutdated()) {
      // eslint-disable-next-line unicorn/no-useless-recursion -- a loop would have to await inside it
      return validateField(path, id)
    }

    const fieldIssues = (result.issues ?? []).filter((issue) => isSamePath(issue.path, fieldSegments))

    if (!run.isStale && !run.needsRerun) {
      errorStore.replaceErrorsAt(fieldSegments, fieldIssues)
    }

    return fieldIssues.length > 0
      ? { issues: fieldIssues }
      : { value: getValue(toValue(path)) }
  }

  /**
   * Validates the whole form and replaces all errors with the outcome.
   * If a value changed meanwhile, the check runs again.
   * @returns The schema result. If a newer validation replaced this one, errors are left untouched.
   */
  async function validate(): Promise<ValidationResult<SchemaOutput<TSchema>>> {
    const { result, run } = await runValidation('form')
    validationRuns.finishRun(run)

    if (run.isStale) {
      return result
    }

    if (run.needsRerun) {
      // eslint-disable-next-line unicorn/no-useless-recursion -- a loop would have to await inside it
      return validate()
    }

    errorStore.replaceErrors(result.issues ?? [])

    return result
  }

  /**
   * Validates the whole form and, if valid, calls `config.onSubmit` with the parsed data.
   *
   * - Ignored while a submit is already running.
   * - If a value or the schema changes mid-flight (the user kept typing), validation is simply run again.
   * - On failure, errors are shown and `onSubmit` is not called.
   * @param event Browser submit event; its default page reload is prevented.
   * @throws Whatever `config.onSubmit` throws (after `isSubmitting` has been reset).
   */
  async function submit(event?: SubmitEvent): Promise<void> {
    event?.preventDefault()

    // double-click guard
    if (isSubmitting.value) {
      return
    }

    isSubmitting.value = true
    submitCount.value++

    const thisSubmitAttemptId = ++latestSubmitAttemptId

    /* eslint-disable no-unmodified-loop-condition, no-await-in-loop, require-atomic-updates */
    try {
      // loops only to retry after an outdated validation; every other path returns
      while (thisSubmitAttemptId === latestSubmitAttemptId) {
        const { result, run } = await runValidation('submit')
        validationRuns.finishRun(run)

        // another attempt (or a reset) took over while we were validating
        if (thisSubmitAttemptId !== latestSubmitAttemptId) {
          return
        }

        if (run.isStale || run.needsRerun) {
          continue
        }

        if (result.issues) {
          errorStore.replaceErrors(result.issues)
          return
        }

        errorStore.clearErrors()
        await config.onSubmit?.(result.value)
        return
      }
    } finally {
      // only the latest attempt may reset the flag, so an old attempt can't switch off a newer one
      if (thisSubmitAttemptId === latestSubmitAttemptId) {
        isSubmitting.value = false
      }
    }
    /* eslint-enable no-unmodified-loop-condition, no-await-in-loop, require-atomic-updates */
  }

  /** Drops everything still running or waiting: validations, delayed tasks and the submit. */
  function cancelPendingWork(): void {
    validationRuns.markAllRunsStale()
    cancelAllFieldTasks()
    latestSubmitAttemptId++
    isSubmitting.value = false
  }

  // Reset

  function reset(nextValues?: DeepPartial<SchemaInput<TSchema>>, nextErrors?: ValidationIssue[]): void
  function reset(event: Event): void
  function reset(nextValues?: DeepPartial<SchemaInput<TSchema>> | Event, nextErrors?: ValidationIssue[]): void {
    // used directly as an event handler (`@reset="form.reset"`), the first argument is the event
    const freshValues = isEvent(nextValues) ? undefined : nextValues

    cancelPendingWork()

    if (freshValues !== undefined) {
      initialValues.value = cloneValue(freshValues)
    }

    if (nextErrors !== undefined) {
      initialErrors.value = cloneValue(nextErrors)
    }

    replaceRecordContents(values as Record<string, unknown>, cloneValue(initialValues.value))
    errorStore.replaceErrors(cloneValue(initialErrors.value))

    touchedFields.clear()
    submitCount.value = 0

    // array fields renew their item ids the next time they are read
    resetCount.value++
  }

  // Fields

  /** What fields need from the form. Fields never touch the form's state directly. */
  const host: FieldHost = {
    cancelFieldRuns: validationRuns.markFieldRunsStale,
    cancelFieldTask,
    getFieldErrors: errorStore.getFieldErrors,
    getInitialValue: (path) => getValueAtPath(initialValues.value, path),
    getResetCount: () => resetCount.value,
    getValue,
    isFieldTouched,
    isFieldValidating,
    remapArrayErrors: errorStore.remapArrayErrors,
    scheduleFieldTask,
    setValue,
    touchField,
    untouchField,
    validateField,
  }

  /** The root scope: `form.field(path)` and `form.arrayField(path)` live here. */
  const rootScope = createFieldScope(host, () => '')

  if (getCurrentScope()) {
    onScopeDispose(() => {
      cancelPendingWork()
      rootScope.dispose()
    })
  }

  // Assemble

  /*
   * `reactive()` unwraps refs and computed values, so consumers read `form.isDirty`, not `form.isDirty.value`.
   * The internals use plain string paths; the typed signatures are declared on `FormInstance`.
   */
  return reactive({
    arrayField: rootScope.arrayField,
    clearErrors: errorStore.clearErrors,
    errors,
    field: rootScope.field,
    getFieldErrors: errorStore.getFieldErrors,
    getValue,
    initialErrors,
    initialValues,
    isDirty,
    isFieldValidating,
    isSubmitted,
    isSubmitting,
    isTouched,
    isValid,
    isValidating,
    replaceErrors: errorStore.replaceErrors,
    reset,
    resetCount,
    setError: errorStore.setError,
    setValue,
    submit,
    submitCount,
    validate,
    validateField,
    values,
  }) as unknown as ThisForm
}

/**
 * Tells an event apart from starting values.
 * @param value The first argument given to `reset`.
 * @returns `true` if it is a DOM event.
 */
function isEvent(value: unknown): value is Event {
  return typeof Event !== 'undefined' && value instanceof Event
}

/**
 * Empties a reactive record and refills it, keeping the same object identity.
 * @param target The record to replace the contents of.
 * @param source The new contents.
 */
function replaceRecordContents(target: Record<string, unknown>, source: object): void {
  for (const key of Object.keys(target)) {
    // eslint-disable-next-line typescript/no-dynamic-delete
    delete target[key]
  }

  Object.assign(target, source)
}
