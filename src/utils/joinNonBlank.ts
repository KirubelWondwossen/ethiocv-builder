import { isBlank } from "./isBlank";

// Joins only the non-empty parts (e.g. contact line: phone/email/address —
// any of which may be blank on a fresh, partially-filled CV).

type JoinPart = string | number | null | undefined;

export function joinNonBlank(parts: readonly JoinPart[], separator = " · "): string {
  return parts.filter((p) => !isBlank(p)).join(separator);
}
