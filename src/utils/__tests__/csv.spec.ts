import { describe, expect, it } from 'vitest'

import {
  buildTable,
  compareCells,
  filterRowIndexes,
  MAX_FILE_SIZE,
  sortRowIndexes,
  validateCsvFile,
} from '@/utils/csv'

function makeFile(name: string, size: number): File {
  const file = new File(['x'], name)
  Object.defineProperty(file, 'size', { value: size })

  return file
}

describe('validateCsvFile', () => {
  it('accepts supported extensions regardless of case', () => {
    expect(validateCsvFile(makeFile('data.CSV', 10))).toBeNull()
    expect(validateCsvFile(makeFile('data.tsv', 10))).toBeNull()
    expect(validateCsvFile(makeFile('data.txt', 10))).toBeNull()
  })

  it('rejects unsupported, empty and oversized files', () => {
    expect(validateCsvFile(makeFile('image.png', 10))).toMatch(/Unsupported file type/)
    expect(validateCsvFile(makeFile('empty.csv', 0))).toMatch(/empty/)
    expect(validateCsvFile(makeFile('huge.csv', MAX_FILE_SIZE + 1))).toMatch(/too large/)
  })
})

describe('buildTable', () => {
  const rows = [['id', 'name'], ['1', 'Alice', 'extra'], ['2']]

  it('uses the first row as headers and pads short rows', () => {
    const table = buildTable(rows, true)

    expect(table.headers).toEqual(['id', 'name', 'Column 3'])
    expect(table.rows).toEqual([
      ['1', 'Alice', 'extra'],
      ['2', '', ''],
    ])
  })

  it('generates column names when there is no header row', () => {
    const table = buildTable(rows, false)

    expect(table.headers).toEqual(['Column 1', 'Column 2', 'Column 3'])
    expect(table.rows).toHaveLength(3)
  })
})

describe('filterRowIndexes', () => {
  const rows = [
    ['Alice', 'Dhaka'],
    ['Bob', 'Chittagong'],
    ['Carol', 'dhaka'],
  ]

  it('returns every index for an empty query', () => {
    expect(filterRowIndexes(rows, '  ')).toEqual([0, 1, 2])
  })

  it('matches any cell case-insensitively', () => {
    expect(filterRowIndexes(rows, 'DHAKA')).toEqual([0, 2])
  })
})

describe('compareCells', () => {
  it('compares numbers numerically and text naturally', () => {
    expect(compareCells('9', '10')).toBeLessThan(0)
    expect(compareCells('file2', 'file10')).toBeLessThan(0)
    expect(compareCells('apple', 'Banana')).toBeLessThan(0)
  })
})

describe('sortRowIndexes', () => {
  const rows = [['10'], [''], ['2'], ['33'], ['2']]
  const indexes = [0, 1, 2, 3, 4]

  it('returns the indexes unchanged without a sort', () => {
    expect(sortRowIndexes(rows, indexes, null)).toBe(indexes)
  })

  it('sorts ascending, stable, with empty cells last', () => {
    expect(sortRowIndexes(rows, indexes, { columnIndex: 0, direction: 'asc' })).toEqual([
      2, 4, 0, 3, 1,
    ])
  })

  it('sorts descending with empty cells still last', () => {
    expect(sortRowIndexes(rows, indexes, { columnIndex: 0, direction: 'desc' })).toEqual([
      3, 0, 2, 4, 1,
    ])
  })
})
