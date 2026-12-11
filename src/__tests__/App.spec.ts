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

  it('shows the copyright notice with the author name and year', () => {
    const wrapper = mount(AppFooter)
    const year = new Date().getFullYear()

    expect(wrapper.text()).toMatch(new RegExp(`©\\s*Talha Faisal\\s*${year}`))
  })

  it('links the author name to their website', () => {
    const wrapper = mount(AppFooter)
    const link = wrapper.get('a[href^="https://talhaf.com"]')

    expect(link.text()).toBe('Talha Faisal')
    expect(link.attributes('href')).toContain('ref=online-csv-viewer.talhaf.com')
    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('rel')).toContain('noopener')
  })
})
