import SectionHeader from "../ui/SectionHeader";
import LabelInput from "../ui/LabelInput";

function Education({ field }) {
  return (
    <div className="flex flex-col gap-3 w-full">
      <SectionHeader className="text-start">Education</SectionHeader>
      <div className="flex flex-col sm:flex-row gap-3">
        <LabelInput label="Year" {...field("education.year")} />
        <LabelInput label="Institution" {...field("education.institution")} />
        <LabelInput label="Place" {...field("education.place")} />
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <LabelInput
          label="Field of study"
          {...field("education.fieldOfStudy")}
        />
        <LabelInput
          label="Certificate / level"
          {...field("education.certificate")}
        />
      </div>
    </div>
  );
}

export default Education;
