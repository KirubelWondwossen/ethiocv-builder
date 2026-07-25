import SectionHeader from "../ui/SectionHeader";
import LabelInput from "../ui/LabelInput";

function Skills({ field }) {
  return (
    <div className="flex flex-col gap-3 w-full">
      <SectionHeader className="text-start">Skills</SectionHeader>
      <div className="flex flex-col sm:flex-row gap-3">
        <LabelInput
          label="Technical skills"
          placeholder="e.g. Excel, AutoCAD, Data entry"
          {...field("skills.technical")}
        />
        <LabelInput
          label="Soft skills"
          placeholder="e.g. Communication, Teamwork"
          {...field("skills.soft")}
        />
      </div>
    </div>
  );
}

export default Skills;
