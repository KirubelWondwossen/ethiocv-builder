"use client";

import type { ChangeEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import LabelInput from "@/components/ui/LabelInput";
import useCvStore from "@/store/useCvStore";
import type { EducationEntry } from "@/schema/cvSchema";
import type { EducationErrors } from "@/schema/formErrors";

const emptyEntry = {
  yearEC: "",
  institution: "",
  place: "",
  field: "",
  certificate: "",
};

type FieldChangeEvent = ChangeEvent<
  HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
>;

function Education({ errors = {} }: { errors?: EducationErrors }) {
  const education = useCvStore((state) => state.data.education);
  const addEntry = useCvStore((state) => state.addEntry);
  const updateEntry = useCvStore((state) => state.updateEntry);
  const removeEntry = useCvStore((state) => state.removeEntry);

  // errors.education comes from result.error.format() at the UserForm level
  // (see note below) — an array aligned with `education`, one entry per item.
  const entryErrors = errors.education ?? [];
  const arrayError = errors.education?._errors?.[0];

  const bind = (index: number, key: keyof EducationEntry) => ({
    name: key,
    value: education[index][key] ?? "",
    onChange: (e: FieldChangeEvent) =>
      updateEntry("education", index, {
        [key]: e.target.value,
      } as Partial<EducationEntry>),
    error: entryErrors[index]?.[key]?._errors?.[0],
  });

  return (
    <div className="flex flex-col gap-3 w-full">
      <SectionHeader className="text-start">Education</SectionHeader>
      {arrayError && (
        <p aria-live="polite" className="text-xs text-red-500">
          {arrayError}
        </p>
      )}

      {education.map((_, index) => (
        <div
          key={index}
          className="flex flex-col gap-3 border border-gray-200 rounded-xl p-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">
              Entry {index + 1}
            </span>
            <button
              type="button"
              aria-label={`Remove education entry ${index + 1}`}
              onClick={() => removeEntry("education", index)}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <LabelInput label="Year (E.C.)" {...bind(index, "yearEC")} />
            <LabelInput label="Institution" {...bind(index, "institution")} />
            <LabelInput label="Place" {...bind(index, "place")} />
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <LabelInput label="Field of study" {...bind(index, "field")} />
            <LabelInput
              label="Certificate / level"
              {...bind(index, "certificate")}
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={() => addEntry("education", { ...emptyEntry })}
        className="flex items-center gap-1 self-start text-sm font-medium text-primary-600
        hover:text-primary-700 transition-colors"
      >
        <Plus size={16} />
        <span>Add another education entry</span>
      </button>
    </div>
  );
}

export default Education;
