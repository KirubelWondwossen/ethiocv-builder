"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import LabelInput from "@/components/ui/LabelInput";
import useCvStore from "@/store/useCvStore";
import type { SkillsErrors } from "@/schema/formErrors";

// technical/soft are arrays of strings in the schema. Simplest input for
// this is a comma-separated text field: raw text stays in local state while
// typing so trailing commas/spaces are preserved, and converts on blur or
// step change.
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

  const [technicalText, setTechnicalText] = useState(() =>
    arrayToText(skills.technical),
  );
  const [softText, setSoftText] = useState(() => arrayToText(skills.soft));
  const [prevTechnical, setPrevTechnical] = useState(skills.technical);
  const [prevSoft, setPrevSoft] = useState(skills.soft);

  if (prevTechnical !== skills.technical) {
    setPrevTechnical(skills.technical);
    setTechnicalText(arrayToText(skills.technical));
  }

  if (prevSoft !== skills.soft) {
    setPrevSoft(skills.soft);
    setSoftText(arrayToText(skills.soft));
  }

  const technicalRef = useRef(technicalText);
  const softRef = useRef(softText);

  useEffect(() => {
    technicalRef.current = technicalText;
  }, [technicalText]);

  useEffect(() => {
    softRef.current = softText;
  }, [softText]);

  useEffect(() => {
    return () => {
      useCvStore.getState().updateSkills({
        technical: textToArray(technicalRef.current),
        soft: textToArray(softRef.current),
      });
    };
  }, []);

  const commitTechnical = () => {
    const parsed = textToArray(technicalText);
    updateSkills({ technical: parsed });
    setTechnicalText(arrayToText(parsed));
  };

  const commitSoft = () => {
    const parsed = textToArray(softText);
    updateSkills({ soft: parsed });
    setSoftText(arrayToText(parsed));
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      <SectionHeader className="text-start">Skills</SectionHeader>
      <div className="flex flex-col sm:flex-row gap-3">
        <LabelInput
          label="Technical skills"
          placeholder="e.g. Excel, AutoCAD, Data entry"
          name="technical"
          value={technicalText}
          onChange={(e) => setTechnicalText(e.target.value)}
          onBlur={commitTechnical}
          error={errors.skills?.technical?._errors?.[0]}
        />
        <LabelInput
          label="Soft skills"
          placeholder="e.g. Communication, Teamwork"
          name="soft"
          value={softText}
          onChange={(e) => setSoftText(e.target.value)}
          onBlur={commitSoft}
          error={errors.skills?.soft?._errors?.[0]}
        />
      </div>
    </div>
  );
}

export default Skills;
