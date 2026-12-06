import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, nextTick } from 'vue'

import { useFileDrop } from '@/composables/useFileDrop'

function dragEvent(type: string, files: File[] = []): Event {
  const event = new Event(type, { cancelable: true })
  Object.defineProperty(event, 'dataTransfer', {
    value: { types: ['Files'], files, dropEffect: 'none' },
  })

  return event
}

function mountWithDrop(onFile: (file: File) => void) {
  return mount(
    defineComponent({
      setup: () => useFileDrop(onFile),
      template: '<div>{{ isDragging }}</div>',
    }),
  )
}

describe('useFileDrop', () => {
  it('tracks dragging across nested dragenter/dragleave events', async () => {
    const wrapper = mountWithDrop(vi.fn<(file: File) => void>())

    window.dispatchEvent(dragEvent('dragenter'))
    window.dispatchEvent(dragEvent('dragenter'))
    window.dispatchEvent(dragEvent('dragleave'))
    await nextTick()
    expect(wrapper.text()).toBe('true')

    window.dispatchEvent(dragEvent('dragleave'))
    await nextTick()
    expect(wrapper.text()).toBe('false')

    wrapper.unmount()
  })

  it('passes the dropped file on and prevents the browser from opening it', () => {
    const onFile = vi.fn<(file: File) => void>()
    const wrapper = mountWithDrop(onFile)
    const file = new File(['a,b'], 'data.csv')
    const event = dragEvent('drop', [file])

    window.dispatchEvent(event)

    expect(onFile).toHaveBeenCalledWith(file)
    expect(event.defaultPrevented).toBe(true)

    wrapper.unmount()
  })

  it('removes listeners on unmount', () => {
    const onFile = vi.fn<(file: File) => void>()
    mountWithDrop(onFile).unmount()

    window.dispatchEvent(dragEvent('drop', [new File(['a'], 'data.csv')]))

    expect(onFile).not.toHaveBeenCalled()
  })
})
