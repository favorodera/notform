import type { ValidationIssue } from 'notform'

/**
 * Returns the first validation message.
 * @param errors Validation issues.
 * @returns The first message, or `undefined`.
 */
export function getFirstErrorMessage(errors?: ValidationIssue[]) {
  return errors?.[0]?.message
}
