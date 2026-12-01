import { type App, type Component, createApp } from 'vue'
import './base.css'

/**
 * @file
 * Runs one example inside the iframe the docs site embeds.
 *
 * What it does:
 * - picks the example named in the URL hash (`index.html#text` runs `examples/text.vue`);
 * - applies the docs site's theme, first from `?theme=`, then from messages;
 * - reports the page height so the docs site can size the iframe.
 *
 * The messages are the whole contract with `app/components/content/docs-demo.vue`
 * in the docs app.
 */

type Theme = 'dark' | 'light'

/** `source` value of messages sent by this file. */
const DEMO_SOURCE = 'notform-demo'

/** `source` value of messages sent by the docs site. */
const DOCS_SOURCE = 'notform-docs'

export type MountDemoOptions = {
  /**
   * The library's root component. It receives the example as the `example` prop
   * and renders it inside the library's own providers, such as `<UApp>` or `<v-app>`.
   */
  App: Component

  /** `import.meta.glob('./examples/*.vue')` from the library app. */
  examples: Record<string, () => Promise<unknown>>

  /** Installs the library's plugins on the app. */
  install?: (app: App) => void

  /** Called with the site's theme at startup and whenever it changes. */
  onTheme?: (theme: Theme) => void
}

/**
 * Mounts the example the URL hash asks for.
 * @param options The library's root component, example files, and hooks.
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

  const module = await entry[1]() as { default: Component }
  const app = createApp(options.App, { example: module.default })

  options.install?.(app)
  app.mount(root)

  window.addEventListener('message', (event) => {
    const isFromDocs = event.origin === location.origin && event.source === window.parent

    if (isFromDocs && event.data?.source === DOCS_SOURCE && event.data.type === 'theme') {
      applyTheme(event.data.theme === 'dark' ? 'dark' : 'light', options)
    }
  })

  new ResizeObserver(() => {
    notifyDocs({ height: document.body.getBoundingClientRect().height, type: 'height' })
  }).observe(document.body)

  notifyDocs({ type: 'ready' })
}

/**
 * Switches the page, and the library, to a theme.
 * @param theme The theme to show.
 * @param options Carries the library's own theme hook.
 */
function applyTheme(theme: Theme, options: MountDemoOptions): void {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.documentElement.style.colorScheme = theme
  options.onTheme?.(theme)
}

/**
 * Sends a message to the docs page that embeds this demo.
 * @param message What to tell the page.
 */
function notifyDocs(message: Record<string, unknown>): void {
  // opened on its own, outside the docs site: nobody to tell
  // eslint-disable-next-line unicorn/prefer-global-this
  if (window.parent === window) {
    return
  }

  window.parent.postMessage({ source: DEMO_SOURCE, ...message }, location.origin)
}
