const HOUR = 60 * 60 * 1000

/** Questions an hour, from one visitor and from everyone together. */
const LIMITS = { everyone: 300, visitor: 20 }

// shortcut: every server counts on its own and forgets when it stops, add a rate limit in the Vercel firewall if that is ever abused
const asked = { everyone: 0, startsOver: 0, visitors: new Map<string, number>() }

/**
 * Counts a question to Ask AI, which costs money to answer.
 * @param visitor The address of who asks.
 * @param now The time.
 * @returns How many seconds to wait, or 0 when the question can go through.
 */
export function countQuestion(visitor: string, now = Date.now()) {
  if (now >= asked.startsOver) {
    asked.visitors.clear()
    asked.everyone = 0
    asked.startsOver = now + HOUR
  }

  const count = asked.visitors.get(visitor) ?? 0

  if (count >= LIMITS.visitor || asked.everyone >= LIMITS.everyone) {
    return Math.ceil((asked.startsOver - now) / 1000)
  }

  asked.visitors.set(visitor, count + 1)
  asked.everyone += 1

  return 0
}

/** Turns away whoever asks too much, before the question reaches the model. */
export const chatLimit = {
  middleware: {
    async handle(request: Request, next: () => Promise<Response>) {
      if (request.method !== 'POST' || !decodeURIComponent(new URL(request.url).pathname).includes('/_ai/chat')) {
        return next()
      }

      // Vercel sets this one itself, so a visitor cannot make it up.
      const wait = countQuestion(request.headers.get('x-real-ip') ?? 'unknown')

      return wait === 0
        ? next()
        : new Response('Too many questions. Try again in an hour.', { headers: { 'Retry-After': String(wait) }, status: 429 })
    },
  },
  name: 'notform:chat-limit',
}
