import { describe, expect, it, vi } from 'vitest'
import { chatLimit, countQuestion } from '@/server/chat-limit'

const HOUR = 60 * 60 * 1000

function ask(visitor: string, times: number, now: number) {
  return Array.from({ length: times }, () => countQuestion(visitor, now)).filter((wait) => wait === 0).length
}

function send(length: number, next: () => Promise<Response>) {
  const request = new Request('https://site.test/_ai/chat', { body: 'a'.repeat(length), method: 'POST' })

  return chatLimit.middleware.handle(request, next)
}

describe('countQuestion', () => {
  it('limits a visitor without stopping the others, for an hour', () => {
    expect(ask('a', 25, HOUR)).toBe(20)
    expect(countQuestion('a', HOUR * 1.5)).toBe(1800)
    expect(ask('b', 1, HOUR * 1.5)).toBe(1)
    expect(ask('a', 1, HOUR * 2)).toBe(1)
  })

  it('limits everyone together', () => {
    const answered = Array.from({ length: 40 }, (_, index) => ask(`visitor ${index}`, 10, HOUR * 5))

    expect(answered.reduce((sum, count) => sum + count, 0)).toBe(300)
  })

  it('counts the addresses of one IPv6 network together', () => {
    expect(ask('2001:db8:1:2:a::1', 20, HOUR * 10)).toBe(20)
    expect(ask('2001:db8:1:2:b:c:d:e', 1, HOUR * 10)).toBe(0)
    expect(ask('2001:db8:1:3::1', 20, HOUR * 10)).toBe(20)
    expect(ask('2001:db8::1', 20, HOUR * 10)).toBe(20)
    expect(ask('2001:db8:0:0:9::1', 1, HOUR * 10)).toBe(0)
  })
})

describe('chatLimit', () => {
  it('rejects a request that is too long before it reaches the model', async () => {
    const next = vi.fn(async () => new Response('answer'))

    const rejected = await send(200_001, next)

    expect(rejected.status).toBe(413)
    expect(next).not.toHaveBeenCalled()

    const accepted = await send(200_000, next)

    expect(accepted.status).toBe(200)
  })
})
