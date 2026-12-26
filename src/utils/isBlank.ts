// Shared across all three templates so "what counts as empty" and how it's
// displayed stays consistent, rather than each template deciding on its own.

export function isBlank(value: unknown): boolean {
  if (value === undefined || value === null) return true;
  if (typeof value === "string") return value.trim() === "";
  return false;
}
