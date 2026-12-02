import { type App, type Component, createApp } from 'vue'
import {
  DEMO_MESSAGE_SOURCE,
  type DemoTheme,
  type DemoToDocsMessage,
  type DemoToDocsMessagePayload,
  isDocsToDemoMessage,
} from '../../shared/demo-messages'
import './base.css'

/**
 * @file
 * Loads an example and syncs its theme and height with the docs site.
 */

export type MountDemoOptions = {
  /** Root component that renders the example inside library providers. */
  App: Component

  /** Example modules from `import.meta.glob('./examples/*.vue')`. */
  examples: Record<string, () => Promise<unknown>>

  /** Installs the library's plugins. */
  install?: (app: App) => void

  /** Applies the docs site's theme. */
  onTheme?: (theme: DemoTheme) => void
}

/**
 * Mounts the example named in the URL hash.
 * @param options Root component, examples, and optional hooks.
 */
export async function mountDemo(options: MountDemoOptions): Promise<void> {
  const root = document.querySelector<HTMLElement>('#app')

  if (!root) {
    return
  }

  const name = decodeURIComponent(location.hash.slice(1))
  const entry = Object.entries(options.examples).find(([path]) => {
    return path.endsWith(`/${name}.vue`)
  })

  applyTheme(new URLSearchParams(location.search).get('theme') === 'dark' ? 'dark' : 'light', options)

  if (!entry) {
    root.textContent = `No example named "${name}".`
    return
  }

  let module: { default: Component }
  try {
    module = await entry[1]() as { default: Component }
  } catch {
    root.textContent = `Failed to load example "${name}".`
    return
  }

  const app = createApp(options.App, { example: module.default })

  options.install?.(app)
  app.mount(root)

  window.addEventListener('message', (event) => {
    if (
      event.origin === location.origin
      && event.source === window.parent
      && isDocsToDemoMessage(event.data)
    ) {
      applyTheme(event.data.theme, options)
    }
  })

  new ResizeObserver(() => {
    notifyDocs({ height: document.body.getBoundingClientRect().height, type: 'height' })
  }).observe(document.body)

  notifyDocs({ type: 'ready' })
}

/**
 * Applies the theme to the page and library.
 * @param theme Theme to apply.
 * @param options Demo hooks.
 */
function applyTheme(theme: DemoTheme, options: MountDemoOptions): void {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.documentElement.style.colorScheme = theme
  options.onTheme?.(theme)
}

/**
 * Sends a message to the embedding docs page.
 * @param message Message payload.
 */
function notifyDocs(message: DemoToDocsMessagePayload): void {
  // Skip when the demo has no parent page.
  // eslint-disable-next-line unicorn/prefer-global-this
  if (window.parent === window) {
    return
  }

  const payload: DemoToDocsMessage = { source: DEMO_MESSAGE_SOURCE, ...message }
  window.parent.postMessage(payload, location.origin)
}
