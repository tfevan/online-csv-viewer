import Papa from 'papaparse'

import type { ParsedCsv } from '@/types/csv'

const DELIMITERS_TO_GUESS = [',', '\t', ';', '|']

/**
 * Parses raw CSV text into rows, auto-detecting the delimiter.
 * Kept in its own module so PapaParse is bundled only into the worker.
 */
export function parseCsvText(text: string): ParsedCsv {
  const result = Papa.parse<string[]>(text.replace(/^\uFEFF/, ''), {
    delimiter: '',
    delimitersToGuess: DELIMITERS_TO_GUESS,
    skipEmptyLines: 'greedy',
  })

  return {
    rows: result.data,
    delimiter: result.meta.delimiter,
  }
}
