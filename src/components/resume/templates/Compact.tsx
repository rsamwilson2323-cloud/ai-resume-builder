import type { ResumeData } from "@/lib/resume-types";

export function CompactTemplate({ data }: { data: ResumeData }) {
  const { profile, summary, work, education, hardSkills, softSkills, certifications } = data;
  return (
    <div className="font-sans text-[10pt] leading-tight text-neutral-900">
      <header className="mb-2 flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-neutral-900 pb-1">
        <h1 className="text-[18pt] font-bold">{profile.name||"Your Name"} <span className="text-[11pt] font-normal text-neutral-600">— {profile.title}</span></h1>
        <p className="text-[9pt] text-neutral-700">{[profile.email,profile.phone,profile.location,profile.linkedin].filter(Boolean).join(" | ")}</p>
      </header>
      {summary && <Sec title="Summary"><p>{summary}</p></Sec>}
      {work.length>0 && <Sec title="Experience"><div className="space-y-1.5">{work.map(w=>(<div key={w.id}><p><span className="font-bold">{w.role}</span>, {w.company} — <span className="italic text-neutral-600">{[w.startDate,w.endDate].filter(Boolean).join("–")}</span></p><ul className="ml-4 list-disc">{w.bullets.filter(Boolean).map((b,i)=><li key={i}>{b}</li>)}</ul></div>))}</div></Sec>}
      {education.length>0 && <Sec title="Education">{education.map(e=>(<p key={e.id}><span className="font-bold">{e.institution}</span> — {[e.degree,e.major].filter(Boolean).join(" ")}, {e.graduationYear}</p>))}</Sec>}
      {hardSkills.length>0 && <Sec title="Technical"><p>{hardSkills.join(", ")}</p></Sec>}
      {softSkills.length>0 && <Sec title="Soft Skills"><p>{softSkills.join(", ")}</p></Sec>}
      {certifications.length>0 && <Sec title="Certifications"><p>{certifications.join(", ")}</p></Sec>}
    </div>
  );
}
function Sec({title,children}:{title:string;children:React.ReactNode}){return <section className="mb-2"><h2 className="text-[10pt] font-bold uppercase">{title}</h2>{children}</section>;}
