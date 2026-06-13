import type { ResumeData } from "@/lib/resume-types";

export function CreativeTemplate({ data }: { data: ResumeData }) {
  const { profile, summary, work, education, hardSkills, softSkills, certifications } = data;
  const accent = "#0ea5e9";
  return (
    <div className="grid grid-cols-[1fr_2fr] gap-6 font-sans text-[10.5pt] leading-snug text-neutral-900">
      <aside className="-m-[0.5in] mr-0 bg-neutral-900 p-[0.4in] text-neutral-100">
        <div className="mb-4">
          <h1 className="text-[20pt] font-bold leading-tight">{profile.name || "Your Name"}</h1>
          <p className="mt-1 text-[10pt]" style={{color:accent}}>{profile.title}</p>
        </div>
        <SideSec title="Contact">
          <div className="space-y-1 text-[9pt] text-neutral-300">
            {profile.email && <div>{profile.email}</div>}
            {profile.phone && <div>{profile.phone}</div>}
            {profile.location && <div>{profile.location}</div>}
            {profile.website && <div>{profile.website}</div>}
            {profile.linkedin && <div>{profile.linkedin}</div>}
          </div>
        </SideSec>
        {hardSkills.length>0 && <SideSec title="Skills"><ul className="space-y-0.5 text-[9.5pt] text-neutral-200">{hardSkills.map(s=><li key={s}>• {s}</li>)}</ul></SideSec>}
        {softSkills.length>0 && <SideSec title="Strengths"><ul className="space-y-0.5 text-[9.5pt] text-neutral-200">{softSkills.map(s=><li key={s}>• {s}</li>)}</ul></SideSec>}
        {certifications.length>0 && <SideSec title="Certifications"><ul className="space-y-0.5 text-[9.5pt] text-neutral-200">{certifications.map(s=><li key={s}>• {s}</li>)}</ul></SideSec>}
      </aside>
      <main>
        {summary && <MainSec title="Profile" accent={accent}><p>{summary}</p></MainSec>}
        {work.length>0 && (
          <MainSec title="Experience" accent={accent}>
            <div className="space-y-2.5">
              {work.map(w=>(
                <div key={w.id}>
                  <p className="font-semibold">{w.role}</p>
                  <p className="text-[9.5pt] text-neutral-600">{w.company} · {[w.startDate,w.endDate].filter(Boolean).join(" – ")}</p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4">{w.bullets.filter(Boolean).map((b,i)=><li key={i}>{b}</li>)}</ul>
                </div>
              ))}
            </div>
          </MainSec>
        )}
        {education.length>0 && <MainSec title="Education" accent={accent}>{education.map(e=>(<div key={e.id}><p className="font-semibold">{e.institution}</p><p className="text-[9.5pt] text-neutral-600">{[e.degree,e.major].filter(Boolean).join(" ")} · {e.graduationYear}</p></div>))}</MainSec>}
      </main>
    </div>
  );
}
function SideSec({title,children}:{title:string;children:React.ReactNode}){return <section className="mb-4"><h2 className="mb-1 text-[9pt] font-bold uppercase tracking-[0.2em] text-white">{title}</h2>{children}</section>;}
function MainSec({title,accent,children}:{title:string;accent:string;children:React.ReactNode}){return <section className="mb-3"><h2 className="mb-1 text-[11pt] font-bold uppercase tracking-[0.15em]" style={{color:accent}}>{title}</h2>{children}</section>;}
