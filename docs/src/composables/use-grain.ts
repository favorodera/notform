import { onBeforeUnmount, onMounted, type ShallowRef } from 'vue'
import { drawGrain, type Grain, type GrainState, sowGrain } from '@/utils/grain'

/**
 * Paints the picture that the grain is made from. Opaque means dense.
 * @param context The canvas, measured in CSS pixels.
 * @param size The size of the canvas.
 * @param token Reads a colour of the theme, like `--foreground`.
 */
export type Paint = (context: CanvasRenderingContext2D, size: { height: number, width: number }, token: (name: string) => string) => void

type GrainOptions = {
  /** Only gathers, and then stays as it is. */
  ignoresPointer?: boolean

  paint: Paint
}

/**
 * Turns a canvas into a drawing in grain, which gathers when it comes into view and gives way to the mouse or a finger.
 * @param canvas The canvas.
 * @param options Reads what to draw, and what it answers to.
 */
export function useGrain(canvas: Readonly<ShallowRef<HTMLCanvasElement | null>>, options: () => GrainOptions) {
  let stop: (() => void) | undefined

  onMounted(() => {
    const context = canvas.value?.getContext('2d', { willReadFrequently: true })

    if (context && canvas.value) {
      stop = animate(canvas.value, context, options())
    }
  })

  onBeforeUnmount(() => stop?.())
}

/**
 * Keeps one drawing on the screen, until it is stopped.
 * @param element The canvas.
 * @param context Its context.
 * @param options What to draw, and what it answers to.
 * @param options.ignoresPointer Whether it leaves the pointer alone.
 * @param options.paint Paints the picture.
 * @returns Stops it.
 */
function animate(element: HTMLCanvasElement, context: CanvasRenderingContext2D, { ignoresPointer, paint }: GrainOptions) {
  const isStill = matchMedia('(prefers-reduced-motion: reduce)').matches
  const state: GrainState = { arrived: isStill ? 1 : 0, push: 0, x: 0, y: 0 }
  const pointer = { isNear: false, x: 0, y: 0 }
  const listeners = new AbortController()
  let grain: Grain | undefined
  let image: ImageData | undefined
  let isSeen = isStill
  let frame = 0
  let last = 0

  function draw() {
    if (!(grain && image)) {
      return
    }

    const { buffer, byteLength, byteOffset } = image.data

    drawGrain(grain, new Uint32Array(buffer, byteOffset, byteLength / 4), image.width, state)
    context.putImageData(image, 0, 0)
  }

  function step(now: number) {
    const passed = Math.min(50, now - last)
    const ease = 1 - 0.86 ** (passed / 16)

    last = now
    state.arrived = Math.min(1, state.arrived + passed / 700)
    state.push += ((pointer.isNear ? 1 : 0) - state.push) * ease
    state.x += (pointer.x - state.x) * ease
    state.y += (pointer.y - state.y) * ease

    const isSettled = !pointer.isNear && state.push < 0.01

    if (isSettled) {
      state.push = 0
    }

    draw()

    const isMoving = state.push < 0.99 || Math.hypot(pointer.x - state.x, pointer.y - state.y) > 0.3

    // Nothing left to move, so nothing runs until the pointer does.
    frame = state.arrived < 1 || (!isSettled && isMoving) ? requestAnimationFrame(step) : 0
  }

  function wake() {
    if (frame || !isSeen) {
      return
    }

    last = performance.now()
    frame = requestAnimationFrame(step)
  }

  function make() {
    const { height, width } = element.getBoundingClientRect()

    if (width < 1 || height < 1) {
      return
    }

    element.width = Math.round(width)
    element.height = Math.round(height)

    const styles = getComputedStyle(element)

    paint(context, { height, width }, (name) => styles.getPropertyValue(name))
    image = context.getImageData(0, 0, element.width, element.height)
    grain = sowGrain(image.data)
    draw()
  }

  function follow({ clientX, clientY }: { clientX: number, clientY: number }) {
    const box = element.getBoundingClientRect()
    const wasNear = pointer.isNear

    pointer.x = clientX - box.left
    pointer.y = clientY - box.top
    pointer.isNear = pointer.x > 0 && pointer.y > 0 && pointer.x < box.width && pointer.y < box.height

    if (pointer.isNear && state.push === 0) {
      state.x = pointer.x
      state.y = pointer.y
    }

    if (wasNear || pointer.isNear) {
      wake()
    }
  }

  function leave() {
    if (!pointer.isNear) {
      return
    }

    pointer.isNear = false
    wake()
  }

  // The text beside it has waited, see `with-grain` in the styles.
  function bringText() {
    const scene = element.closest('.with-grain')

    if (!scene) {
      return
    }

    const wait = Number(getComputedStyle(scene).getPropertyValue('--wait'))
    const animations = scene.getAnimations({ subtree: true })

    for (const animation of animations) {
      animation.currentTime = Math.max(Number(animation.currentTime), wait)
    }
  }

  const resize = new ResizeObserver(make)
  const theme = new MutationObserver(make)
  const view = new IntersectionObserver((entries) => {
    if (entries.every(({ isIntersecting }) => !isIntersecting)) {
      return
    }

    isSeen = true
    view.disconnect()
    bringText()
    wake()
  }, { threshold: 0.3 })

  resize.observe(element)

  // A drawing of a word needs its font.
  if (document.fonts.status === 'loading') {
    void document.fonts.ready.then(() => !listeners.signal.aborted && make())
  }

  theme.observe(document.documentElement, { attributeFilter: [ 'class' ] })

  if (!isStill) {
    view.observe(element)
  }

  if (!isStill && !ignoresPointer) {
    const options = { passive: true, signal: listeners.signal }

    // On the window, because text lies over the drawing. A finger that scrolls ends the pointer events, but not the touch ones.
    addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'touch') {
        follow(event)
      }
    }, options)
    addEventListener('touchstart', ({ touches }) => follow(touches[0]), options)
    addEventListener('touchmove', ({ touches }) => follow(touches[0]), options)
    addEventListener('touchend', leave, options)
    addEventListener('touchcancel', leave, options)
    document.documentElement.addEventListener('pointerleave', leave, options)
  }

  return () => {
    resize.disconnect()
    theme.disconnect()
    view.disconnect()
    listeners.abort()
    cancelAnimationFrame(frame)
  }
}
