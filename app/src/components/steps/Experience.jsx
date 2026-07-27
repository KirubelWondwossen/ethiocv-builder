import { Plus, Trash2 } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import LabelInput from "../ui/LabelInput";
import useCvStore from "../../store/useCvStore";

const emptyEntry = {
  company: "",
  role: "",
  startDate: "",
  endDate: "",
  description: "",
};

function Experience({ errors = {} }) {
  const experience = useCvStore((state) => state.data.experience);
  const addEntry = useCvStore((state) => state.addEntry);
  const updateEntry = useCvStore((state) => state.updateEntry);
  const removeEntry = useCvStore((state) => state.removeEntry);

  const entryErrors = errors.experience ?? [];

  const bind = (index, key) => ({
    name: key,
    value: experience[index][key] ?? "",
    onChange: (e) =>
      updateEntry("experience", index, { [key]: e.target.value }),
    error: entryErrors[index]?.[key]?._errors?.[0],
  });

  return (
    <div className="flex flex-col gap-3 w-full">
      <SectionHeader className="text-start">Experience</SectionHeader>

      {experience.map((_, index) => (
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
              onClick={() => removeEntry("experience", index)}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <LabelInput label="Company" {...bind(index, "company")} />
            <LabelInput label="Job title / role" {...bind(index, "role")} />
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <LabelInput
              label="Start date"
              placeholder="e.g. Jan 2023"
              {...bind(index, "startDate")}
            />
            <LabelInput
              label="End date"
              placeholder="e.g. Present"
              {...bind(index, "endDate")}
            />
          </div>
          <LabelInput
            label="Description"
            textarea
            rows={5}
            {...bind(index, "description")}
          />
        </div>
      ))}

      <button
        type="button"
        onClick={() => addEntry("experience", { ...emptyEntry })}
        className="flex items-center gap-1 self-start text-sm font-medium text-primary-600
        hover:text-primary-700 transition-colors"
      >
        <Plus size={16} />
        <span>Add another experience entry</span>
      </button>
    </div>
  );
}

export default Experience;
