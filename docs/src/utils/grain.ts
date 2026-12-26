/** Every speck of a drawing: the pixel it belongs to, and its colour as the canvas stores it, without the alpha. */
export type Grain = { colours: Uint32Array, homes: Uint32Array }

/** Where the drawing is: how much of it has arrived, and how hard the pointer pushes, both from 0 to 1. */
export type GrainState = { arrived: number, push: number, x: number, y: number }

/** How far around the pointer the specks move, in pixels. Less in a small drawing, so its shape stays readable. */
const REACH = 110

/** How bright a speck is when nothing touches it, up to 255. */
const REST = 160

/**
 * Draws the specks: at home, on their way there, or pushed aside by the pointer.
 * @param grain The specks.
 * @param grain.colours Their colours.
 * @param grain.homes The pixels they belong to.
 * @param target The pixels to draw on, one number each.
 * @param width The width of the drawing.
 * @param state Where the drawing is.
 * @param state.arrived How much of it has arrived.
 * @param state.push How hard the pointer pushes.
 * @param state.x Where the pointer is, from the left.
 * @param state.y Where the pointer is, from the top.
 */
export function drawGrain({ colours, homes }: Grain, target: Uint32Array, width: number, { arrived, push, x, y }: GrainState) {
  const height = target.length / width
  const reach = Math.min(REACH, height * 0.75)

  target.fill(0)

  // An indexed loop, because this runs for every speck on every frame.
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
        // Like a lens: the specks move out towards a ring, and never past each other.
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
 * Turns a picture into specks. The more opaque a pixel, the bigger the chance that it gets one.
 * @param pixels The picture, four numbers a pixel.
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
 * The same number from 0 to 1 for the same input, so a drawing keeps its grain when it is made again.
 * @param seed Any whole number.
 * @returns The number.
 */
function pick(seed: number) {
  let value = Math.imul(seed ^ 0x9E_37_79_B9, 0x85_EB_CA_6B)

  value = Math.imul(value ^ (value >>> 13), 0xC2_B2_AE_35)

  return ((value ^ (value >>> 16)) >>> 0) / 2 ** 32
}
