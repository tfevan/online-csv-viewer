<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer
    class="border-t border-slate-200 bg-white/80 px-4 py-3 text-xs text-slate-500 sm:px-6 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400"
  >
    <details class="group">
      <summary
        class="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2 rounded focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none"
      >
        <span class="flex items-center gap-2">
          <svg
            class="size-4 text-emerald-600 dark:text-emerald-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <rect x="4" y="11" width="16" height="9" rx="2" />
            <path stroke-linecap="round" d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
          <span class="font-medium text-slate-700 dark:text-slate-300">
            100% private - we don't store any of your data.
          </span>
          <span class="text-indigo-600 underline group-open:hidden dark:text-indigo-400">
            Learn more
          </span>
        </span>
        <span class="flex flex-wrap items-center gap-x-3">
          <span>
            <span class="mr-1">&copy;</span>
            <a
              href="https://talhaf.com/?ref=online-csv-viewer.talhaf.com"
              target="_blank"
              rel="author noopener"
              class="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
              >Talha Faisal</a
            >
            <span class="ml-1">{{ year }}</span>
          </span>
        </span>
      </summary>

      <div class="mt-3 max-w-3xl space-y-2 leading-relaxed" data-testid="privacy-details">
        <p>
          <strong class="font-semibold text-slate-700 dark:text-slate-300">Privacy policy.</strong>
          Your CSV files are opened and processed entirely inside your browser. They are never
          uploaded, stored, logged or shared, and no server of ours ever receives them. We don't use
          accounts, cookies, analytics or trackers, and the page is not allowed to make network
          requests while you use it.
        </p>
        <p>
          The only thing saved on your device is your light or dark theme choice. Closing the tab or
          opening another file discards everything that was loaded. This site is hosted on GitHub
          Pages, which may keep standard server logs under its own privacy policy.
        </p>
      </div>
    </details>
  </footer>
</template>
