import { isBlank } from "./isBlank";

// Joins only the non-empty parts (e.g. contact line: phone/email/address —
// any of which may be blank on a fresh, partially-filled CV).

export function joinNonBlank(parts, separator = " · ") {
  return parts.filter((p) => !isBlank(p)).join(separator);
}
