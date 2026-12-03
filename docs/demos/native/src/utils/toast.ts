/**
 * Shows a message in a native popover toast.
 * @param message The text to display.
 * @param duration Visibility time in milliseconds.
 * @example
 * toast(`Account created for ${data.email}.`)
 * @example
 * toast(JSON.stringify(values, null, 2), 6000)
 */
export function toast(message: string, duration = 3000) {
  // Replace any active toast.
  document.querySelector('.toast')?.remove()

  // <output> announces the message as a status.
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
