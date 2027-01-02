import { flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { mountForm } from '../helpers/mount-form'

const initialValues = { email: 'jane@example.com', name: 'Jane' }

const template = `
  <Form :form>
    <Field :field="form.field('name')" v-slot="{ field }">
      <input :id="field.path" v-model="field.model" v-bind="field.events" />
      <ErrorMessage :errors="field" />
    </Field>

    <Field :field="form.field('email')" v-slot="{ field }">
      <input :id="field.path" v-model="field.model" v-bind="field.events" />
      <ErrorMessage :errors="field" />
    </Field>

    <button id="reset" type="reset">Reset</button>
  </Form>
`

describe('rendering', () => {
  it('renders a native <form> element', () => {
    const { wrapper } = mountForm('<Form :form />')

    expect(wrapper.find('form').exists()).toBe(true)
  })

  it('forwards non-prop attributes to the rendered <form>', () => {
    const { wrapper } = mountForm('<Form :form action="/submit" method="post" />')
    const formElement = wrapper.get('form')

    expect(formElement.attributes('action')).toBe('/submit')
    expect(formElement.attributes('method')).toBe('post')
  })

  it('turns the browser validation off, unless novalidate is false', () => {
    const { wrapper } = mountForm('<Form :form />')
    const { wrapper: nativeWrapper } = mountForm('<Form :form :novalidate="false" />')

    expect(wrapper.get('form').attributes('novalidate')).toBe('')
    expect(nativeWrapper.get('form').attributes('novalidate')).toBeUndefined()
  })
})

describe('reset', () => {
  it('always prevents the native reset, even with no @reset listener bound', () => {
    const { wrapper } = mountForm(template)
    const resetEvent = new Event('reset', { cancelable: true })

    wrapper.get('form').element.dispatchEvent(resetEvent)

    expect(resetEvent.defaultPrevented).toBe(true)
  })

  it('native reset does not overwrite values already restored by form.reset()', async () => {
    const { form, wrapper } = mountForm(template, { initialValues })
    const nameInput = wrapper.get<HTMLInputElement>('#name')
    const emailInput = wrapper.get<HTMLInputElement>('#email')

    await nameInput.setValue('ChangedName')
    await emailInput.setValue('ChangedEmail')

    expect(form.values).toStrictEqual({ email: 'ChangedEmail', name: 'ChangedName' })
    expect(nameInput.element.value).toBe('ChangedName')
    expect(emailInput.element.value).toBe('ChangedEmail')

    await wrapper.get('#reset').trigger('click')

    expect(form.values).toStrictEqual(initialValues)
    expect(nameInput.element.value).toBe('Jane')
    expect(emailInput.element.value).toBe('jane@example.com')
  })

  it('clears errors, touched and submitted state when the reset button is used', async () => {
    const { form, wrapper } = mountForm(template)

    await wrapper.get('form').trigger('submit')
    await flushPromises()
    await wrapper.get('#reset').trigger('click')
    await flushPromises()

    expect(wrapper.findAll('span')).toHaveLength(0)
    expect(form.isSubmitted).toBe(false)
    expect(form.isTouched).toBe(false)
    expect(form.errors).toHaveLength(0)
  })
})

describe('submit', () => {
  it('wires a native submit event through to the bound handler and prevents default navigation', async () => {
    const onSubmit = vi.fn()
    const { wrapper } = mountForm(template, { initialValues, onSubmit })
    const submitEvent = new Event('submit', { cancelable: true })

    wrapper.get('form').element.dispatchEvent(submitEvent)

    expect(submitEvent.defaultPrevented).toBe(true)

    await flushPromises()

    expect(onSubmit).toHaveBeenCalledWith(initialValues)
  })

  it('ignores a second native submit while the first is still in flight', async () => {
    const { promise, resolve } = Promise.withResolvers<void>()
    const onSubmit = vi.fn(() => promise)
    const { form, wrapper } = mountForm(template, { initialValues, onSubmit })

    await wrapper.get('form').trigger('submit')
    await flushPromises()

    expect(form.isSubmitting).toBe(true)
    expect(onSubmit).toHaveBeenCalledTimes(1)

    await wrapper.get('form').trigger('submit')
    await flushPromises()

    expect(onSubmit).toHaveBeenCalledTimes(1)

    resolve()
    await flushPromises()

    expect(form.isSubmitting).toBe(false)
  })

  it('shows an error under every field after an invalid submit, even untouched ones', async () => {
    const { form, wrapper } = mountForm(template)

    await wrapper.get('form').trigger('submit')
    await flushPromises()

    expect(form.isSubmitted).toBe(true)
    expect(wrapper.findAll('span')).toHaveLength(2)
  })

  it('submits a valid form without showing errors', async () => {
    const onSubmit = vi.fn()
    const { wrapper } = mountForm(template, { initialValues, onSubmit })

    await wrapper.get('form').trigger('submit')
    await flushPromises()

    expect(onSubmit).toHaveBeenCalledExactlyOnceWith(initialValues)
    expect(wrapper.findAll('span')).toHaveLength(0)
  })
})
