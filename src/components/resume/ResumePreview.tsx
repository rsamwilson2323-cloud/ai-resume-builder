import { useResumeStore } from "@/lib/resume-store";
import type { ResumeData, TemplateId } from "@/lib/resume-types";
import { ModernTemplate } from "./templates/Modern";
import { ClassicTemplate } from "./templates/Classic";
import { TechTemplate } from "./templates/Tech";
import { ExecutiveTemplate } from "./templates/Executive";
import { MinimalTemplate } from "./templates/Minimal";
import { CreativeTemplate } from "./templates/Creative";
import { ElegantTemplate } from "./templates/Elegant";
import { CompactTemplate } from "./templates/Compact";
import { ProfessionalTemplate } from "./templates/Professional";
import { NurseTemplate } from "./templates/Nurse";

export const TEMPLATE_MAP: Record<TemplateId, React.FC<{ data: ResumeData }>> = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  tech: TechTemplate,
  executive: ExecutiveTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  elegant: ElegantTemplate,
  compact: CompactTemplate,
  professional: ProfessionalTemplate,
  nurse: NurseTemplate,
};

export function ResumePreview() {
  const { resume, template } = useResumeStore();
  const Tpl = TEMPLATE_MAP[template] ?? ModernTemplate;
  return (
    <div className="flex justify-center">
      <div
        id="resume-print-root"
        className="aspect-[8.5/11] w-full max-w-[8.5in] overflow-hidden rounded-md bg-white p-[0.5in] text-neutral-900 shadow-xl ring-1 ring-black/5"
      >
        <Tpl data={resume} />
      </div>
    </div>
  );
}
