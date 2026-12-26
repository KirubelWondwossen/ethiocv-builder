import type { ReactNode } from "react";

// Muted placeholder line shown in place of a section's content when there's
// nothing to show yet — keeps the live preview's structure visible while
// the user is still filling out the form, instead of a jarring blank gap.
export function EmptyNote({ children }: { children: ReactNode }) {
  return <p className="text-gray-400 italic">{children}</p>;
}
