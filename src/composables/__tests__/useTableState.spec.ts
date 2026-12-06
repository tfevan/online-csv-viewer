import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, shallowRef } from 'vue'

import { useTableState } from '@/composables/useTableState'
import type { CsvTable } from '@/types/csv'

const table: CsvTable = {
  headers: ['name', 'age'],
  rows: [
    ['Alice', '30'],
    ['Bob', '25'],
    ['Carol', '35'],
  ],
}

function setup() {
  const scope = effectScope()
  const state = scope.run(() => useTableState(shallowRef(table)))!

  return { scope, state }
}

describe('useTableState', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('shows every row by default', () => {
    const { state } = setup()

    expect(state.visibleRowIndexes.value).toEqual([0, 1, 2])
  })

  it('filters rows after the search debounce', async () => {
    const { state } = setup()

    state.searchQuery.value = 'bob'
    await nextTick()
    expect(state.visibleRowIndexes.value).toEqual([0, 1, 2])

    vi.advanceTimersByTime(200)
    expect(state.visibleRowIndexes.value).toEqual([1])
  })

  it('clears the search immediately without waiting for the debounce', async () => {
    const { state } = setup()

    state.searchQuery.value = 'bob'
    await nextTick()
    vi.advanceTimersByTime(200)
    expect(state.visibleRowIndexes.value).toEqual([1])

    state.searchQuery.value = ''
    expect(state.visibleRowIndexes.value).toEqual([0, 1, 2])
  })

  it('cycles sort direction: ascending, descending, none', () => {
    const { state } = setup()

    state.toggleSort(1)
    expect(state.visibleRowIndexes.value).toEqual([1, 0, 2])

    state.toggleSort(1)
    expect(state.visibleRowIndexes.value).toEqual([2, 0, 1])

    state.toggleSort(1)
    expect(state.sort.value).toBeNull()
    expect(state.visibleRowIndexes.value).toEqual([0, 1, 2])
  })

  it('resets search and sort', () => {
    const { state } = setup()

    state.searchQuery.value = 'alice'
    state.toggleSort(0)
    state.reset()

    expect(state.searchQuery.value).toBe('')
    expect(state.sort.value).toBeNull()
  })
})
