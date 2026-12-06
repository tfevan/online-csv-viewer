import { onScopeDispose, ref, shallowRef } from 'vue'

import type { ParsedCsv, ParseWorkerRequest, ParseWorkerResponse } from '@/types/csv'

/**
 * Parses CSV files in a Web Worker and exposes the latest result as reactive state.
 */
export function useCsvParser() {
  const parsed = shallowRef<ParsedCsv | null>(null)
  const isParsing = ref(false)
  const error = ref<string | null>(null)

  let worker: Worker | null = null
  let latestRequestId = 0

  function getWorker(): Worker {
    if (worker === null) {
      worker = new Worker(new URL('../workers/csv-parser.worker.ts', import.meta.url), {
        type: 'module',
      })
      worker.addEventListener('message', handleMessage)
      worker.addEventListener('error', handleError)
    }

    return worker
  }

  function handleMessage(event: MessageEvent<ParseWorkerResponse>): void {
    const response = event.data

    // Ignore results from files that were replaced before parsing finished.
    if (response.id !== latestRequestId) return

    isParsing.value = false

    if (response.ok) {
      parsed.value = response.result
    } else {
      error.value = response.error
    }
  }

  function handleError(): void {
    isParsing.value = false
    error.value = 'Something went wrong while parsing the file.'
  }

  function parse(file: File): void {
    latestRequestId++
    isParsing.value = true
    error.value = null
    parsed.value = null

    const request: ParseWorkerRequest = { id: latestRequestId, file }
    getWorker().postMessage(request)
  }

  function reset(): void {
    latestRequestId++
    isParsing.value = false
    error.value = null
    parsed.value = null
  }

  onScopeDispose(() => worker?.terminate())

  return { parsed, isParsing, error, parse, reset }
}
