"use client";

import { ChevronDown, LayoutTemplate } from "lucide-react";
import Logo from "@/components/ui/Logo";
import useCvStore from "@/store/useCvStore";
import type { TemplateKey } from "@/schema/cvSchema";

const templateOptions: Array<{ key: TemplateKey; label: string }> = [
  { key: "classic", label: "Classic" },
  { key: "government", label: "Government" },
  { key: "diaspora", label: "Diaspora" },
];

function MainLayoutNavbar() {
  const templateKey = useCvStore((state) => state.templateKey);
  const setTemplate = useCvStore((state) => state.setTemplate);

  return (
    <nav
      aria-label="Main"
      className="relative flex h-13 w-full items-center justify-between gap-3 rounded-full bg-white px-3 sm:px-4 py-0.5 font-sans shadow-sm"
    >
      <div className="flex items-center gap-2 min-w-0">
        <Logo link="/builder" />
        <span className="hidden sm:block h-5 w-px bg-gray-200 shrink-0" />
        <h2 className="hidden sm:block font-semibold text-gray-800 truncate">
          Builder
        </h2>
      </div>

      <TemplateSelect templateKey={templateKey} onChange={setTemplate} />
    </nav>
  );
}

export function TemplateSelect({
  templateKey,
  onChange,
}: {
  templateKey: TemplateKey;
  onChange: (key: TemplateKey) => void;
}) {
  return (
    <div className="relative w-fit shrink-0">
      <LayoutTemplate
        size={16}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
      />
      <select
        value={templateKey}
        onChange={(e) => onChange(e.target.value as TemplateKey)}
        aria-label="Select CV template"
        className="appearance-none cursor-pointer bg-white border border-gray-300 rounded-full
          pl-9 pr-8 py-1.5 text-sm text-gray-800 shadow-sm
          hover:border-gray-400 focus:outline-none focus:border-primary-500
          focus:ring-2 focus:ring-primary-100 transition-colors duration-200"
      >
        {templateOptions.map((opt) => (
          <option key={opt.key} value={opt.key}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400"
      />
    </div>
  );
}

export default MainLayoutNavbar;
