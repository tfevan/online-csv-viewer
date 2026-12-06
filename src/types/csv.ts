export type CsvRow = string[]

export interface ParsedCsv {
  rows: CsvRow[]
  delimiter: string
}

export interface CsvTable {
  headers: string[]
  rows: CsvRow[]
}

export interface CsvFileInfo {
  name: string
  size: number
}

export type SortDirection = 'asc' | 'desc'

export interface SortState {
  columnIndex: number
  direction: SortDirection
}

export interface ParseWorkerRequest {
  id: number
  file: File
}

export type ParseWorkerResponse =
  { id: number; ok: true; result: ParsedCsv } | { id: number; ok: false; error: string }
