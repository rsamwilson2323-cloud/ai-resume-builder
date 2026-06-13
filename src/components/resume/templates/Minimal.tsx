import type { ResumeData } from "@/lib/resume-types";

export function MinimalTemplate({ data }: { data: ResumeData }) {
  const { profile, summary, work, education, hardSkills, softSkills, certifications } = data;
  return (
    <div className="font-sans text-[11pt] leading-relaxed text-neutral-900">
      <header className="mb-6">
        <h1 className="text-[28pt] font-light tracking-tight">{profile.name || "Your Name"}</h1>
        <p className="text-[11pt] uppercase tracking-[0.25em] text-neutral-500">{profile.title}</p>
        <p className="mt-2 text-[9.5pt] text-neutral-600">{[profile.email, profile.phone, profile.location, profile.linkedin].filter(Boolean).join("  ·  ")}</p>
      </header>
      {summary && <Sec title="About"><p>{summary}</p></Sec>}
      {work.length > 0 && (
        <Sec title="Experience">
          <div className="space-y-4">
            {work.map((w)=>(
              <div key={w.id} className="grid grid-cols-[1fr_3fr] gap-4">
                <div className="text-[9.5pt] text-neutral-500"><p>{[w.startDate,w.endDate].filter(Boolean).join(" – ")}</p><p>{w.location}</p></div>
                <div><p className="font-medium">{w.role} · <span className="text-neutral-600">{w.company}</span></p><ul className="mt-1 list-disc space-y-0.5 pl-4">{w.bullets.filter(Boolean).map((b,i)=><li key={i}>{b}</li>)}</ul></div>
              </div>
            ))}
          </div>
        </Sec>
      )}
      {education.length>0 && <Sec title="Education">{education.map(e=>(<div key={e.id} className="grid grid-cols-[1fr_3fr] gap-4"><p className="text-[9.5pt] text-neutral-500">{e.graduationYear}</p><p><span className="font-medium">{e.institution}</span> — {[e.degree,e.major].filter(Boolean).join(" ")}</p></div>))}</Sec>}
      {(hardSkills.length>0||softSkills.length>0) && <Sec title="Skills"><p className="text-neutral-700">{[...hardSkills,...softSkills].join(" · ")}</p></Sec>}
      {certifications.length>0 && <Sec title="Certifications"><p>{certifications.join(" · ")}</p></Sec>}
    </div>
  );
}
function Sec({title,children}:{title:string;children:React.ReactNode}){
  return <section className="mb-5"><h2 className="mb-2 text-[9pt] font-semibold uppercase tracking-[0.3em] text-neutral-400">{title}</h2>{children}</section>;
}
