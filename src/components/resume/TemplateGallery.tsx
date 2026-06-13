import { useResumeStore } from "@/lib/resume-store";
import { TEMPLATE_OPTIONS, type TemplateId } from "@/lib/resume-types";
import { TEMPLATE_MAP } from "./ResumePreview";
import { cn } from "@/lib/utils";

export function TemplateGallery() {
  const { resume, template, setTemplate } = useResumeStore();
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {TEMPLATE_OPTIONS.map((opt) => {
        const Tpl = TEMPLATE_MAP[opt.id];
        const active = template === opt.id;
        return (
          <button
            key={opt.id}
            onClick={() => setTemplate(opt.id as TemplateId)}
            className={cn(
              "group flex flex-col gap-2 rounded-lg border bg-card p-2 text-left transition hover:border-primary",
              active ? "border-primary ring-2 ring-primary/40" : "border-border",
            )}
          >
            <div className="relative aspect-[8.5/11] w-full overflow-hidden rounded-sm bg-white ring-1 ring-black/10">
              <div className="absolute left-0 top-0 origin-top-left" style={{ width: "8.5in", height: "11in", transform: "scale(0.2)" }}>
                <div className="h-full w-full p-[0.5in] text-neutral-900">
                  <Tpl data={resume} />
                </div>
              </div>
            </div>
            <div className="px-1">
              <p className="text-sm font-medium">{opt.label}</p>
              <p className="text-xs text-muted-foreground">{opt.blurb}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
