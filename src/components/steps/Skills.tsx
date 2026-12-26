"use client";

import SectionHeader from "@/components/ui/SectionHeader";
import LabelInput from "@/components/ui/LabelInput";
import useCvStore from "@/store/useCvStore";
import type { SkillsErrors } from "@/schema/formErrors";

// technical/soft are arrays of strings in the schema. Simplest input for
// this is a comma-separated text field that splits into an array on
// change — a proper tag/chip input would read nicer but is more to build;
// this is the fast version, swap later if you want the chip UI.
function arrayToText(arr: string[] = []) {
  return arr.join(", ");
}
function textToArray(text: string) {
  return text
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function Skills({ errors = {} }: { errors?: SkillsErrors }) {
  const skills = useCvStore((state) => state.data.skills);
  const updateSkills = useCvStore((state) => state.updateSkills);

  return (
    <div className="flex flex-col gap-3 w-full">
      <SectionHeader className="text-start">Skills</SectionHeader>
      <div className="flex flex-col sm:flex-row gap-3">
        <LabelInput
          label="Technical skills"
          placeholder="e.g. Excel, AutoCAD, Data entry"
          name="technical"
          value={arrayToText(skills.technical)}
          onChange={(e) =>
            updateSkills({ technical: textToArray(e.target.value) })
          }
          error={errors.skills?.technical?._errors?.[0]}
        />
        <LabelInput
          label="Soft skills"
          placeholder="e.g. Communication, Teamwork"
          name="soft"
          value={arrayToText(skills.soft)}
          onChange={(e) => updateSkills({ soft: textToArray(e.target.value) })}
          error={errors.skills?.soft?._errors?.[0]}
        />
      </div>
    </div>
  );
}

export default Skills;
