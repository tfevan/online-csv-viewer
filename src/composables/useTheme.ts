import { ref } from 'vue'

const STORAGE_KEY = 'theme'

/**
 * Toggles the `dark` class on <html> and remembers the choice.
 */
export function useTheme() {
  const isDark = ref(document.documentElement.classList.contains('dark'))

  function toggleTheme(): void {
    isDark.value = !isDark.value
    document.documentElement.classList.toggle('dark', isDark.value)

    try {
      localStorage.setItem(STORAGE_KEY, isDark.value ? 'dark' : 'light')
    } catch {
      // Storage can be unavailable (e.g. private mode); the theme still applies for this visit.
    }
  }

  return { isDark, toggleTheme }
}
