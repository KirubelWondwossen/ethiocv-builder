import { Plus, Trash2 } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import LabelInput from "../ui/LabelInput";
import useCvStore from "../../store/useCvStore";

const emptyEntry = {
  name: "",
  relationship: "",
  contact: "",
};

function Reference({ errors = {} }) {
  const references = useCvStore((state) => state.data.references);
  const addEntry = useCvStore((state) => state.addEntry);
  const updateEntry = useCvStore((state) => state.updateEntry);
  const removeEntry = useCvStore((state) => state.removeEntry);

  const entryErrors = errors.references ?? [];

  const bind = (index, key) => ({
    name: key,
    value: references[index][key] ?? "",
    onChange: (e) =>
      updateEntry("references", index, { [key]: e.target.value }),
    error: entryErrors[index]?.[key]?._errors?.[0],
  });

  return (
    <div className="flex flex-col gap-3 w-full">
      <SectionHeader className="text-start">Reference</SectionHeader>

      {references.map((_, index) => (
        <div
          key={index}
          className="flex flex-col gap-3 border border-gray-200 rounded-xl p-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">
              Reference {index + 1}
            </span>
            <button
              type="button"
              onClick={() => removeEntry("references", index)}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <LabelInput label="Reference name" {...bind(index, "name")} />

          <div className="flex flex-col sm:flex-row gap-3">
            <LabelInput
              label="Relationship / title"
              {...bind(index, "relationship")}
            />
            <LabelInput label="Contact info" {...bind(index, "contact")} />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={() => addEntry("references", { ...emptyEntry })}
        className="flex items-center gap-1 self-start text-sm font-medium text-primary-600
        hover:text-primary-700 transition-colors"
      >
        <Plus size={16} />
        <span>Add another reference</span>
      </button>
    </div>
  );
}

export default Reference;
