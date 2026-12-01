import type { ValidationIssue } from 'notform'

/**
 * Get the first error message from a field's validation issues.
 * @param errors The array of validation issues.
 * @returns The first error message, or undefined if there are no errors.
 */
export function getFirstErrorMessage(errors?: ValidationIssue[]) {
  return errors?.[0]?.message
}
