import type { ParseWorkerRequest, ParseWorkerResponse } from '@/types/csv'
import { parseCsvText } from '@/utils/parse'

/**
 * Reads and parses a CSV file off the main thread so large files never block the UI.
 */
self.addEventListener('message', async (event: MessageEvent<ParseWorkerRequest>) => {
  const { id, file } = event.data
  let response: ParseWorkerResponse

  try {
    const result = parseCsvText(await file.text())

    response =
      result.rows.length === 0
        ? { id, ok: false, error: 'The file does not contain any rows.' }
        : { id, ok: true, result }
  } catch {
    response = { id, ok: false, error: 'Unable to read the file. Is it a valid text file?' }
  }

  self.postMessage(response)
})
