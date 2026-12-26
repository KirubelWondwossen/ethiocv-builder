"use client";

import { useState, type ComponentType } from "react";
import { Eye, EyeOff } from "lucide-react";
import ClassicTemplate from "@/components/templates/ClassicTemplate";
import GovernmentTemplate from "@/components/templates/GovernmentTemplate";
import DiasporaTemplate from "@/components/templates/DiasporaTemplate";
import useCvStore, { useCvHydrated } from "@/store/useCvStore";
import type { CVData, TemplateKey } from "@/schema/cvSchema";

const templateComponents: Record<
  TemplateKey,
  ComponentType<{ data?: CVData }>
> = {
  classic: ClassicTemplate,
  government: GovernmentTemplate,
  diaspora: DiasporaTemplate,
};

const templateLabels: Record<TemplateKey, string> = {
  classic: "Classic",
  government: "Government",
  diaspora: "Diaspora",
};

function TemplatePreview() {
  const hydrated = useCvHydrated();
  const templateKey = useCvStore((state) => state.templateKey);
  const data = useCvStore((state) => state.data);
  const [open, setOpen] = useState(true);

  const Template = templateComponents[templateKey] ?? ClassicTemplate;

  return (
    <div className="w-full md:w-105 lg:w-120 shrink-0 md:sticky md:top-24 md:self-start">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary-100">
            <Eye size={14} className="text-primary-600" />
          </span>
          <span className="text-sm font-semibold text-gray-800">
            Live preview
          </span>
          <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
            {templateLabels[templateKey] ?? "Classic"}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex items-center gap-1 text-xs font-medium text-gray-600 hover:text-primary-600 transition-colors duration-200"
        >
          {open ? (
            <>
              <EyeOff size={14} /> Hide
            </>
          ) : (
            <>
              <Eye size={14} /> Show
            </>
          )}
        </button>
      </div>

      {open && (
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-3 sm:p-4 shadow-sm">
          <div className="rounded-lg overflow-hidden shadow-md max-h-[75vh] overflow-y-auto bg-white">
            {hydrated ? (
              <Template data={data} />
            ) : (
              <div className="p-8 text-center text-sm text-gray-400">
                Loading preview...
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default TemplatePreview;
