import { computed, ref, shallowRef } from 'vue'

import { useCsvParser } from '@/composables/useCsvParser'
import { useTableState } from '@/composables/useTableState'
import type { CsvFileInfo, CsvTable } from '@/types/csv'
import { buildTable, validateCsvFile } from '@/utils/csv'

/**
 * Orchestrates file validation, parsing and table state for the viewer.
 */
export function useCsvViewer() {
  const file = shallowRef<CsvFileInfo | null>(null)
  const hasHeader = ref(true)
  const validationError = ref<string | null>(null)

  const parser = useCsvParser()

  const table = computed<CsvTable | null>(() =>
    parser.parsed.value ? buildTable(parser.parsed.value.rows, hasHeader.value) : null,
  )

  const delimiter = computed(() => parser.parsed.value?.delimiter ?? ',')
  const error = computed(() => validationError.value ?? parser.error.value)

  const tableState = useTableState(table)

  function open(selected: File): void {
    const message = validateCsvFile(selected)

    if (message !== null) {
      validationError.value = message
      return
    }

    validationError.value = null
    file.value = { name: selected.name, size: selected.size }
    tableState.reset()
    parser.parse(selected)
  }

  function close(): void {
    file.value = null
    validationError.value = null
    parser.reset()
    tableState.reset()
  }

  return {
    file,
    table,
    delimiter,
    hasHeader,
    error,
    isParsing: parser.isParsing,
    searchQuery: tableState.searchQuery,
    sort: tableState.sort,
    visibleRowIndexes: tableState.visibleRowIndexes,
    toggleSort: tableState.toggleSort,
    open,
    close,
  }
}
