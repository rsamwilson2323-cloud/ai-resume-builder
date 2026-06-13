import type { ResumeData } from "@/lib/resume-types";

export function ExecutiveTemplate({ data }: { data: ResumeData }) {
  const { profile, summary, work, education, hardSkills, softSkills, certifications } = data;
  return (
    <div className="font-serif text-[11pt] leading-snug text-neutral-900">
      <header className="mb-4 border-b-4 border-double border-neutral-800 pb-3 text-center">
        <h1 className="text-[26pt] font-bold uppercase tracking-[0.18em]">{profile.name || "Your Name"}</h1>
        <p className="mt-1 text-[11pt] uppercase tracking-[0.3em] text-neutral-700">{profile.title}</p>
        <p className="mt-2 text-[9.5pt] text-neutral-700">
          {[profile.email, profile.phone, profile.location, profile.linkedin].filter(Boolean).join("  |  ")}
        </p>
      </header>
      {summary && <Sec title="Executive Summary"><p className="text-justify">{summary}</p></Sec>}
      {work.length > 0 && (
        <Sec title="Career History">
          <div className="space-y-3">
            {work.map((w) => (
              <div key={w.id}>
                <div className="flex justify-between"><p className="font-bold uppercase">{w.role}</p><p className="text-[10pt]">{[w.startDate, w.endDate].filter(Boolean).join(" – ")}</p></div>
                <p className="italic">{w.company}{w.location && `, ${w.location}`}</p>
                <ul className="mt-1 list-disc space-y-0.5 pl-5">{w.bullets.filter(Boolean).map((b,i)=><li key={i}>{b}</li>)}</ul>
              </div>
            ))}
          </div>
        </Sec>
      )}
      {education.length > 0 && (
        <Sec title="Education">{education.map((e)=>(<div key={e.id} className="flex justify-between"><p><span className="font-bold">{e.institution}</span> — {[e.degree,e.major].filter(Boolean).join(" ")}</p><p>{e.graduationYear}</p></div>))}</Sec>
      )}
      {(hardSkills.length>0||softSkills.length>0) && <Sec title="Core Competencies"><p>{[...hardSkills, ...softSkills].join(" • ")}</p></Sec>}
      {certifications.length>0 && <Sec title="Certifications"><p>{certifications.join(" • ")}</p></Sec>}
    </div>
  );
}
function Sec({title, children}:{title:string;children:React.ReactNode}){
  return <section className="mb-3"><h2 className="mb-1 border-b border-neutral-800 text-[11pt] font-bold uppercase tracking-[0.2em]">{title}</h2>{children}</section>;
}
