import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { ErrorMessage, FieldError } from '../../src'
import { mountForm } from '../helpers/mount-form'

/**
 * Renders an input for one field, with its error message.
 * @param errorMessage The markup of the error message.
 * @param path The path of the field.
 * @returns The template.
 */
function fieldTemplate(errorMessage = '<ErrorMessage :errors="field" />', path = 'name'): string {
  return `
    <Field :field="form.field('${path}')" v-slot="{ field }">
      <input :id="field.path" v-model="field.model" v-bind="field.events" />
      ${errorMessage}
    </Field>
  `
}

const levelsTemplate = `
  <ErrorMessage id="first" :errors="form" />
  <ErrorMessage id="form-level" :errors="form" level="form" />
`

describe('message', () => {
  it('renders nothing when the field has no error', () => {
    const { wrapper } = mountForm(fieldTemplate())

    expect(wrapper.find('span').exists()).toBe(false)
  })

  it('renders nothing for an empty list of issues', () => {
    const { wrapper } = mountForm('<ErrorMessage :errors="[]" />')

    expect(wrapper.find('span').exists()).toBe(false)
  })

  it('renders the error message after blur on an invalid field', async () => {
    const { wrapper } = mountForm(fieldTemplate())

    await wrapper.get('#name').setValue('H')
    await wrapper.get('#name').trigger('blur')

    expect(wrapper.get('span').text()).toBe('Must be at least 2 characters')
  })

  it('accepts and resolves bare errors array', async () => {
    const { wrapper } = mountForm(fieldTemplate('<ErrorMessage :errors="field.errors" />'))

    await wrapper.get('#name').setValue('H')
    await wrapper.get('#name').trigger('blur')

    expect(wrapper.get('span').text()).toBe('Must be at least 2 characters')
  })

  it('clears the message after the field becomes valid', async () => {
    const { wrapper } = mountForm(fieldTemplate())

    await wrapper.get('#name').trigger('blur')

    expect(wrapper.find('span').exists()).toBe(true)

    await wrapper.get('#name').setValue('Jane')

    expect(wrapper.find('span').exists()).toBe(false)
  })

  it('shows errors independently across multiple fields', async () => {
    const { wrapper } = mountForm(fieldTemplate() + fieldTemplate(undefined, 'email'))

    await wrapper.get('#name').setValue('H')
    await wrapper.get('#name').trigger('blur')
    await wrapper.get('#email').setValue('H')
    await wrapper.get('#email').trigger('blur')

    expect(wrapper.findAll('span').map((error) => error.text())).toStrictEqual([
      'Must be at least 2 characters',
      'Must be at least 5 characters',
    ])
  })

  it('shows only the first message when a field has several issues', async () => {
    const { form, wrapper } = mountForm(fieldTemplate())

    form.replaceErrors([
      { message: 'First', path: [ 'name' ] },
      { message: 'Second', path: [ 'name' ] },
    ])
    await nextTick()

    expect(wrapper.get('span').text()).toBe('First')
  })

  it('shows the first error of the form, or the first one without a path', async () => {
    const { form, wrapper } = mountForm(levelsTemplate)

    form.replaceErrors([ { message: 'Name', path: [ 'name' ] } ])
    await nextTick()

    expect(wrapper.get('#first').text()).toBe('Name')
    expect(wrapper.find('#form-level').exists()).toBe(false)

    form.replaceErrors([ { message: 'Name', path: [ 'name' ] }, { message: 'Empty path', path: [] }, { message: 'No path' } ])
    await nextTick()

    expect(wrapper.get('#form-level').text()).toBe('Empty path')

    form.replaceErrors([ { message: 'No path' } ])
    await nextTick()

    expect(wrapper.get('#first').text()).toBe('No path')
    expect(wrapper.get('#form-level').text()).toBe('No path')
  })
})

describe('rendering', () => {
  it('renders as span by default', async () => {
    const { wrapper } = mountForm(fieldTemplate())

    await wrapper.get('#name').trigger('blur')

    expect(wrapper.find('span').exists()).toBe(true)
    expect(wrapper.find('p').exists()).toBe(false)
  })

  it('renders as the specified element', async () => {
    const { wrapper } = mountForm(fieldTemplate('<ErrorMessage :errors="field" as="p" />'))

    await wrapper.get('#name').trigger('blur')

    expect(wrapper.find('p').exists()).toBe(true)
    expect(wrapper.find('span').exists()).toBe(false)
  })

  it('forwards attributes to the rendered element', async () => {
    const { wrapper } = mountForm(fieldTemplate('<ErrorMessage class="error" role="alert" :errors="field" />'))

    await wrapper.get('#name').trigger('blur')

    expect(wrapper.get('span').classes()).toContain('error')
    expect(wrapper.get('span').attributes('role')).toBe('alert')
  })

  it('exposes message via the default slot for custom rendering', async () => {
    const { wrapper } = mountForm(fieldTemplate(`
      <ErrorMessage :errors="field" v-slot="{ message }" as="div">
        <p id="custom">{{ message }}</p>
      </ErrorMessage>
    `))

    await wrapper.get('#name').setValue('H')
    await wrapper.get('#name').trigger('blur')

    expect(wrapper.get('#custom').text()).toBe('Must be at least 2 characters')
  })
})

it('is still exported under its old name', () => {
  expect(FieldError).toBe(ErrorMessage)
})
