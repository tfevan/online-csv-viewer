import { computed, ref, type Ref } from 'vue'

import { useDebouncedRef } from '@/composables/useDebouncedRef'
import type { CsvTable, SortState } from '@/types/csv'
import { filterRowIndexes, sortRowIndexes } from '@/utils/csv'

const SEARCH_DEBOUNCE_MS = 200

/**
 * Holds search and sort state for a table and derives the visible row indexes.
 */
export function useTableState(table: Readonly<Ref<CsvTable | null>>) {
  const searchQuery = ref('')
  const debouncedQuery = useDebouncedRef(searchQuery, SEARCH_DEBOUNCE_MS)
  const sort = ref<SortState | null>(null)

  const visibleRowIndexes = computed<number[]>(() => {
    const rows = table.value?.rows ?? []
    // Typing is debounced, but clearing the search applies immediately.
    const query = searchQuery.value === '' ? '' : debouncedQuery.value

    return sortRowIndexes(rows, filterRowIndexes(rows, query), sort.value)
  })

  function toggleSort(columnIndex: number): void {
    if (sort.value?.columnIndex !== columnIndex) {
      sort.value = { columnIndex, direction: 'asc' }
    } else if (sort.value.direction === 'asc') {
      sort.value = { columnIndex, direction: 'desc' }
    } else {
      sort.value = null
    }
  }

  function reset(): void {
    searchQuery.value = ''
    sort.value = null
  }

  return { searchQuery, sort, visibleRowIndexes, toggleSort, reset }
}
