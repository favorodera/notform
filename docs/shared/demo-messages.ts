/** Identifies messages sent by a demo iframe. */
export const DEMO_MESSAGE_SOURCE = 'notform-demo'

/** Identifies messages sent by the docs site. */
export const DOCS_MESSAGE_SOURCE = 'notform-docs'

/** Theme shared between the docs site and demo iframes. */
export type DemoTheme = 'dark' | 'light'

/** Demo message with its source marker. */
export type DemoToDocsMessage = DemoToDocsMessagePayload & {
  source: typeof DEMO_MESSAGE_SOURCE
}

/** Events a demo iframe sends to the docs site. */
export type DemoToDocsMessagePayload
  = | { height: number, type: 'height' }
    | { type: 'ready' }

/** Theme update sent from the docs site to a demo iframe. */
export type DocsToDemoMessage = {
  source: typeof DOCS_MESSAGE_SOURCE
  theme: DemoTheme
  type: 'theme'
}

/**
 * Checks a message received from a demo iframe.
 * @param value Untrusted `postMessage` data.
 * @returns `true` when the value matches a demo message.
 */
export function isDemoToDocsMessage(value: unknown): value is DemoToDocsMessage {
  if (!isRecord(value) || value.source !== DEMO_MESSAGE_SOURCE) {
    return false
  }

  if (value.type === 'ready') {
    return true
  }

  return value.type === 'height' && typeof value.height === 'number'
}

/**
 * Checks a theme update received from the docs site.
 * @param value Untrusted `postMessage` data.
 * @returns `true` when the value matches a docs message.
 */
export function isDocsToDemoMessage(value: unknown): value is DocsToDemoMessage {
  return isRecord(value)
    && value.source === DOCS_MESSAGE_SOURCE
    && value.type === 'theme'
    && (value.theme === 'dark' || value.theme === 'light')
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}
