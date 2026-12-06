import type { CsvRow, CsvTable, SortState } from '@/types/csv'

export const ACCEPTED_EXTENSIONS = ['.csv', '.tsv', '.txt'] as const

export const MAX_FILE_SIZE = 200 * 1024 * 1024

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })

/**
 * Returns a user-facing error message when the file cannot be opened, otherwise null.
 */
export function validateCsvFile(file: File): string | null {
  const name = file.name.toLowerCase()

  if (!ACCEPTED_EXTENSIONS.some((extension) => name.endsWith(extension))) {
    return `Unsupported file type. Please choose a ${ACCEPTED_EXTENSIONS.join(', ')} file.`
  }

  if (file.size === 0) {
    return 'The selected file is empty.'
  }

  if (file.size > MAX_FILE_SIZE) {
    return 'The file is too large. The maximum supported size is 200 MB.'
  }

  return null
}

/**
 * Builds a rectangular table, using the first row as headers when requested.
 */
export function buildTable(rows: CsvRow[], hasHeader: boolean): CsvTable {
  const columnCount = rows.reduce((max, row) => Math.max(max, row.length), 0)
  const headerRow = hasHeader ? (rows[0] ?? []) : []
  const bodyRows = hasHeader ? rows.slice(1) : rows

  const headers = Array.from(
    { length: columnCount },
    (_, index) => headerRow[index]?.trim() || `Column ${index + 1}`,
  )

  return {
    headers,
    rows: bodyRows.map((row) =>
      row.length === columnCount
        ? row
        : [...row, ...Array.from({ length: columnCount - row.length }, () => '')],
    ),
  }
}

/**
 * Returns the indexes of rows that contain the query in any cell (case-insensitive).
 */
export function filterRowIndexes(rows: CsvRow[], query: string): number[] {
  const needle = query.trim().toLowerCase()
  const indexes: number[] = []

  rows.forEach((row, index) => {
    if (needle === '' || row.some((cell) => cell.toLowerCase().includes(needle))) {
      indexes.push(index)
    }
  })

  return indexes
}

/**
 * Compares two cell values numerically when both are numbers, otherwise naturally.
 */
export function compareCells(left: string, right: string): number {
  const leftNumber = toNumber(left)
  const rightNumber = toNumber(right)

  if (leftNumber !== null && rightNumber !== null) {
    return leftNumber - rightNumber
  }

  return collator.compare(left, right)
}

/**
 * Sorts row indexes by a column, keeping empty cells last and the original order stable.
 */
export function sortRowIndexes(
  rows: CsvRow[],
  indexes: number[],
  sort: SortState | null,
): number[] {
  if (sort === null) {
    return indexes
  }

  const factor = sort.direction === 'asc' ? 1 : -1

  return [...indexes].sort((a, b) => {
    const left = rows[a]?.[sort.columnIndex] ?? ''
    const right = rows[b]?.[sort.columnIndex] ?? ''

    if (left === '' || right === '') {
      return left === right ? a - b : left === '' ? 1 : -1
    }

    return compareCells(left, right) * factor || a - b
  })
}

/**
 * Converts a cell value to a finite number, or null when it is not numeric.
 */
function toNumber(value: string): number | null {
  const trimmed = value.trim()

  if (trimmed === '') {
    return null
  }

  const number = Number(trimmed)

  return Number.isFinite(number) ? number : null
}
