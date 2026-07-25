import SectionHeader from "../ui/SectionHeader";
import LabelInput from "../ui/LabelInput";

function Objective({ field }) {
  return (
    <div className="flex flex-col gap-3 w-full">
      <SectionHeader className="text-start">Objective</SectionHeader>
      <LabelInput
        label="Professional summary"
        textarea
        rows={5}
        {...field("objective")}
      />
    </div>
  );
}

export default Objective;
