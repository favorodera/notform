import { flushPromises } from '@vue/test-utils'
import { afterEach, expect, it, vi } from 'vitest'
import { createForm } from '../../src/factories/create-form'
import { array, contactSchema, object, string } from '../helpers/schemas'

/**
 * Builds a schema that rejects every name equal to `'taken'`, but only once its call is released.
 * @returns The schema, the spy on its calls and a function that releases the oldest waiting call.
 */
function createGatedSchema() {
  const row = object({ name: string() })
  const gatedSchema = object({ email: string(), rows: array(row), username: string() })
  const gates: PromiseWithResolvers<void>[] = []

  const validate = vi.spyOn(gatedSchema['~standard'], 'validate').mockImplementation(async (value) => {
    const gate = Promise.withResolvers<void>()
    gates.push(gate)
    await gate.promise

    const { rows, username } = value as { rows: { name: string }[], username: string }
    const names = [
      { name: username, path: [ 'username' ] },
      ...rows.map(({ name }, index) => ({ name, path: [ 'rows', index, 'name' ] })),
    ]

    return { issues: names.filter(({ name }) => name === 'taken').map(({ path }) => ({ message: 'Taken', path })) }
  })

  async function release(): Promise<void> {
    gates.shift()?.resolve()
    await flushPromises()
  }

  return { gatedSchema, release, validate }
}

afterEach(() => {
  vi.useRealTimers()
})

it('copies a value that is set, so the original object never changes with the form', () => {
  const address = object({ city: string() })
  const form = createForm({
    initialValues: { billing: { city: 'Accra' }, shipping: { city: 'Lagos' } },
    schema: object({ billing: address, shipping: address }),
  })
  const empty = { city: '' }

  form.setValue('billing', form.values.shipping)
  form.values.billing.city = 'Abuja'
  form.field('shipping').model = empty
  form.values.shipping.city = 'Kano'

  expect(form.values).toStrictEqual({ billing: { city: 'Abuja' }, shipping: { city: 'Kano' } })
  expect(empty).toStrictEqual({ city: '' })
})

it('replaces only errors at the validated field path', async () => {
  const form = createForm({
    initialErrors: [
      { message: 'Old name error', path: [ 'name' ] },
      { message: 'Email error', path: [ 'email' ] },
    ],
    initialValues: { email: 'jane@example.com', name: 'Jane' },
    schema: contactSchema,
  })

  const validResult = await form.validateField('name')

  expect(validResult).toStrictEqual({ value: 'Jane' })
  expect(form.errors).toStrictEqual([ { message: 'Email error', path: [ 'email' ] } ])

  form.setValue('name', 'J')
  const invalidResult = await form.validateField('name')

  expect(invalidResult.issues).toStrictEqual([ { message: 'Must be at least 2 characters', path: [ 'name' ] } ])
  expect(form.errors).toStrictEqual([
    { message: 'Email error', path: [ 'email' ] },
    { message: 'Must be at least 2 characters', path: [ 'name' ] },
  ])
})

it('does not apply an older same-field validation after a newer run starts', async () => {
  const firstGate = Promise.withResolvers<void>()
  const secondGate = Promise.withResolvers<void>()
  const gates = [ firstGate, secondGate ]
  let callCount = 0
  const raceSchema = object({ name: string(2) })

  vi.spyOn(raceSchema['~standard'], 'validate').mockImplementation(async (value) => {
    const call = callCount++
    const gate = gates[call]

    if (!gate) {
      throw new Error('Unexpected schema validation call')
    }

    await gate.promise

    return call === 0
      ? { issues: [ { message: 'Stale error', path: [ 'name' ] } ] }
      : { value: value as { name: string } }
  })

  const form = createForm({ initialValues: { name: 'Jane' }, schema: raceSchema })
  const field = form.field('name')
  const first = field.validate()
  await flushPromises()
  const second = field.validate()
  await flushPromises()

  expect(field.isValidating).toBe(true)

  firstGate.resolve()
  await first

  expect(form.isValidating).toBe(true)
  expect(field.isValidating).toBe(true)
  expect(form.errors).toHaveLength(0)

  secondGate.resolve()
  await second

  expect(form.isValidating).toBe(false)
  expect(field.isValidating).toBe(false)
  expect(field.isValid).toBe(true)
  expect(form.errors).toHaveLength(0)
})

it('checks a field again when another field changed during its check, and shows its error', async () => {
  const { gatedSchema, release, validate } = createGatedSchema()
  const form = createForm({ initialValues: { email: '', rows: [], username: 'taken' }, schema: gatedSchema })
  const username = form.field('username')

  username.events.onBlur()
  form.setValue('email', 'j')
  form.setValue('email', 'ja')

  expect(username.isValidating).toBe(true)

  await release()

  expect(validate).toHaveBeenCalledTimes(2)
  expect(username.isValidating).toBe(true)
  expect(username.errors).toHaveLength(0)

  await release()

  expect(validate).toHaveBeenCalledTimes(2)
  expect(username.isValidating).toBe(false)
  expect(username.errors).toStrictEqual([ { message: 'Taken', path: [ 'username' ] } ])
})

it('stops validating at once, and drops the result, when the checked field changed', async () => {
  const { gatedSchema, release, validate } = createGatedSchema()
  const form = createForm({ initialValues: { email: '', rows: [], username: 'taken' }, schema: gatedSchema })
  const username = form.field('username')

  username.events.onBlur()

  expect(username.isValidating).toBe(true)
  expect(form.isValidating).toBe(true)

  username.model = 'take'

  expect(username.isValidating).toBe(false)
  expect(form.isValidating).toBe(false)

  await release()

  expect(validate).toHaveBeenCalledTimes(1)
  expect(form.isValidating).toBe(false)
  expect(form.errors).toHaveLength(0)
})

it('validates again when the checked field goes back to the checked value', async () => {
  const { gatedSchema, release, validate } = createGatedSchema()
  const form = createForm({ initialValues: { email: '', rows: [], username: 'taken' }, schema: gatedSchema })
  const username = form.field('username')

  username.events.onBlur()
  username.model = 'take'
  username.model = 'taken'

  expect(username.isValidating).toBe(true)
  expect(form.isValidating).toBe(true)

  await release()
  await release()

  expect(validate).toHaveBeenCalledTimes(2)
  expect(form.isValidating).toBe(false)
  expect(username.errors).toStrictEqual([ { message: 'Taken', path: [ 'username' ] } ])
})

it('is not validating while a check waits for its debounce', async () => {
  vi.useFakeTimers()

  const { gatedSchema, release, validate } = createGatedSchema()
  const form = createForm({ initialValues: { email: '', rows: [], username: 'taken' }, schema: gatedSchema })
  const username = form.field('username', { debounce: 100, validateOn: { input: true } })

  username.events.onInput()

  expect(username.isValidating).toBe(false)
  expect(form.isValidating).toBe(false)

  await vi.advanceTimersByTimeAsync(100)

  expect(validate).toHaveBeenCalledTimes(1)
  expect(username.isValidating).toBe(true)

  await release()

  expect(username.isValidating).toBe(false)
})

it('does not check again when values changed during a check that a reset cancelled', async () => {
  const { gatedSchema, release, validate } = createGatedSchema()
  const form = createForm({ initialValues: { email: '', rows: [], username: 'taken' }, schema: gatedSchema })

  form.field('username').events.onBlur()
  form.setValue('email', 'j')
  form.reset()
  await release()

  expect(validate).toHaveBeenCalledTimes(1)
  expect(form.errors).toHaveLength(0)
})

it('does not check again when the reset comes right after a check finished', async () => {
  const { gatedSchema, release, validate } = createGatedSchema()
  const form = createForm({ initialValues: { email: '', rows: [], username: 'taken' }, schema: gatedSchema })

  validate.mockReturnValue({ issues: [ { message: 'Taken', path: [ 'username' ] } ] })
  const validation = form.validate()
  const fieldValidation = form.validateField('username')
  form.setValue('email', 'j')
  queueMicrotask(() => {
    form.reset()
  })
  await Promise.all([ validation, fieldValidation, release() ])

  expect(validate).toHaveBeenCalledTimes(2)
  expect(form.errors).toHaveLength(0)
})

it('keeps the error of a list when one of its rows is edited during its check', async () => {
  const { gatedSchema, release, validate } = createGatedSchema()
  const form = createForm({ initialValues: { email: '', rows: [ { name: '' } ], username: '' }, schema: gatedSchema })

  form.arrayField('rows').events.onBlur()
  form.setValue('rows.0.name', 'Ada')
  validate.mockResolvedValue({ issues: [ { message: 'Add another row', path: [ 'rows' ] } ] })
  await release()

  expect(form.errors).toStrictEqual([ { message: 'Add another row', path: [ 'rows' ] } ])
})

it('follows a list row that moved during its check', async () => {
  const { gatedSchema, release } = createGatedSchema()
  const form = createForm({ initialValues: { email: '', rows: [ { name: 'taken' }, { name: 'free' } ], username: '' }, schema: gatedSchema })
  const rows = form.arrayField('rows', { validateOn: { change: false } })
  const name = rows.items[0]?.field('name')

  name?.events.onBlur()
  rows.move(0, 1)

  expect(name?.path).toBe('rows.1.name')
  expect(name?.isValidating).toBe(true)
  expect(rows.items[0]?.field('name').isValidating).toBe(false)

  await release()
  await release()

  expect(form.errors).toStrictEqual([ { message: 'Taken', path: [ 'rows', 1, 'name' ] } ])
})

it('does not check the row that took the place of one removed during its check', async () => {
  const { gatedSchema, release, validate } = createGatedSchema()
  const form = createForm({ initialValues: { email: '', rows: [ { name: 'taken' }, { name: 'taken' } ], username: '' }, schema: gatedSchema })
  const rows = form.arrayField('rows', { validateOn: { change: false } })

  rows.items[0]?.field('name').events.onBlur()
  rows.remove(0)

  expect(rows.items[0]?.field('name').isValidating).toBe(false)

  await release()

  expect(validate).toHaveBeenCalledTimes(1)
  expect(form.errors).toHaveLength(0)
})

it('runs validate() again when values change during it, and returns the result for the latest ones', async () => {
  const { gatedSchema, release } = createGatedSchema()
  const form = createForm({ initialValues: { email: '', rows: [], username: 'free' }, schema: gatedSchema })

  const validation = form.validate()
  form.setValue('username', 'taken')

  expect(form.isValidating).toBe(true)
  expect(form.field('username').isValidating).toBe(true)

  await release()
  await release()

  await expect(validation).resolves.toStrictEqual({ issues: [ { message: 'Taken', path: [ 'username' ] } ] })
  expect(form.errors).toStrictEqual([ { message: 'Taken', path: [ 'username' ] } ])
})

it('retries submission when values change during validation', async () => {
  const firstGate = Promise.withResolvers<void>()
  const raceSchema = object({ name: string(2) })
  let callCount = 0

  vi.spyOn(raceSchema['~standard'], 'validate').mockImplementation(async (value) => {
    if (callCount++ === 0) {
      await firstGate.promise
      return { issues: [ { message: 'Stale error', path: [ 'name' ] } ] }
    }

    return { value: value as { name: string } }
  })

  const onSubmit = vi.fn()
  const form = createForm({ initialValues: { name: 'J' }, onSubmit, schema: raceSchema })
  const submission = form.submit()
  await flushPromises()

  expect(form.isValidating).toBe(true)

  form.setValue('name', 'Jane')

  expect(form.isValidating).toBe(true)

  firstGate.resolve()
  await submission

  expect(callCount).toBe(2)
  expect(onSubmit).toHaveBeenCalledExactlyOnceWith({ name: 'Jane' })
  expect(form.errors).toHaveLength(0)
})

it('blocks invalid submission and passes validated values to the handler', async () => {
  const onSubmit = vi.fn()
  const form = createForm({ initialValues: { email: 'jane@example.com', name: 'J' }, onSubmit, schema: contactSchema })

  await form.submit()

  expect(onSubmit).not.toHaveBeenCalled()
  expect(form.errors).toHaveLength(1)
  expect(form.isValid).toBe(false)
  expect(form.isSubmitted).toBe(true)
  expect(form.isSubmitting).toBe(false)

  form.setValue('name', 'Jane')
  await form.submit()

  expect(onSubmit).toHaveBeenCalledExactlyOnceWith({ email: 'jane@example.com', name: 'Jane' })
  expect(form.errors).toHaveLength(0)
  expect(form.isValid).toBe(true)
  expect(form.isSubmitting).toBe(false)
})

it('resets to the latest baseline and clears transient state', async () => {
  const initialError = { message: 'Server error', path: [ 'name' ] }
  const nextError = { message: 'Updated server error', path: [ 'name' ] }
  const form = createForm({
    initialErrors: [ initialError ],
    initialValues: { email: 'jane@example.com', name: 'Jane' },
    schema: contactSchema,
  })

  form.field('name').events.onBlur()
  await flushPromises()
  await form.submit()
  form.setValue('name', 'Changed')
  form.reset({ email: 'new@example.com', name: 'New name' }, [ nextError ])

  expect(form.values).toStrictEqual({ email: 'new@example.com', name: 'New name' })
  expect(form.errors).toStrictEqual([ nextError ])
  expect(form.isTouched).toBe(false)
  expect(form.isSubmitted).toBe(false)

  form.setValue('name', 'Changed again')
  form.reset()

  expect(form.values).toStrictEqual({ email: 'new@example.com', name: 'New name' })
  expect(form.errors).toStrictEqual([ nextError ])
  expect(form.isDirty).toBe(false)
})

it('does not apply validation results made stale by reset', async () => {
  const gate = Promise.withResolvers<void>()
  const resetSchema = object({ name: string(2) })

  vi.spyOn(resetSchema['~standard'], 'validate').mockImplementation(async () => {
    await gate.promise
    return { issues: [ { message: 'Stale error', path: [ 'name' ] } ] }
  })

  const form = createForm({ initialValues: { name: 'Jane' }, schema: resetSchema })
  const validation = form.validate()
  await flushPromises()

  form.reset()

  expect(form.isValidating).toBe(false)

  gate.resolve()
  await validation

  expect(form.errors).toHaveLength(0)
})
