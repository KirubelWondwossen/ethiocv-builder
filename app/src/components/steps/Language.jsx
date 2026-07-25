import SectionHeader from "../ui/SectionHeader";
import LabelInput from "../ui/LabelInput";

function Language({ field }) {
  return (
    <div className="flex flex-col gap-3 w-full">
      <SectionHeader className="text-start">Languages</SectionHeader>
      <LabelInput label="Language" {...field("language.name")} />
      <div className="flex flex-col sm:flex-row gap-3">
        <LabelInput label="Speaking" select {...field("language.speaking")}>
          <option value="" disabled>
            Speaking level
          </option>
          <option value="Basic">Basic</option>
          <option value="Fluent">Fluent</option>
          <option value="Native">Native</option>
        </LabelInput>
        <LabelInput label="Reading" select {...field("language.reading")}>
          <option value="" disabled>
            Reading level
          </option>
          <option value="Basic">Basic</option>
          <option value="Fluent">Fluent</option>
          <option value="Native">Native</option>
        </LabelInput>
        <LabelInput label="Writing" select {...field("language.writing")}>
          <option value="" disabled>
            Writing level
          </option>
          <option value="Basic">Basic</option>
          <option value="Fluent">Fluent</option>
          <option value="Native">Native</option>
        </LabelInput>
      </div>
    </div>
  );
}

export default Language;
