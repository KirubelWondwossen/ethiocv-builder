import SectionHeader from "../ui/SectionHeader";
import LabelInput from "../ui/LabelInput";

function Reference({ field }) {
  return (
    <div className="flex flex-col gap-3 w-full">
      <SectionHeader className="text-start">Reference</SectionHeader>
      <LabelInput label="Reference name" {...field("reference.name")} />
      <div className="flex flex-col sm:flex-row gap-3">
        <LabelInput
          label="Relationship / title"
          {...field("reference.relationship")}
        />
        <LabelInput label="Contact info" {...field("reference.contact")} />
      </div>
    </div>
  );
}

export default Reference;
