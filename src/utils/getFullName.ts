import type { Personal } from "@/schema/cvSchema";

// Helper used anywhere the full display name is needed (templates, PDF, etc.)
// so there's one place that defines name ordering, not several.
export const getFullName = (
  personal: Pick<Personal, "firstName" | "middleName" | "lastName">,
): string =>
  [personal.firstName, personal.middleName, personal.lastName]
    .filter(Boolean)
    .join(" ");
