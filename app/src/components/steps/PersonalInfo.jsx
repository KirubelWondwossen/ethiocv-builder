import SectionHeader from "../ui/SectionHeader";
import LabelInput from "../ui/LabelInput";
import useCvStore from "../../store/useCvStore";

function PersonalInfo({ errors = {} }) {
  const personal = useCvStore((state) => state.data.personal);
  const updatePersonal = useCvStore((state) => state.updatePersonal);

  const bind = (key) => ({
    name: key,
    value: personal[key] ?? "",
    onChange: (e) => updatePersonal({ [key]: e.target.value }),
    error: errors[key]?.[0],
  });

  return (
    <div className="flex flex-col gap-3 w-full">
      <SectionHeader className="text-start">Personal information</SectionHeader>

      <div className="flex flex-col sm:flex-row gap-3">
        <LabelInput label="First name" required {...bind("firstName")} />
        {/* middleName is optional in the schema — no required flag here */}
        <LabelInput label="Middle name" {...bind("middleName")} />
        <LabelInput label="Last name" required {...bind("lastName")} />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <LabelInput label="Email" type="email" required {...bind("email")} />
        <LabelInput
          label="Phone number"
          type="tel"
          required
          {...bind("phone")}
        />
      </div>

      <LabelInput label="Address" required {...bind("address")} />

      <div className="flex flex-col sm:flex-row gap-3">
        <LabelInput label="Age" type="number" {...bind("age")} />
        <LabelInput label="Place of birth" {...bind("placeOfBirth")} />
        <LabelInput
          label="Date of birth"
          type="date"
          {...bind("dateOfBirth")}
        />
      </div>

      <LabelInput label="Nationality" {...bind("nationality")} />

      <div className="flex flex-col sm:flex-row gap-3">
        <LabelInput label="Sex" select {...bind("sex")}>
          <option value="" disabled>
            Choose your sex
          </option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </LabelInput>
        <LabelInput label="Marital status" select {...bind("maritalStatus")}>
          <option value="" disabled>
            Choose your marital status
          </option>
          <option value="Single">Single</option>
          <option value="Married">Married</option>
          <option value="Divorced">Divorced</option>
          <option value="Widowed">Widowed</option>
        </LabelInput>
      </div>
    </div>
  );
}

export default PersonalInfo;
