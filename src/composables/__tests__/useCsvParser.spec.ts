import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { effectScope } from 'vue'

import { useCsvParser } from '@/composables/useCsvParser'
import type { ParseWorkerRequest, ParseWorkerResponse } from '@/types/csv'

class FakeWorker extends EventTarget {
  static instances: FakeWorker[] = []

  requests: ParseWorkerRequest[] = []
  terminate = vi.fn<() => void>()

  constructor() {
    super()
    FakeWorker.instances.push(this)
  }

  postMessage(request: ParseWorkerRequest): void {
    this.requests.push(request)
  }

  respond(response: ParseWorkerResponse): void {
    this.dispatchEvent(new MessageEvent('message', { data: response }))
  }
}

function setup() {
  const scope = effectScope()
  const parser = scope.run(() => useCsvParser())!

  return { scope, parser }
}

describe('useCsvParser', () => {
  beforeEach(() => {
    FakeWorker.instances = []
    vi.stubGlobal('Worker', FakeWorker)
  })

  afterEach(() => vi.unstubAllGlobals())

  it('stores the parsed result from the worker', () => {
    const { parser } = setup()
    parser.parse(new File(['a,b'], 'data.csv'))

    const worker = FakeWorker.instances[0]!
    expect(parser.isParsing.value).toBe(true)

    worker.respond({ id: 1, ok: true, result: { rows: [['a', 'b']], delimiter: ',' } })

    expect(parser.isParsing.value).toBe(false)
    expect(parser.parsed.value?.rows).toEqual([['a', 'b']])
  })

  it('exposes worker errors', () => {
    const { parser } = setup()
    parser.parse(new File(['x'], 'data.csv'))

    FakeWorker.instances[0]!.respond({ id: 1, ok: false, error: 'Broken file' })

    expect(parser.error.value).toBe('Broken file')
    expect(parser.parsed.value).toBeNull()
  })

  it('ignores stale results when a newer file is being parsed', () => {
    const { parser } = setup()
    parser.parse(new File(['old'], 'old.csv'))
    parser.parse(new File(['new'], 'new.csv'))

    const worker = FakeWorker.instances[0]!
    worker.respond({ id: 1, ok: true, result: { rows: [['old']], delimiter: ',' } })

    expect(parser.isParsing.value).toBe(true)
    expect(parser.parsed.value).toBeNull()
  })

  it('reuses one worker and terminates it when the scope is disposed', () => {
    const { scope, parser } = setup()
    parser.parse(new File(['a'], 'a.csv'))
    parser.parse(new File(['b'], 'b.csv'))

    expect(FakeWorker.instances).toHaveLength(1)

    scope.stop()
    expect(FakeWorker.instances[0]!.terminate).toHaveBeenCalled()
  })
})
