const HOUR = 60 * 60 * 1000

/** Maximum number of questions per hour, per visitor and in total. */
const LIMITS = { everyone: 300, visitor: 20 }

/** Maximum length of a request in characters. It contains the whole chat, including the pages the model has read. */
const MAX_LENGTH = 200_000

// shortcut: counts are kept in memory per server instance; a firewall rate limit would be needed to enforce a global cap
const asked = { everyone: 0, startsOver: 0, visitors: new Map<string, number>() }

/**
 * Counts a question to Ask AI against the hourly limits.
 * @param visitor The IP address of the visitor.
 * @param now The current time in milliseconds.
 * @returns The number of seconds until the limit resets, or 0 when the question is allowed.
 */
export function countQuestion(visitor: string, now = Date.now()) {
  if (now >= asked.startsOver) {
    asked.visitors.clear()
    asked.everyone = 0
    asked.startsOver = now + HOUR
  }

  const network = toNetwork(visitor)
  const count = asked.visitors.get(network) ?? 0

  if (count >= LIMITS.visitor || asked.everyone >= LIMITS.everyone) {
    return Math.ceil((asked.startsOver - now) / 1000)
  }

  asked.visitors.set(network, count + 1)
  asked.everyone += 1

  return 0
}

/**
 * Groups IPv6 addresses by their /64 network, because one visitor usually controls all addresses in it.
 * @param address The IP address.
 * @returns The first four groups of an IPv6 address, or the IPv4 address unchanged.
 */
function toNetwork(address: string) {
  if (!address.includes(':') || address.includes('.')) {
    return address
  }

  return [ ...address.split('::', 1)[0].split(':'), '0', '0', '0' ].slice(0, 4).join(':')
}

/** Rejects chat requests over the limit before they reach the model. */
export const chatLimit = {
  middleware: {
    async handle(request: Request, next: () => Promise<Response>) {
      if (request.method !== 'POST' || !decodeURIComponent(new URL(request.url).pathname).includes('/_ai/chat')) {
        return next()
      }

      // The size decides the cost of a question, so it is limited as well.
      const { length } = await request.clone().text()

      if (length > MAX_LENGTH) {
        return new Response('This chat is too long. Start a new one.', { status: 413 })
      }

      // Set by Vercel, so it cannot be spoofed by the client.
      const wait = countQuestion(request.headers.get('x-real-ip') ?? 'unknown')

      return wait === 0
        ? next()
        : new Response('Too many questions. Try again in an hour.', { headers: { 'Retry-After': String(wait) }, status: 429 })
    },
  },
  name: 'notform:chat-limit',
}
