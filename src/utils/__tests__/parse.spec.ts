import { describe, expect, it } from 'vitest'

import { parseCsvText } from '@/utils/parse'

describe('parseCsvText', () => {
  it('parses comma separated values and skips empty lines', () => {
    const result = parseCsvText('name,age\nAlice,30\n\nBob,25\n')

    expect(result.delimiter).toBe(',')
    expect(result.rows).toEqual([
      ['name', 'age'],
      ['Alice', '30'],
      ['Bob', '25'],
    ])
  })

  it('detects semicolon and tab delimiters', () => {
    expect(parseCsvText('a;b\n1;2').delimiter).toBe(';')
    expect(parseCsvText('a\tb\n1\t2').delimiter).toBe('\t')
  })

  it('handles quoted values and strips a UTF-8 BOM', () => {
    const result = parseCsvText('\uFEFFcity,note\n"Dhaka","Hello, ""world"""')

    expect(result.rows).toEqual([
      ['city', 'note'],
      ['Dhaka', 'Hello, "world"'],
    ])
  })
})
