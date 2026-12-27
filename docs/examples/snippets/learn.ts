import { type FormInstance, useForm } from 'notform'
import { ref } from 'vue'
import { z } from 'zod'

export function listMethods() {
  const form = useForm({
    initialValues: { guests: [ { name: 'Ada' }, { name: 'Grace' } ] },
    schema: z.object({ guests: z.array(z.object({ name: z.string() })) }),
  })

  // #region list-methods
  const guests = form.arrayField('guests')

  guests.append({ name: 'Joan' })
  guests.prepend({ name: 'Mary' })
  guests.insert(1, { name: 'Edith' })
  guests.move(0, 2)
  guests.swap(0, 1)
  guests.update(0, { name: 'Radia' })
  guests.remove(3)
  // #endregion list-methods
}

export function outsidePublicType() {
  const schema = z.object({ email: z.string() })
  const form = useForm({ initialValues: { email: '' }, schema })

  // #region cast
  const fullForm = form as FormInstance<typeof schema>

  fullForm.clearErrors()
  // #endregion cast
}

export function schemaThatChanges() {
  // #region changing-schema
  const isCompany = ref(false)

  const person = z.object({ name: z.string().min(1), taxId: z.string() })
  const company = person.extend({ taxId: z.string().min(9, 'Enter the tax number.') })

  const form = useForm({
    initialValues: { name: '', taxId: '' },
    schema: () => (isCompany.value ? company : person),
  })
  // #endregion changing-schema

  return { form, isCompany }
}

export function startWithErrors() {
  // #region initial-errors
  const form = useForm({
    initialErrors: [ { message: 'This card has expired.', path: [ 'card' ] } ],
    initialValues: { card: '4242' },
    schema: z.object({ card: z.string() }),
  })
  // #endregion initial-errors

  return form
}

export async function valuesFromCode() {
  const form = useForm({
    initialValues: { address: { city: '' } },
    schema: z.object({ address: z.object({ city: z.string().min(1) }) }),
  })

  // #region set-value
  form.values.address.city = 'Lagos'

  // The same, for a path you have as text.
  form.setValue('address.city', 'Lagos')

  // Writing does not check. Ask for it when you want it.
  await form.field('address.city').validate()
  // #endregion set-value

  // #region validate
  const result = await form.validate()

  if (result.issues) {
    // The same issues are in form.errors now, and next to their fields.
  } else {
    // result.value is the output of the schema.
  }
  // #endregion validate

  // #region config
  form.field('address.city', {
    debounce: 300,
    validateOn: { blur: true, change: true, input: true },
    validationMode: 'lazy',
  })
  // #endregion config

  // #region set-error
  form.setError({ message: 'We do not deliver there.', path: [ 'address', 'city' ] })

  // Without a path it is an error of the form.
  form.setError({ message: 'The shop is closed.' })
  // #endregion set-error

  // #region reset
  // Back to where the form began.
  form.reset()

  // From now on, the form begins here.
  form.reset({ address: { city: 'Accra' } })

  // The current values become the new beginning.
  form.reset(form.values)
  // #endregion reset
}
