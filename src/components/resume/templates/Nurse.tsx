import type { ResumeData } from "@/lib/resume-types";

export function NurseTemplate({ data }: { data: ResumeData }) {
  const { profile, summary, work, education, hardSkills, softSkills, certifications } = data;
  const accent = "#0d9488";
  return (
    <div className="font-sans text-[11pt] leading-snug text-neutral-900">
      <header className="mb-4 text-center">
        <h1 className="text-[24pt] font-semibold" style={{color:accent}}>{profile.name||"Your Name"}</h1>
        <p className="text-[12pt] text-neutral-700">{profile.title}</p>
        <div className="mx-auto mt-2 h-0.5 w-24" style={{background:accent}}/>
        <p className="mt-2 text-[9.5pt] text-neutral-700">{[profile.email,profile.phone,profile.location,profile.linkedin].filter(Boolean).join("  •  ")}</p>
      </header>
      {summary && <Sec title="Professional Profile" accent={accent}><p>{summary}</p></Sec>}
      {certifications.length>0 && <Sec title="Licenses & Certifications" accent={accent}><ul className="list-disc pl-5">{certifications.map((c,i)=><li key={i}>{c}</li>)}</ul></Sec>}
      {work.length>0 && <Sec title="Clinical Experience" accent={accent}><div className="space-y-3">{work.map(w=>(<div key={w.id}><div className="flex justify-between"><p className="font-semibold">{w.role} — {w.company}</p><p className="text-[10pt] text-neutral-600">{[w.startDate,w.endDate].filter(Boolean).join(" – ")}</p></div><ul className="mt-1 list-disc space-y-0.5 pl-5">{w.bullets.filter(Boolean).map((b,i)=><li key={i}>{b}</li>)}</ul></div>))}</div></Sec>}
      {education.length>0 && <Sec title="Education" accent={accent}>{education.map(e=>(<p key={e.id}><span className="font-semibold">{e.institution}</span> — {[e.degree,e.major].filter(Boolean).join(" ")}, {e.graduationYear}</p>))}</Sec>}
      {(hardSkills.length>0||softSkills.length>0) && <Sec title="Core Skills" accent={accent}><div className="grid grid-cols-2 gap-x-4"><ul className="list-disc pl-5">{hardSkills.map(s=><li key={s}>{s}</li>)}</ul><ul className="list-disc pl-5">{softSkills.map(s=><li key={s}>{s}</li>)}</ul></div></Sec>}
    </div>
  );
}
function Sec({title,accent,children}:{title:string;accent:string;children:React.ReactNode}){return <section className="mb-3"><h2 className="mb-1 text-[11pt] font-bold uppercase tracking-wide" style={{color:accent}}>{title}</h2><hr className="mb-2" style={{borderColor:accent}}/>{children}</section>;}
