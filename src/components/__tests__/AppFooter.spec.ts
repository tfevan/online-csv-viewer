import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import AppFooter from '@/components/AppFooter.vue'

describe('AppFooter', () => {
  it('states that no user data is stored', () => {
    const wrapper = mount(AppFooter)

    expect(wrapper.text()).toContain("we don't store any of your data")
  })

  it('explains the privacy policy in the expandable details', () => {
    const wrapper = mount(AppFooter)
    const details = wrapper.get('[data-testid="privacy-details"]').text()

    expect(details).toContain('never uploaded, stored, logged or shared')
    expect(details).toContain('theme choice')
  })
})
