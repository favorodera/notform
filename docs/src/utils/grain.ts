/** The specks of a drawing: `homes` holds their pixel indexes, `colours` their packed ABGR colours without alpha. */
export type Grain = { colours: Uint32Array, homes: Uint32Array }

/** Animation state: progress of the entrance and strength of the pointer effect, both from 0 to 1, and the pointer position. */
export type GrainState = { arrived: number, push: number, x: number, y: number }

/** Radius of the pointer effect in pixels. Reduced for small drawings, so the shape stays recognisable. */
const REACH = 110

/** Alpha of a speck at rest, from 0 to 255. */
const REST = 160

/**
 * Draws one frame of the grain.
 * @param grain The specks.
 * @param grain.colours The packed colours.
 * @param grain.homes The pixel indexes.
 * @param target The pixels of the canvas, packed as 32-bit integers.
 * @param width The width of the canvas.
 * @param state The animation state.
 * @param state.arrived The progress of the entrance.
 * @param state.push The strength of the pointer effect.
 * @param state.x The horizontal pointer position.
 * @param state.y The vertical pointer position.
 */
export function drawGrain({ colours, homes }: Grain, target: Uint32Array, width: number, { arrived, push, x, y }: GrainState) {
  const height = target.length / width
  const reach = Math.min(REACH, height * 0.75)

  target.fill(0)

  // Performance: runs for every speck on every frame.
  // eslint-disable-next-line unicorn/no-for-loop
  for (let index = 0; index < homes.length; index++) {
    const home = homes[index]
    let top = Math.trunc(home / width)
    let left = home - top * width
    let alpha = REST

    if (arrived < 1) {
      const chance = pick(home + 1)
      const done = Math.min(1, Math.max(0, arrived * 1.7 - chance * 0.7))
      const rest = 1 - done
      const away = rest * rest * rest

      left += (pick(home + 2) - 0.5) * 220 * away
      top += (pick(home + 3) - 0.5) * 220 * away
      alpha *= done
    }

    if (push > 0) {
      const across = left - x
      const down = top - y
      const squared = across * across + down * down

      if (squared < reach * reach) {
        // Lens effect: specks move outwards and keep their relative order.
        const force = (1 - Math.sqrt(squared) / reach) ** 2 * push

        left += across * force * 1.6
        top += down * force * 1.6
        alpha += (255 - alpha) * Math.min(1, force * 3)
      }
    }

    left = Math.trunc(left + 0.5)
    top = Math.trunc(top + 0.5)

    if (left >= 0 && left < width && top >= 0 && top < height) {
      target[top * width + left] = colours[index] | (alpha << 24)
    }
  }
}

/**
 * Samples specks from an image. The alpha of a pixel is the probability that it becomes a speck.
 * @param pixels The image as RGBA values.
 * @returns The specks.
 */
export function sowGrain(pixels: Uint8ClampedArray): Grain {
  const colours: number[] = []
  const homes: number[] = []

  for (let index = 0; index < pixels.length / 4; index++) {
    const at = index * 4

    if (!(pick(index) * 255 < pixels[at + 3])) {
      continue
    }

    colours.push(pixels[at] | (pixels[at + 1] << 8) | (pixels[at + 2] << 16))
    homes.push(index)
  }

  return { colours: Uint32Array.from(colours), homes: Uint32Array.from(homes) }
}

/**
 * Deterministic pseudo-random number, so a repainted drawing keeps the same grain.
 * @param seed An integer.
 * @returns A number from 0 to 1.
 */
function pick(seed: number) {
  let value = Math.imul(seed ^ 0x9E_37_79_B9, 0x85_EB_CA_6B)

  value = Math.imul(value ^ (value >>> 13), 0xC2_B2_AE_35)

  return ((value ^ (value >>> 16)) >>> 0) / 2 ** 32
}
