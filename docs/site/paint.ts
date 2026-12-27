import type { Paint } from '@/composables/use-grain'
import type { Feature } from './landing/features'

/** Path of the logo in a 32 × 32 coordinate space. Matches `site/mark.vue`. */
const MARK = 'M0 0h32v32H20V12H0zM0 18h14v14H0z'

type MarkOptions = {
  colour: string

  left: number

  /** Density at the top right and at the bottom left, from 0 to 1. */
  light: [ from: number, to: number ]
  size: number
  top: number
}

/**
 * Draws the logo with a gradient from the top right. A separate layer keeps the gradient from affecting the rest of the canvas.
 * @param context The canvas.
 * @param options Colour, density, size and position.
 */
function addMark(context: CanvasRenderingContext2D, options: MarkOptions) {
  const { colour, left, light: density, size, top } = options
  const layer = new OffscreenCanvas(Math.ceil(size), Math.ceil(size)).getContext('2d')

  if (!layer) {
    return
  }

  const light = layer.createLinearGradient(size, 0, size * 0.1, size)

  layer.save()
  layer.scale(size / 32, size / 32)
  layer.fillStyle = colour
  // eslint-disable-next-line unicorn/no-array-fill-with-reference-type -- a canvas, not an array
  layer.fill(new Path2D(MARK))
  layer.restore()
  light.addColorStop(0, `rgb(0 0 0 / ${density[0]})`)
  light.addColorStop(1, `rgb(0 0 0 / ${density[1]})`)
  layer.globalCompositeOperation = 'destination-in'
  layer.fillStyle = light
  layer.fillRect(0, 0, size, size)
  context.drawImage(layer.canvas, left, top)
}

/**
 * Paints the hero background: a sparse field of grain with the logo in the centre, thinned out behind the text.
 * @param context The canvas.
 * @param size The size of the canvas.
 * @param size.height The height in pixels.
 * @param size.width The width in pixels.
 * @param token Returns the value of a theme token.
 */
export const paintHero: Paint = (context, { height, width }, token) => {
  const size = Math.min(height * 0.9, width * 1.6)
  const field = context.createRadialGradient(width / 2, height / 2, size * 0.3, width / 2, height / 2, Math.max(width, height) * 0.62)

  context.fillStyle = token('--foreground')
  context.globalAlpha = 0.07
  context.fillRect(0, 0, width, height)
  context.globalAlpha = 1
  field.addColorStop(0, 'rgb(0 0 0 / 0.15)')
  field.addColorStop(1, 'rgb(0 0 0 / 1)')
  context.globalCompositeOperation = 'destination-in'
  context.fillStyle = field
  context.fillRect(0, 0, width, height)
  context.globalCompositeOperation = 'source-over'
  addMark(context, { colour: token('--foreground'), left: (width - size) / 2, light: [ 0.92, 0.18 ], size, top: (height - size) / 2 })

  // Reduces the density behind the text with a gradual falloff, so the logo stays recognisable.
  context.globalCompositeOperation = 'destination-out'
  context.translate(width / 2, height / 2)
  context.scale(Math.min(width * 1.3, 560), height * 0.5)

  const hush = context.createRadialGradient(0, 0, 0, 0, 0, 1)

  hush.addColorStop(0.45, 'rgb(0 0 0 / 0.93)')
  hush.addColorStop(0.75, 'rgb(0 0 0 / 0.6)')
  hush.addColorStop(1, 'rgb(0 0 0 / 0)')
  context.fillStyle = hush
  context.fillRect(-1, -1, 2, 2)
}

/**
 * Paints the illustration of a feature.
 * @param lines The strokes, in a 120 × 40 coordinate space.
 * @returns The paint function.
 */
export const paintLines = (lines: Feature['lines']): Paint => (context, { height, width }, token) => {
  const scale = Math.min(width / 120, height / 40)
  const ends = context.createLinearGradient(0, 0, 120 * scale, 0)

  context.save()
  context.scale(scale, scale)
  context.lineWidth = 4.5

  for (const { d, isQuiet, tone = 'foreground' } of lines) {
    context.globalAlpha = isQuiet ? 0.28 : 0.85
    context.strokeStyle = token(`--${tone}`)
    context.stroke(new Path2D(d))
  }

  context.restore()

  // Fades out both ends.
  ends.addColorStop(0, 'rgb(0 0 0 / 0)')
  ends.addColorStop(0.3, 'rgb(0 0 0 / 1)')
  ends.addColorStop(0.7, 'rgb(0 0 0 / 1)')
  ends.addColorStop(1, 'rgb(0 0 0 / 0)')
  context.globalCompositeOperation = 'destination-in'
  context.fillStyle = ends
  context.fillRect(0, 0, width, height)
}

/**
 * Paints a word at the largest size that fits, aligned to the bottom, with a gradient from the top right.
 * @param word The word.
 * @param align The horizontal alignment.
 * @returns The paint function.
 */
export const paintWord = (word: string, align: 'center' | 'right' = 'center'): Paint => (context, { height, width }, token) => {
  const setSize = (size: number) => {
    context.font = `600 ${size}px ${token('--font-sans')}`
    context.letterSpacing = `${size * -0.05}px`
  }

  setSize(100)

  const { actualBoundingBoxAscent: ascent, actualBoundingBoxLeft: before, actualBoundingBoxRight: after } = context.measureText(word)
  const size = Math.min(height * 0.8 / ascent, width * 0.9 / (before + after)) * 100
  const inked = (before + after) * size / 100
  const left = align === 'right' ? width - inked : (width - inked) / 2
  const light = context.createLinearGradient(left + inked, height * 0.1, left + inked * 0.2, height)

  setSize(size)
  context.fillStyle = token('--foreground')
  context.fillText(word, left + before * size / 100, height * 0.94)
  light.addColorStop(0, 'rgb(0 0 0 / 0.92)')
  light.addColorStop(1, 'rgb(0 0 0 / 0.3)')
  context.globalCompositeOperation = 'destination-in'
  context.fillStyle = light
  context.fillRect(0, 0, width, height)
}

/** Crops of the logo. `size` and `top` are relative to the height of the cover, `left` to its width. */
const crops = [
  { left: 0.42, size: 1.5, top: -0.14 },
  { left: 0.3, size: 2.1, top: -0.8 },
  { left: 0.5, size: 1.16, top: 0.16 },
]

/**
 * Paints the cover of a blog post: a cropped logo whose colour and crop are derived from the title.
 * @param title The title of the post.
 * @returns The paint function.
 */
export const paintCover = (title: string): Paint => (context, { height, width }, token) => {
  const seed = Array.from(title, (letter) => letter.codePointAt(0) ?? 0).reduce((sum, code) => sum + code, 0)
  const colour = token(`--${[ 'info', 'success', 'warning' ][seed % 3]}`)
  const { left, size, top } = crops[Math.floor(seed / 3) % 3]

  context.fillStyle = colour
  context.globalAlpha = 0.05
  context.fillRect(0, 0, width, height)
  context.globalAlpha = 1
  addMark(context, { colour, left: width * left, light: [ 0.85, 0.12 ], size: height * size, top: height * top })
}
