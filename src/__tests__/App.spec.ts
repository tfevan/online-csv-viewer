import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import App from '@/App.vue'

describe('App', () => {
  it('shows the drop zone when no file is open', () => {
    const wrapper = mount(App)

    expect(wrapper.find('h1').text()).toBe('Open CSV files instantly')
    expect(wrapper.find('input[type="file"]').exists()).toBe(true)
  })

  it('shows a validation error for unsupported files', async () => {
    const wrapper = mount(App)
    const input = wrapper.find('input[type="file"]')

    Object.defineProperty(input.element, 'files', { value: [new File(['x'], 'photo.png')] })
    await input.trigger('change')

    expect(wrapper.get('[role="alert"]').text()).toMatch(/Unsupported file type/)
  })
})
