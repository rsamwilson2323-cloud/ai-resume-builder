import type { ResumeData } from "@/lib/resume-types";

export function ProfessionalTemplate({ data }: { data: ResumeData }) {
  const { profile, summary, work, education, hardSkills, softSkills, certifications } = data;
  const accent = "#1e3a8a";
  return (
    <div className="font-sans text-[11pt] leading-snug text-neutral-900">
      <header className="-mx-[0.5in] -mt-[0.5in] mb-4 px-[0.5in] py-5 text-white" style={{background:accent}}>
        <h1 className="text-[24pt] font-bold tracking-tight">{profile.name||"Your Name"}</h1>
        <p className="text-[12pt] opacity-90">{profile.title}</p>
        <p className="mt-2 text-[9.5pt] opacity-80">{[profile.email,profile.phone,profile.location,profile.linkedin].filter(Boolean).join("  ·  ")}</p>
      </header>
      {summary && <Sec title="Professional Summary" accent={accent}><p>{summary}</p></Sec>}
      {work.length>0 && <Sec title="Work Experience" accent={accent}><div className="space-y-3">{work.map(w=>(<div key={w.id}><div className="flex justify-between"><p className="font-semibold" style={{color:accent}}>{w.role}</p><p className="text-[9.5pt] text-neutral-600">{[w.startDate,w.endDate].filter(Boolean).join(" – ")}</p></div><p className="text-[10pt] font-medium">{w.company}{w.location && ` · ${w.location}`}</p><ul className="mt-1 list-disc space-y-0.5 pl-5">{w.bullets.filter(Boolean).map((b,i)=><li key={i}>{b}</li>)}</ul></div>))}</div></Sec>}
      {education.length>0 && <Sec title="Education" accent={accent}>{education.map(e=>(<div key={e.id} className="flex justify-between"><p><span className="font-semibold">{e.institution}</span> — {[e.degree,e.major].filter(Boolean).join(" ")}</p><p className="text-[9.5pt] text-neutral-600">{e.graduationYear}{e.gpa && ` · GPA ${e.gpa}`}</p></div>))}</Sec>}
      {(hardSkills.length>0||softSkills.length>0) && <Sec title="Skills" accent={accent}>{hardSkills.length>0 && <p><span className="font-semibold">Technical:</span> {hardSkills.join(", ")}</p>}{softSkills.length>0 && <p><span className="font-semibold">Soft:</span> {softSkills.join(", ")}</p>}</Sec>}
      {certifications.length>0 && <Sec title="Certifications" accent={accent}><p>{certifications.join(" · ")}</p></Sec>}
    </div>
  );
}
function Sec({title,accent,children}:{title:string;accent:string;children:React.ReactNode}){return <section className="mb-3"><h2 className="mb-1 border-b-2 pb-0.5 text-[11pt] font-bold uppercase tracking-wide" style={{color:accent,borderColor:accent}}>{title}</h2>{children}</section>;}
