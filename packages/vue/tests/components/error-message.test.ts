import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { ErrorMessage, FieldError } from '../../src'
import { mountForm } from '../helpers/mount-form'
import { object, string } from '../helpers/schemas'

const schema = object({
  email: string(5),
  name: string(2),
})

const defaultTemplate = `
  <Form :form>
    <Field :field="form.field('name')" v-slot="{ field }">
      <input :id="field.path" v-model="field.model" v-bind="field.events" />
      <ErrorMessage :errors="field" />
    </Field>
  </Form>
`

const errorsArrayTemplate = `
  <Form :form>
    <Field :field="form.field('name')" v-slot="{ field }">
      <input :id="field.path" v-model="field.model" v-bind="field.events" />
      <ErrorMessage :errors="field.errors" />
    </Field>
  </Form>
`

const multiTemplate = `
  <Form :form>
    <Field :field="form.field('name')" v-slot="{ field }">
      <input :id="field.path" v-model="field.model" v-bind="field.events" />
      <ErrorMessage :errors="field" />
    </Field>

    <Field :field="form.field('email')" v-slot="{ field }">
      <input :id="field.path" v-model="field.model" v-bind="field.events" />
      <ErrorMessage :errors="field" />
    </Field>
  </Form>
`

const pTagTemplate = `
  <Form :form>
    <Field :field="form.field('name')" v-slot="{ field }">
      <input :id="field.path" v-model="field.model" v-bind="field.events" />
      <ErrorMessage :errors="field" as="p" />
    </Field>
  </Form>
`

const customRenderTemplate = `
  <Form :form>
    <Field :field="form.field('name')" v-slot="{ field }">
      <input :id="field.path" v-model="field.model" v-bind="field.events" />
      <ErrorMessage :errors="field" v-slot="{ message }" as="div">
        <p id="custom">{{ message }}</p>
      </ErrorMessage>
    </Field>
  </Form>
`

const attrsTemplate = `
  <Form :form>
    <Field :field="form.field('name')" v-slot="{ field }">
      <ErrorMessage id="name-error" class="error" role="alert" :errors="field" />
    </Field>
  </Form>
`

const levelsTemplate = `
  <ErrorMessage id="first" :errors="form" />
  <ErrorMessage id="form-level" :errors="form" level="form" />
`

const emptyListTemplate = '<ErrorMessage :errors="[]" />'

function useMountedForm(...args: Partial<Parameters<typeof mountForm>>) {
  const [ userConfig = {}, template = defaultTemplate ] = args

  const config = {
    schema,
    ...userConfig,
  }

  const form = mountForm(config, template)
  return form
}

describe('rendering', () => {
  it('renders nothing when the field has no error', () => {
    const { wrapper } = useMountedForm()

    expect(wrapper.find('span').exists()).toBe(false)
  })

  it('renders the error message after blur on an invalid field', async () => {
    const { wrapper } = useMountedForm()

    await wrapper.find('#name').setValue('H')
    await wrapper.find('#name').trigger('blur')

    expect(wrapper.find('span').exists()).toBe(true)
    expect(wrapper.find('span').text()).toBe('Must be at least 2 characters')
  })

  it('accepts and resolves bare errors array', async () => {
    const { wrapper } = useMountedForm(undefined, errorsArrayTemplate)

    await wrapper.find('#name').setValue('H')
    await wrapper.find('#name').trigger('blur')

    expect(wrapper.find('span').exists()).toBe(true)
    expect(wrapper.find('span').text()).toBe('Must be at least 2 characters')
  })

  it('clears the message after the field becomes valid', async () => {
    const { wrapper } = useMountedForm()

    await wrapper.find('#name').trigger('blur')

    expect(wrapper.find('span').exists()).toBe(true)

    await wrapper.find('#name').setValue('Jane')

    expect(wrapper.find('span').exists()).toBe(false)
  })

  it('shows errors independently across multiple fields', async () => {
    const { wrapper } = useMountedForm(undefined, multiTemplate)

    await wrapper.find('#name').setValue('H')
    await wrapper.find('#name').trigger('blur')

    await wrapper.find('#email').setValue('H')
    await wrapper.find('#email').trigger('blur')

    expect(wrapper.findAll('span')).toHaveLength(2)
    expect(wrapper.findAll('span')[0].text()).toBe('Must be at least 2 characters')
    expect(wrapper.findAll('span')[1].text()).toBe('Must be at least 5 characters')
  })

  it('renders as span by default', async () => {
    const { wrapper } = useMountedForm()

    await wrapper.find('#name').trigger('blur')

    expect(wrapper.find('span').exists()).toBe(true)
    expect(wrapper.find('p').exists()).toBe(false)
  })

  it('renders as the specified element', async () => {
    const { wrapper } = useMountedForm(undefined, pTagTemplate)

    await wrapper.find('#name').trigger('blur')

    expect(wrapper.find('p').exists()).toBe(true)
    expect(wrapper.find('span').exists()).toBe(false)
  })

  it('exposes message via the default slot for custom rendering', async () => {
    const { wrapper } = useMountedForm(undefined, customRenderTemplate)

    await wrapper.find('#name').setValue('H')
    await wrapper.find('#name').trigger('blur')

    expect(wrapper.find('#custom').text()).toBe('Must be at least 2 characters')
  })
})

describe('states', () => {
  it('shows only the first message when a field has several issues', async () => {
    const { form, wrapper } = mountForm({ schema }, attrsTemplate)

    form.replaceErrors([
      { message: 'First', path: [ 'name' ] },
      { message: 'Second', path: [ 'name' ] },
    ])
    await nextTick()

    expect(wrapper.get('#name-error').text()).toBe('First')
  })

  it('forwards attributes to the rendered element', async () => {
    const { form, wrapper } = mountForm({ schema }, attrsTemplate)

    form.setError({ message: 'Bad', path: [ 'name' ] })
    await nextTick()

    const error = wrapper.get('#name-error')

    expect(error.classes()).toContain('error')
    expect(error.attributes('role')).toBe('alert')
  })

  it('shows the first error of the form, or the first one without a path', async () => {
    const { form, wrapper } = mountForm({ schema }, levelsTemplate)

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

  it('is still exported under its old name', () => {
    expect(FieldError).toBe(ErrorMessage)
  })

  it('renders nothing for an empty list of issues', () => {
    const { wrapper } = mountForm({ schema }, emptyListTemplate)

    expect(wrapper.find('span').exists()).toBe(false)
  })
})
