// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { api } from '~/examples/api'
import SignUp from '~/examples/sign-up.vue'

describe('sign-up form', () => {
  it('shows what is wrong, and sends nothing', async () => {
    const post = vi.spyOn(api, 'post')
    const page = mount(SignUp)

    await page.get('form').trigger('submit')
    await flushPromises()

    expect(page.text()).toContain('Enter a valid email.')
    expect(post).not.toHaveBeenCalled()
  })

  it('sends the data once it is valid', async () => {
    const post = vi.spyOn(api, 'post').mockResolvedValue(new Response())
    const page = mount(SignUp)

    await page.get('[type=email]').setValue('ada@example.com')
    await page.get('[type=password]').setValue('difference-engine')
    await page.get('form').trigger('submit')
    await flushPromises()

    expect(post).toHaveBeenCalledWith('/accounts', { email: 'ada@example.com', password: 'difference-engine' })
  })
})
