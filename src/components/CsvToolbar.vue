<script setup lang="ts">
import type { CsvFileInfo } from '@/types/csv'
import { delimiterLabel, formatBytes, formatCount } from '@/utils/format'

defineProps<{
  file: CsvFileInfo
  delimiter: string
  columnCount: number
  totalRows: number
  visibleRows: number
}>()

const emit = defineEmits<{
  close: []
}>()

const searchQuery = defineModel<string>('searchQuery', { required: true })
const hasHeader = defineModel<boolean>('hasHeader', { required: true })
</script>

<template>
  <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
    <div class="min-w-0">
      <h1 class="truncate text-lg font-semibold" :title="file.name">{{ file.name }}</h1>
      <p class="text-sm text-slate-500 dark:text-slate-400">
        {{ formatBytes(file.size) }} · {{ formatCount(totalRows) }} rows ·
        {{ formatCount(columnCount) }} columns · {{ delimiterLabel(delimiter) }} delimited
        <template v-if="visibleRows !== totalRows">
          ·
          <span class="font-medium text-indigo-600 dark:text-indigo-400"
            >{{ formatCount(visibleRows) }} matching</span
          >
        </template>
      </p>
    </div>

    <div class="flex flex-wrap items-center gap-3">
      <label class="relative">
        <span class="sr-only">Search rows</span>
        <svg
          class="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path stroke-linecap="round" d="m20 20-3.5-3.5" />
        </svg>
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Search…"
          class="w-56 rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none dark:border-slate-700 dark:bg-slate-900"
        />
      </label>

      <label class="flex cursor-pointer items-center gap-2 text-sm select-none">
        <input v-model="hasHeader" type="checkbox" class="size-4 rounded accent-indigo-600" />
        First row is header
      </label>

      <button
        type="button"
        class="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium transition hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none dark:border-slate-700 dark:hover:bg-slate-800"
        @click="emit('close')"
      >
        Open another file
      </button>
    </div>
  </div>
</template>
