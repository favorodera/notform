/**
 * Shows a short message in a native popover toast.
 * @param message The text to display.
 * @param duration How long the toast stays visible, in milliseconds.
 * @example
 * toast(`Account created for ${data.email}.`)
 * @example
 * toast(JSON.stringify(values, null, 2), 6000)
 */
export function toast(message: string, duration = 3000) {
  // one toast at a time, a new one replaces the old one
  document.querySelector('.toast')?.remove()

  // <output> has an implicit role="status", so screen readers announce it
  const element = document.createElement('output')

  element.className = 'toast'
  element.popover = 'manual'
  element.textContent = message

  document.body.append(element)
  element.showPopover()

  setTimeout(() => {
    element.remove()
  }, duration)
}
