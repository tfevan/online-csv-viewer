import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * Listens for files dragged anywhere onto the window and passes the dropped file on.
 */
export function useFileDrop(onFile: (file: File) => void) {
  const isDragging = ref(false)
  let depth = 0

  function hasFiles(event: DragEvent): boolean {
    return event.dataTransfer?.types.includes('Files') ?? false
  }

  function onDragEnter(event: DragEvent): void {
    if (!hasFiles(event)) return

    event.preventDefault()
    depth++
    isDragging.value = true
  }

  function onDragOver(event: DragEvent): void {
    if (!hasFiles(event)) return

    event.preventDefault()

    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = 'copy'
    }
  }

  function onDragLeave(event: DragEvent): void {
    if (!hasFiles(event)) return

    depth = Math.max(0, depth - 1)
    isDragging.value = depth > 0
  }

  function onDrop(event: DragEvent): void {
    if (!hasFiles(event)) return

    event.preventDefault()
    depth = 0
    isDragging.value = false

    const file = event.dataTransfer?.files[0]

    if (file) {
      onFile(file)
    }
  }

  onMounted(() => {
    window.addEventListener('dragenter', onDragEnter)
    window.addEventListener('dragover', onDragOver)
    window.addEventListener('dragleave', onDragLeave)
    window.addEventListener('drop', onDrop)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('dragenter', onDragEnter)
    window.removeEventListener('dragover', onDragOver)
    window.removeEventListener('dragleave', onDragLeave)
    window.removeEventListener('drop', onDrop)
  })

  return { isDragging }
}
