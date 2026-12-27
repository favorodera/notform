// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { api } from '~/examples/api'
import Delivery from '~/examples/delivery.vue'
import EditProfile from '~/examples/edit-profile.vue'
import Guests from '~/examples/guests.vue'
import InputOutput from '~/examples/input-output.vue'
import LateAnswers from '~/examples/late-answers.vue'
import RelatedFields from '~/examples/related-fields.vue'
import Review from '~/examples/review.vue'
import ServerErrors from '~/examples/server-errors.vue'
import Steps from '~/examples/steps.vue'
import Username from '~/examples/username.vue'

/** Verifies the behaviour that the docs describe for each example. */
describe('examples', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('sends the output of the schema', async () => {
    const post = vi.spyOn(api, 'post').mockResolvedValue(new Response())
    const page = mount(InputOutput)

    await page.get('form').trigger('submit')
    await flushPromises()

    expect(post).toHaveBeenCalledWith('/products', { price: 1250, tags: [ 'vue', 'forms' ] })
  })

  it('keeps an error with its row', async () => {
    const page = mount(Guests)

    await page.get('form').trigger('submit')
    await flushPromises()

    expect(page.findAll('li')[1]?.text()).toContain('Enter a name.')

    await page.findAll('li')[1]?.get('button').trigger('click')

    expect(page.findAll('li')[0]?.text()).toContain('Enter a name.')
    expect(page.findAll('li')[1]?.text()).not.toContain('Enter a name.')
  })

  it('checks the second password again when the first changes', async () => {
    const page = mount(RelatedFields)
    const [ password, confirm ] = page.findAll('input')

    await password?.setValue('short')
    await confirm?.setValue('other')
    await confirm?.trigger('blur')
    await flushPromises()

    expect(page.text()).toContain('The passwords do not match.')

    await password?.setValue('other')
    await flushPromises()

    expect(page.text()).not.toContain('The passwords do not match.')
  })

  it('shows an error from the server on its field', async () => {
    vi.spyOn(api, 'post').mockResolvedValue(Response.json({ errors: { username: 'Taken.' } }, { status: 422 }))
    const page = mount(ServerErrors)

    await page.get('form').trigger('submit')
    await flushPromises()

    expect(page.get('label + span').text()).toBe('Taken.')
  })

  it('asks the server only about names that pass the other rules, and once', async () => {
    const get = vi.spyOn(api, 'get').mockImplementation(async () => Response.json({ isTaken: true }))
    const page = mount(Username)
    const input = page.get('input')

    await input.setValue('ad')
    await input.trigger('blur')
    await flushPromises()

    expect(get).not.toHaveBeenCalled()

    await input.setValue('ada')
    await input.trigger('blur')
    await flushPromises()
    await input.trigger('blur')
    await flushPromises()

    expect(get).toHaveBeenCalledTimes(1)
    expect(page.text()).toContain('That username is taken.')
  })

  it('asks for an address only for a delivery', async () => {
    const post = vi.spyOn(api, 'post').mockResolvedValue(new Response())
    const page = mount(Delivery)

    await page.get('form').trigger('submit')
    await flushPromises()

    expect(post).toHaveBeenCalledWith('/orders', { method: 'pickup' })

    await page.get('[value=delivery]').setValue()
    await page.get('form').trigger('submit')
    await flushPromises()

    expect(page.text()).toContain('Enter the address to deliver to.')
    expect(post).toHaveBeenCalledTimes(1)
  })

  it('starts from the loaded values, and again from the saved ones', async () => {
    vi.spyOn(api, 'get').mockResolvedValue(Response.json({ bio: '', name: 'Ada' }))
    vi.spyOn(api, 'put').mockResolvedValue(new Response())
    const page = mount(EditProfile)

    await flushPromises()
    const save = page.get('[type=submit]')

    expect(page.get('input').element.value).toBe('Ada')
    expect(save.attributes('disabled')).toBeDefined()

    await page.get('input').setValue('Grace')

    expect(save.attributes('disabled')).toBeUndefined()

    await page.get('form').trigger('submit')
    await flushPromises()

    expect(save.attributes('disabled')).toBeDefined()
    expect(page.get('input').element.value).toBe('Grace')
  })

  it('sends the data of every step at the end', async () => {
    const post = vi.spyOn(api, 'post').mockResolvedValue(new Response())
    const page = mount(Steps)

    await page.get('input').setValue('ada@example.com')
    await page.get('form').trigger('submit')
    await flushPromises()

    expect(post).not.toHaveBeenCalled()

    await page.get('input').setValue('Engines')
    await page.get('form').trigger('submit')
    await flushPromises()

    expect(post).toHaveBeenCalledWith('/workspaces', { email: 'ada@example.com', workspace: 'Engines' })
  })

  it('binds a control that has no v-model', async () => {
    const page = mount(Review)

    await page.get('form').trigger('submit')
    await flushPromises()

    expect(page.text()).toContain('Pick at least one star.')

    await page.get('[aria-label="4 of 5"]').trigger('click')
    await flushPromises()

    expect(page.text()).not.toContain('Pick at least one star.')
  })

  it('drops the answer about a name that is gone', async () => {
    vi.useFakeTimers()

    try {
      const page = mount(LateAnswers)
      const input = page.get('input')

      await input.setValue('ada')
      await input.setValue('ada2')
      await vi.advanceTimersByTimeAsync(3000)

      expect(page.findAll('dd').map((line) => line.text())).toStrictEqual([ 'ada is taken', 'ada2 is free' ])
    } finally {
      vi.useRealTimers()
    }
  })
})
