import { useState } from "react";
import MainContainer from "../components/layouts/MainContainer";
import MainLayoutNavbar from "../components/layouts/MainLayoutNavbar";
import useCvStore from "../store/useCvStore";
import { setPath } from "../utils/setPath";
import { getPath } from "../utils/getPath";
import UserForm from "../components/features/UserForm";
import TemplatePreview from "../components/features/TemplatePreview";

const initialFormData = {
  personal: {
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    age: "",
    placeOfBirth: "",
    dob: "",
    nationality: "",
    sex: "",
    maritalStatus: "",
  },
  objective: "",
  education: {
    year: "",
    institution: "",
    place: "",
    fieldOfStudy: "",
    certificate: "",
  },
  experience: {
    company: "",
    role: "",
    startDate: "",
    endDate: "",
    description: "",
  },
  skills: { technical: "", soft: "" },
  language: { name: "", speaking: "", reading: "", writing: "" },
  reference: { name: "", relationship: "", contact: "" },
};

function Builder() {
  const [pos, setPos] = useState(0);
  const [formData, setFormData] = useState(initialFormData);
  const templateKey = useCvStore((state) => state.templateKey);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => setPath(prev, name, value));
  };

  const field = (name) => ({
    name,
    value: getPath(formData, name) ?? "",
    onChange: handleChange,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: wire up to payment + PDF generation flow
    console.log("Submitting CV data", formData);
  };

  return (
    <MainContainer>
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="mx-auto w-full px-4 sm:px-4 lg:px-6 py-2">
          <MainLayoutNavbar />
        </div>
      </header>

      <div className="w-full max-w-7xl mx-auto flex flex-col-reverse md:flex-row gap-8 md:gap-10 px-6 md:px-12 lg:px-20 py-8 md:py-12">
        <div className="flex flex-col items-start gap-2 w-full flex-1 min-w-0">
          <UserForm
            onSubmit={handleSubmit}
            pos={pos}
            field={field}
            setPos={setPos}
          />
        </div>

        <TemplatePreview templateKey={templateKey} />
      </div>
    </MainContainer>
  );
}

export default Builder;
