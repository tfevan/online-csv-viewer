import { onScopeDispose, shallowRef, watch, type Ref } from 'vue'

/**
 * Returns a ref that follows the source ref after it has stopped changing for `delay` ms.
 */
export function useDebouncedRef<T>(source: Ref<T>, delay: number): Readonly<Ref<T>> {
  const debounced = shallowRef(source.value)
  let timer: ReturnType<typeof setTimeout> | undefined

  watch(source, (value) => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      debounced.value = value
    }, delay)
  })

  onScopeDispose(() => clearTimeout(timer))

  return debounced
}
