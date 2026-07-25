import SectionHeader from "../ui/SectionHeader";
import LabelInput from "../ui/LabelInput";

function PersonalInfo({ field }) {
  return (
    <div className="flex flex-col gap-3 w-full">
      <SectionHeader className="text-start">Personal information</SectionHeader>

      <div className="flex flex-col sm:flex-row gap-3">
        <LabelInput
          label="First name"
          required
          {...field("personal.firstName")}
        />
        <LabelInput
          label="Middle name"
          required
          {...field("personal.middleName")}
        />
        <LabelInput
          label="Last name"
          required
          {...field("personal.lastName")}
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <LabelInput
          label="Email"
          type="email"
          required
          {...field("personal.email")}
        />
        <LabelInput
          label="Phone number"
          type="tel"
          required
          {...field("personal.phone")}
        />
      </div>

      <LabelInput label="Address" required {...field("personal.address")} />

      <div className="flex flex-col sm:flex-row gap-3">
        <LabelInput label="Age" type="number" {...field("personal.age")} />
        <LabelInput
          label="Place of birth"
          {...field("personal.placeOfBirth")}
        />
        <LabelInput
          label="Date of birth"
          type="date"
          {...field("personal.dob")}
        />
      </div>

      <LabelInput label="Nationality" {...field("personal.nationality")} />

      <div className="flex flex-col sm:flex-row gap-3">
        <LabelInput label="Sex" select {...field("personal.sex")}>
          <option value="" disabled>
            Choose your sex
          </option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </LabelInput>
        <LabelInput
          label="Marital status"
          select
          {...field("personal.maritalStatus")}
        >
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
