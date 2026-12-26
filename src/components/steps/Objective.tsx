"use client";

import SectionHeader from "@/components/ui/SectionHeader";
import LabelInput from "@/components/ui/LabelInput";
import useCvStore from "@/store/useCvStore";
import type { ObjectiveErrors } from "@/schema/formErrors";

function Objective({ errors = {} }: { errors?: ObjectiveErrors }) {
  const objective = useCvStore((state) => state.data.objective);
  const setObjective = useCvStore((state) => state.setObjective);

  return (
    <div className="flex flex-col gap-3 w-full">
      <SectionHeader className="text-start">Objective</SectionHeader>
      <LabelInput
        label="Professional summary"
        textarea
        rows={5}
        name="objective"
        value={objective ?? ""}
        onChange={(e) => setObjective(e.target.value)}
        // errors here come from result.error.format() (see UserForm),
        // since this step's schema also includes the education array.
        error={errors.objective?._errors?.[0]}
      />
    </div>
  );
}

export default Objective;
