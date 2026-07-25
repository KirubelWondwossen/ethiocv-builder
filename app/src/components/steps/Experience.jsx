import SectionHeader from "../ui/SectionHeader";
import LabelInput from "../ui/LabelInput";

function Experience({ field }) {
  return (
    <div className="flex flex-col gap-3 w-full">
      <SectionHeader className="text-start">Experience</SectionHeader>
      <div className="flex flex-col sm:flex-row gap-3">
        <LabelInput label="Company" {...field("experience.company")} />
        <LabelInput label="Job title / role" {...field("experience.role")} />
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <LabelInput
          label="Start date"
          placeholder="e.g. Jan 2023"
          {...field("experience.startDate")}
        />
        <LabelInput
          label="End date"
          placeholder="e.g. Present"
          {...field("experience.endDate")}
        />
      </div>
      <LabelInput
        label="Description"
        textarea
        rows={5}
        {...field("experience.description")}
      />
    </div>
  );
}

export default Experience;
