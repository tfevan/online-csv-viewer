import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import FileDropZone from '@/components/FileDropZone.vue'

describe('FileDropZone', () => {
  it('emits the selected file', async () => {
    const wrapper = mount(FileDropZone, { props: { isDragging: false, error: null } })
    const file = new File(['a,b'], 'data.csv')
    const input = wrapper.find('input[type="file"]')

    Object.defineProperty(input.element, 'files', { value: [file] })
    await input.trigger('change')

    expect(wrapper.emitted('select')).toEqual([[file]])
  })

  it('shows an error message', () => {
    const wrapper = mount(FileDropZone, {
      props: { isDragging: false, error: 'The selected file is empty.' },
    })

    expect(wrapper.get('[role="alert"]').text()).toBe('The selected file is empty.')
  })

  it('tells users that their file is never uploaded', () => {
    const wrapper = mount(FileDropZone, { props: { isDragging: false, error: null } })

    expect(wrapper.text()).toContain('Nothing is uploaded or stored')
  })
})
