import ClassicTemplate from "../templates/ClassicTemplate";
import GovernmentTemplate from "../templates/GovernmentTemplate";
import DiasporaTemplate from "../templates/DiasporaTemplate";

const templateComponents = {
  classic: ClassicTemplate,
  government: GovernmentTemplate,
  diaspora: DiasporaTemplate,
};

function TemplatePreview({ templateKey }) {
  const Template = templateComponents[templateKey] ?? ClassicTemplate;

  return (
    <div className="w-full md:w-105 lg:w-120 shrink-0 md:sticky md:top-24 md:self-start">
      <Template />
    </div>
  );
}

export default TemplatePreview;
