<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue'
import CsvTable from '@/components/CsvTable.vue'
import CsvToolbar from '@/components/CsvToolbar.vue'
import FileDropZone from '@/components/FileDropZone.vue'
import { useCsvViewer } from '@/composables/useCsvViewer'
import { useFileDrop } from '@/composables/useFileDrop'
import AppFooter from '@/components/AppFooter.vue'

const {
  file,
  table,
  delimiter,
  hasHeader,
  error,
  isParsing,
  searchQuery,
  sort,
  visibleRowIndexes,
  toggleSort,
  open,
  close,
} = useCsvViewer()

const { isDragging } = useFileDrop(open)
</script>

<template>
  <div class="flex h-dvh flex-col">
    <AppHeader />

    <main class="flex min-h-0 flex-1 flex-col gap-4 p-4 sm:p-6">
      <div
        v-if="isParsing"
        class="flex flex-1 flex-col items-center justify-center gap-3"
        role="status"
      >
        <span
          class="size-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600"
          aria-hidden="true"
        />
        <p class="text-sm text-slate-500 dark:text-slate-400">Parsing {{ file?.name }}…</p>
      </div>

      <template v-else-if="table && file">
        <CsvToolbar
          v-model:search-query="searchQuery"
          v-model:has-header="hasHeader"
          :file="file"
          :delimiter="delimiter"
          :column-count="table.headers.length"
          :total-rows="table.rows.length"
          :visible-rows="visibleRowIndexes.length"
          @close="close"
        />

        <p
          v-if="error"
          role="alert"
          class="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300"
        >
          {{ error }}
        </p>

        <CsvTable
          class="min-h-0 flex-1"
          :headers="table.headers"
          :rows="table.rows"
          :row-indexes="visibleRowIndexes"
          :sort="sort"
          @sort="toggleSort"
        />
      </template>

      <div v-else class="flex flex-1 flex-col items-center justify-center gap-6 text-center">
        <div>
          <h1 class="text-3xl font-bold tracking-tight sm:text-4xl">Open CSV files instantly</h1>
          <p class="mt-2 text-slate-600 dark:text-slate-400">
            Fast, private and free. Files are processed locally and never uploaded.
          </p>
        </div>
        <FileDropZone :is-dragging="isDragging" :error="error" @select="open" />
      </div>
    </main>

    <AppFooter />

    <div
      v-if="isDragging && table"
      class="pointer-events-none fixed inset-0 z-50 grid place-items-center bg-indigo-600/15 backdrop-blur-sm"
    >
      <p class="rounded-xl bg-white px-6 py-4 text-lg font-semibold shadow-lg dark:bg-slate-900">
        Drop to open a new file
      </p>
    </div>
  </div>
</template>
