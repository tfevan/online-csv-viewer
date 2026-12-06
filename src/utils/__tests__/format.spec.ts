import { describe, expect, it } from 'vitest'

import { delimiterLabel, formatBytes, formatCount } from '@/utils/format'

describe('formatBytes', () => {
  it('formats sizes with the right unit', () => {
    expect(formatBytes(0)).toBe('0 B')
    expect(formatBytes(512)).toBe('512 B')
    expect(formatBytes(1536)).toBe('1.5 KB')
    expect(formatBytes(200 * 1024 * 1024)).toBe('200 MB')
  })
})

describe('formatCount', () => {
  it('adds thousands separators', () => {
    expect(formatCount(1234567)).toBe('1,234,567')
  })
})

describe('delimiterLabel', () => {
  it('names known delimiters and quotes unknown ones', () => {
    expect(delimiterLabel(',')).toBe('Comma')
    expect(delimiterLabel('\t')).toBe('Tab')
    expect(delimiterLabel('#')).toBe('"#"')
  })
})
