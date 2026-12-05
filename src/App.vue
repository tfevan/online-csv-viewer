<script setup lang="ts">
const appName = 'CSV Viewer'
</script>

<template>
  <main class="flex min-h-screen flex-col items-center justify-center gap-3 p-6 text-center">
    <h1 class="text-3xl font-bold tracking-tight sm:text-4xl">{{ appName }}</h1>
    <p class="max-w-md text-slate-600 dark:text-slate-400">
      Drop a CSV file to view it instantly. Everything runs in your browser.
    </p>
  </main>
</template>
