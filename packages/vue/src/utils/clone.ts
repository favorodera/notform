import { klona } from 'klona'
import { toRaw } from 'vue'

/**
 * Deep-copies a value, so the copy shares nothing with the original.
 * @template TValue - Type of the value.
 * @param value The value to copy. A reactive value is unwrapped first.
 * @returns A plain copy.
 */
export function cloneValue<TValue>(value: TValue): TValue {
  return klona(toRaw(value))
}
