<script setup lang="ts">
import { useVirtualizer } from '@tanstack/vue-virtual'
import { computed, useTemplateRef, watch } from 'vue'

import type { CsvRow, SortState } from '@/types/csv'

const ROW_HEIGHT = 36
const ROW_NUMBER_WIDTH_REM = 4.5
const COLUMN_MIN_WIDTH_REM = 12

const props = defineProps<{
  headers: string[]
  rows: CsvRow[]
  rowIndexes: number[]
  sort: SortState | null
}>()

const emit = defineEmits<{
  sort: [columnIndex: number]
}>()

const scrollElement = useTemplateRef<HTMLDivElement>('scrollElement')

const virtualizer = useVirtualizer(
  computed(() => ({
    count: props.rowIndexes.length,
    getScrollElement: () => scrollElement.value,
    estimateSize: () => ROW_HEIGHT,
    overscan: 12,
  })),
)

const gridTemplateColumns = computed(
  () =>
    `${ROW_NUMBER_WIDTH_REM}rem repeat(${props.headers.length}, minmax(${COLUMN_MIN_WIDTH_REM}rem, 1fr))`,
)

const minWidth = computed(
  () => `${ROW_NUMBER_WIDTH_REM + props.headers.length * COLUMN_MIN_WIDTH_REM}rem`,
)

const renderedRows = computed(() =>
  virtualizer.value.getVirtualItems().map((item) => {
    const rowIndex = props.rowIndexes[item.index] ?? 0

    return {
      key: rowIndex,
      start: item.start,
      isOdd: item.index % 2 === 1,
      number: rowIndex + 1,
      cells: props.rows[rowIndex] ?? [],
    }
  }),
)

// Jump back to the top whenever the filtered or sorted result changes.
watch(
  () => props.rowIndexes,
  () => virtualizer.value.scrollToOffset(0),
)

function ariaSort(columnIndex: number): 'ascending' | 'descending' | 'none' {
  if (props.sort?.columnIndex !== columnIndex) return 'none'

  return props.sort.direction === 'asc' ? 'ascending' : 'descending'
}

function sortIcon(columnIndex: number): string {
  if (props.sort?.columnIndex !== columnIndex) return '↕'

  return props.sort.direction === 'asc' ? '↑' : '↓'
}
</script>

<template>
  <div
    ref="scrollElement"
    class="overflow-auto rounded-xl border border-slate-200 bg-white text-sm dark:border-slate-800 dark:bg-slate-900"
  >
    <div
      role="table"
      :aria-rowcount="rowIndexes.length + 1"
      :aria-colcount="headers.length + 1"
      class="w-full"
      :style="{ minWidth }"
    >
      <div
        role="row"
        class="sticky top-0 z-20 grid border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800"
        :style="{ gridTemplateColumns }"
      >
        <div
          role="columnheader"
          class="px-3 py-2 text-right font-semibold text-slate-500 dark:text-slate-400"
        >
          #
        </div>
        <div
          v-for="(header, columnIndex) in headers"
          :key="columnIndex"
          role="columnheader"
          :aria-sort="ariaSort(columnIndex)"
        >
          <button
            type="button"
            class="flex w-full items-center justify-between gap-2 px-3 py-2 text-left font-semibold transition hover:bg-slate-200 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none focus-visible:ring-inset dark:hover:bg-slate-700"
            :title="`Sort by ${header}`"
            @click="emit('sort', columnIndex)"
          >
            <span class="truncate">{{ header }}</span>
            <span
              class="shrink-0"
              :class="
                sort?.columnIndex === columnIndex
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : 'text-slate-400'
              "
              aria-hidden="true"
            >
              {{ sortIcon(columnIndex) }}
            </span>
          </button>
        </div>
      </div>

      <div
        v-if="rowIndexes.length === 0"
        class="px-4 py-12 text-center text-slate-500 dark:text-slate-400"
      >
        No rows match your search.
      </div>

      <div v-else class="relative" :style="{ height: `${virtualizer.getTotalSize()}px` }">
        <div
          v-for="row in renderedRows"
          :key="row.key"
          role="row"
          class="absolute inset-x-0 top-0 grid border-b border-slate-100 hover:bg-indigo-50/60 dark:border-slate-800/70 dark:hover:bg-indigo-500/10"
          :class="row.isOdd ? 'bg-slate-50/70 dark:bg-slate-800/30' : ''"
          :style="{
            height: `${ROW_HEIGHT}px`,
            transform: `translateY(${row.start}px)`,
            gridTemplateColumns,
          }"
        >
          <div role="rowheader" class="px-3 text-right leading-9 text-slate-400 tabular-nums">
            {{ row.number }}
          </div>
          <div
            v-for="(cell, columnIndex) in row.cells"
            :key="columnIndex"
            role="cell"
            class="truncate px-3 leading-9"
            :title="cell"
          >
            {{ cell }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
