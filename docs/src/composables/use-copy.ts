import { onScopeDispose, shallowRef } from 'vue'

/**
 * Copies text, and says so for a moment.
 * @returns The function that copies, and whether it has just done so.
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
