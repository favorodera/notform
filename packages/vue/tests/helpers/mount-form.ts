import { mount } from '@vue/test-utils'
import { ArrayField, ErrorMessage, Field, Form, type FormConfig, type FormSchema } from '../../src'
import { createForm } from '../../src/factories/create-form'
import { contactSchema } from './schemas'

/**
 * Mounts a template that has the NotForm components and a `form`.
 * @param template The template to render.
 * @param config The config of the form. Its schema is `contactSchema` unless it brings its own.
 * @returns The form and the mounted wrapper.
 */
export function mountForm<TSchema extends FormSchema = typeof contactSchema>(template: string, config: Partial<FormConfig<TSchema>> = {}) {
  const form = createForm({ schema: contactSchema, ...config } as FormConfig<TSchema>)

  const wrapper = mount({
    components: { ArrayField, ErrorMessage, Field, Form },
    setup: () => ({ form }),
    template,
  })

  return { form, wrapper }
}
