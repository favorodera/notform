import { describe, expect, it } from 'vitest'
import { countQuestion } from '@/server/chat-limit'

const HOUR = 60 * 60 * 1000

function ask(visitor: string, times: number, now: number) {
  return Array.from({ length: times }, () => countQuestion(visitor, now)).filter((wait) => wait === 0).length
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
})
