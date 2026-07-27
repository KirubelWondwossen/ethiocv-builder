import { useState } from "react";
import { StepProgress } from "../ui/StepProgress";
import NextPrevButton from "../ui/NextPrevButton";
import { stepLabels } from "../../utils/stepLabels";

import PersonalInfo from "../steps/PersonalInfo";
import Objective from "../steps/Objective";
import Education from "../steps/Education";
import Experience from "../steps/Experience";
import Skills from "../steps/Skills";
import Language from "../steps/Language";
import Reference from "../steps/Reference";
import useCvStore from "../../store/useCvStore";
import { stepSchemas, getStepData } from "../../schema/stepSchemas";
const lastStep = stepLabels.length - 1;

function UserForm({ onSubmit, pos, setPos }) {
  const data = useCvStore((state) => state.data);
  const [attempted, setAttempted] = useState(false);

  const currentSchema = stepSchemas[pos];
  const currentData = getStepData(pos, data);
  const result = currentSchema.safeParse(currentData);
  const fieldErrors =
    attempted && !result.success ? result.error.flatten().fieldErrors : {};

  const handleNext = () => {
    if (result.success) {
      setAttempted(false);
      setPos((p) => p + 1);
    } else {
      setAttempted(true);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (result.success) {
      setAttempted(false);
      onSubmit?.(e);
    } else {
      setAttempted(true);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-1">
      <StepProgress pos={pos} />

      {pos === 0 && <PersonalInfo errors={fieldErrors} />}
      {pos === 1 && (
        <>
          <Objective errors={fieldErrors} />
          <Education errors={fieldErrors} />
        </>
      )}
      {pos === 2 && (
        <>
          <Experience errors={fieldErrors} />
          <Skills errors={fieldErrors} />
        </>
      )}
      {pos === 3 && (
        <>
          <Language errors={fieldErrors} />
          <Reference errors={fieldErrors} />
        </>
      )}

      <NextPrevButton
        pos={pos}
        setPos={setPos}
        onNext={handleNext}
        isLast={pos === lastStep}
      />
    </form>
  );
}

export default UserForm;
