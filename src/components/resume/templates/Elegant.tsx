import type { ResumeData } from "@/lib/resume-types";

export function ElegantTemplate({ data }: { data: ResumeData }) {
  const { profile, summary, work, education, hardSkills, softSkills, certifications } = data;
  return (
    <div className="font-serif text-[11pt] leading-snug text-neutral-900">
      <header className="mb-4 flex items-center gap-4 border-b border-neutral-300 pb-3">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-neutral-900 text-[20pt] font-light text-white">{(profile.name||"YN").split(" ").map(s=>s[0]).slice(0,2).join("")}</div>
        <div className="flex-1">
          <h1 className="text-[22pt] font-medium">{profile.name||"Your Name"}</h1>
          <p className="text-[11pt] italic text-neutral-600">{profile.title}</p>
        </div>
        <div className="text-right text-[9pt] text-neutral-600">
          {profile.email && <div>{profile.email}</div>}{profile.phone && <div>{profile.phone}</div>}{profile.location && <div>{profile.location}</div>}
        </div>
      </header>
      {summary && <Sec title="Profile"><p className="text-justify italic">{summary}</p></Sec>}
      {work.length>0 && <Sec title="Experience"><div className="space-y-3">{work.map(w=>(<div key={w.id}><div className="flex justify-between"><p className="font-semibold">{w.role} <span className="font-normal text-neutral-600">at {w.company}</span></p><p className="text-[10pt] italic text-neutral-600">{[w.startDate,w.endDate].filter(Boolean).join(" – ")}</p></div><ul className="mt-1 list-[circle] space-y-0.5 pl-5">{w.bullets.filter(Boolean).map((b,i)=><li key={i}>{b}</li>)}</ul></div>))}</div></Sec>}
      {education.length>0 && <Sec title="Education">{education.map(e=>(<div key={e.id} className="flex justify-between"><p><span className="font-semibold">{e.institution}</span> — {[e.degree,e.major].filter(Boolean).join(" ")}</p><p className="italic">{e.graduationYear}</p></div>))}</Sec>}
      {(hardSkills.length>0||softSkills.length>0) && <Sec title="Skills"><p>{[...hardSkills,...softSkills].join(" • ")}</p></Sec>}
      {certifications.length>0 && <Sec title="Certifications"><p>{certifications.join(" • ")}</p></Sec>}
    </div>
  );
}
function Sec({title,children}:{title:string;children:React.ReactNode}){return <section className="mb-3"><h2 className="mb-1 text-[12pt] font-medium italic text-neutral-800">{title}</h2><hr className="mb-2 border-neutral-300"/>{children}</section>;}
