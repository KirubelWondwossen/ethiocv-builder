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

const lastStep = stepLabels.length - 1;

function UserForm({ field, onSubmit, pos, setPos }) {
  return (
    <form onSubmit={onSubmit} className="w-full flex flex-col gap-1">
      <StepProgress pos={pos} />

      {pos === 0 && <PersonalInfo field={field} />}
      {pos === 1 && (
        <>
          <Objective field={field} />
          <Education field={field} />
        </>
      )}
      {pos === 2 && (
        <>
          <Experience field={field} />
          <Skills field={field} />
        </>
      )}
      {pos === 3 && (
        <>
          <Language field={field} />
          <Reference field={field} />
        </>
      )}

      <NextPrevButton pos={pos} setPos={setPos} isLast={pos === lastStep} />
    </form>
  );
}

export default UserForm;
