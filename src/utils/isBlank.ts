// Shared across all three templates so "what counts as empty" and how it's
// displayed stays consistent, rather than each template deciding on its own.

export function isBlank(value: unknown): boolean {
  return value === undefined || value === null || value === "";
}
