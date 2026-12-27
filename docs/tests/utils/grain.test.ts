import { describe, expect, it } from 'vitest'
import { drawGrain, sowGrain } from '@/utils/grain'

const width = 200
const settled = { arrived: 1, push: 0, x: 0, y: 0 }

/**
 * Creates a square white image with a uniform alpha.
 * @param alpha The alpha value, from 0 to 255.
 * @returns The pixels.
 */
const picture = (alpha: number) => new Uint8ClampedArray(width * width * 4).fill(255)
  .map((value, index) => (index % 4 === 3 ? alpha : value))

describe('grain', () => {
  it('has more specks where the picture is more opaque', () => {
    expect(sowGrain(picture(0)).homes).toHaveLength(0)
    expect(sowGrain(picture(64)).homes.length / width ** 2).toBeCloseTo(0.25, 1)
  })

  it('thins out around the pointer, and comes back', () => {
    const grain = sowGrain(picture(255))
    const target = new Uint32Array(width * width)
    const middle = () => target.filter((value, index) => value && Math.hypot(index % width - 100, Math.floor(index / width) - 100) < 20).length

    drawGrain(grain, target, width, settled)

    const before = middle()

    drawGrain(grain, target, width, { ...settled, push: 1, x: 100, y: 100 })

    expect(middle()).toBeLessThan(before / 3)

    drawGrain(grain, target, width, settled)

    expect(middle()).toBe(before)
  })
})
