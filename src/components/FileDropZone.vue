<script setup lang="ts">
import { ACCEPTED_EXTENSIONS, MAX_FILE_SIZE } from '@/utils/csv'
import { formatBytes } from '@/utils/format'

defineProps<{
  isDragging: boolean
  error: string | null
}>()

const emit = defineEmits<{
  select: [file: File]
}>()

const accept = [...ACCEPTED_EXTENSIONS, 'text/csv', 'text/tab-separated-values'].join(',')

function onChange(event: Event): void {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]

  if (file) {
    emit('select', file)
  }

  // Reset so selecting the same file again still triggers a change event.
  input.value = ''
}
</script>

<template>
  <section class="w-full max-w-2xl">
    <label
      for="csv-file-input"
      class="flex cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed px-6 py-16 text-center transition focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2 dark:focus-within:ring-offset-slate-950"
      :class="
        isDragging
          ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10'
          : 'border-slate-300 bg-white hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900'
      "
    >
      <span
        class="grid size-14 place-items-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
      >
        <svg
          class="size-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 16V4m0 0-4 4m4-4 4 4M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
          />
        </svg>
      </span>

      <span>
        <span class="block text-lg font-semibold">Drop your CSV file here</span>
        <span class="mt-1 block text-sm text-slate-500 dark:text-slate-400">
          or
          <span class="font-medium text-indigo-600 underline dark:text-indigo-400">browse</span>
          from your device
        </span>
      </span>

      <span class="text-xs text-slate-500 dark:text-slate-400">
        {{ ACCEPTED_EXTENSIONS.join(', ') }} · up to {{ formatBytes(MAX_FILE_SIZE) }}
      </span>

      <span
        class="flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400"
      >
        <svg
          class="size-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 3 5 6v5c0 4.5 3 8.2 7 10 4-1.8 7-5.5 7-10V6l-7-3Z"
          />
        </svg>
        Your file stays on your device. Nothing is uploaded or stored.
      </span>

      <input id="csv-file-input" type="file" class="sr-only" :accept="accept" @change="onChange" />
    </label>

    <p
      v-if="error"
      role="alert"
      class="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300"
    >
      {{ error }}
    </p>
  </section>
</template>
