"use client";

import type { ChangeEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import LabelInput from "@/components/ui/LabelInput";
import useCvStore from "@/store/useCvStore";
import type { LanguageEntry } from "@/schema/cvSchema";
import type { LanguageErrors } from "@/schema/formErrors";

const emptyEntry = {
  name: "",
  speaking: "",
  reading: "",
  writing: "",
};

type FieldChangeEvent = ChangeEvent<
  HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
>;

function Language({ errors = {} }: { errors?: LanguageErrors }) {
  const languages = useCvStore((state) => state.data.languages);
  const addEntry = useCvStore((state) => state.addEntry);
  const updateEntry = useCvStore((state) => state.updateEntry);
  const removeEntry = useCvStore((state) => state.removeEntry);

  const entryErrors = errors.languages ?? [];
  const arrayError = errors.languages?._errors?.[0];

  const bind = (index: number, key: keyof LanguageEntry) => ({
    name: key,
    value: languages[index][key] ?? "",
    onChange: (e: FieldChangeEvent) =>
      updateEntry("languages", index, {
        [key]: e.target.value,
      } as Partial<LanguageEntry>),
    error: entryErrors[index]?.[key]?._errors?.[0],
  });

  return (
    <div className="flex flex-col gap-3 w-full">
      <SectionHeader className="text-start">Languages</SectionHeader>
      {arrayError && (
        <p aria-live="polite" className="text-xs text-red-500">
          {arrayError}
        </p>
      )}

      {languages.map((_, index) => (
        <div
          key={index}
          className="flex flex-col gap-3 border border-gray-200 rounded-xl p-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">
              Language {index + 1}
            </span>
            <button
              type="button"
              aria-label={`Remove language ${index + 1}`}
              onClick={() => removeEntry("languages", index)}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <LabelInput label="Language" {...bind(index, "name")} />

          <div className="flex flex-col sm:flex-row gap-3">
            <LabelInput label="Speaking" select {...bind(index, "speaking")}>
              <option value="" disabled>
                Speaking level
              </option>
              <option value="Basic">Basic</option>
              <option value="Fluent">Fluent</option>
              <option value="Native">Native</option>
            </LabelInput>
            <LabelInput label="Reading" select {...bind(index, "reading")}>
              <option value="" disabled>
                Reading level
              </option>
              <option value="Basic">Basic</option>
              <option value="Fluent">Fluent</option>
              <option value="Native">Native</option>
            </LabelInput>
            <LabelInput label="Writing" select {...bind(index, "writing")}>
              <option value="" disabled>
                Writing level
              </option>
              <option value="Basic">Basic</option>
              <option value="Fluent">Fluent</option>
              <option value="Native">Native</option>
            </LabelInput>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={() =>
          addEntry("languages", {
            ...emptyEntry,
          } as unknown as LanguageEntry)
        }
        className="flex items-center gap-1 self-start text-sm font-medium text-primary-600
        hover:text-primary-700 transition-colors"
      >
        <Plus size={16} />
        <span>Add another language</span>
      </button>
    </div>
  );
}

export default Language;
