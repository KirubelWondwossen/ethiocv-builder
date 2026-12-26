"use client";

import { stepLabels } from "../../utils/stepLabels";

export function StepProgress({ pos }: { pos: number }) {
  return (
    <div className="w-full flex items-center gap-2 mb-4">
      {stepLabels.map((label, i) => (
        <div key={label} className="flex-1 flex flex-col gap-1.5">
          <div
            className={`h-1.5 rounded-full transition-colors duration-300 ${i <= pos ? "bg-primary-500" : "bg-gray-200"}`}
          />
          <span
            className={`hidden sm:block text-xs font-medium truncate ${i === pos ? "text-primary-600" : "text-gray-400"}`}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
