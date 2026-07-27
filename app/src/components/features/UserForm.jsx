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
  // Only show errors after the user has tried to advance at least once.
  const [attempted, setAttempted] = useState(false);

  const currentSchema = stepSchemas[pos];
  const currentData = getStepData(pos, data);
  const result = currentSchema.safeParse(currentData);

  // Step 0 (Personal) is all scalar fields — flatten() gives a simple
  // { fieldName: [messages] } shape, which is all PersonalInfo needs.
  //
  // Steps 1–3 contain array fields (education/experience/languages/
  // references) — flatten() can't express per-entry errors for those,
  // so we use format() instead, which nests errors per array index
  // (e.g. errors.education[0].institution._errors[0]).
  const fieldErrors = (() => {
    if (!attempted || result.success) return {};
    return pos === 0
      ? result.error.flatten().fieldErrors
      : result.error.format();
  })();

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
