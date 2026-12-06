const BYTE_UNITS = ['B', 'KB', 'MB', 'GB'] as const

const DELIMITER_LABELS: Record<string, string> = {
  ',': 'Comma',
  '\t': 'Tab',
  ';': 'Semicolon',
  '|': 'Pipe',
}

/**
 * Formats a byte count as a human-readable size, e.g. 1536 → "1.5 KB".
 */
export function formatBytes(bytes: number): string {
  let value = bytes
  let unitIndex = 0

  while (value >= 1024 && unitIndex < BYTE_UNITS.length - 1) {
    value /= 1024
    unitIndex++
  }

  const rounded = unitIndex === 0 ? value : Number(value.toFixed(1))

  return `${rounded} ${BYTE_UNITS[unitIndex]}`
}

/**
 * Formats an integer with thousands separators, e.g. 12345 → "12,345".
 */
export function formatCount(value: number): string {
  return new Intl.NumberFormat('en-US').format(value)
}

/**
 * Returns a readable name for a delimiter character.
 */
export function delimiterLabel(delimiter: string): string {
  return DELIMITER_LABELS[delimiter] ?? `"${delimiter}"`
}
