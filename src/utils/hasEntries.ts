export function hasEntries<T>(
  arr: readonly T[] | null | undefined,
): boolean {
  return Array.isArray(arr) && arr.length > 0;
}
