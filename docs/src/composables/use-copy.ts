import { onScopeDispose, shallowRef } from 'vue'

/**
 * Copies text to the clipboard and exposes a temporary confirmation state.
 * @returns The copy function and the confirmation state.
 */
export function useCopy() {
  const isCopied = shallowRef(false)
  let timer: ReturnType<typeof setTimeout> | undefined

  async function copy(text: Promise<string> | string) {
    // eslint-disable-next-line node/no-unsupported-features/node-builtins -- runs in the browser only, and Safari wants the promise itself
    await navigator.clipboard.write([ new ClipboardItem({ 'text/plain': text }) ])
    isCopied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => {
      isCopied.value = false
    }, 1500)
  }

  onScopeDispose(() => {
    clearTimeout(timer)
  })

  return { copy, isCopied }
}
