import type { ResumeData } from "@/lib/resume-types";

export function TechTemplate({ data }: { data: ResumeData }) {
  const { profile, summary, work, education, hardSkills, softSkills, certifications } = data;
  const accent = "#4f46e5";
  return (
    <div className="font-sans text-[10.5pt] leading-snug text-neutral-900">
      <header className="mb-3 flex items-baseline justify-between gap-4 border-b-2 pb-2" style={{ borderColor: accent }}>
        <div>
          <h1 className="text-[20pt] font-bold tracking-tight">{profile.name || "Your Name"}</h1>
          <p className="font-mono text-[10pt]" style={{ color: accent }}>{profile.title}</p>
        </div>
        <div className="text-right font-mono text-[9pt] text-neutral-700">
          {profile.email && <div>{profile.email}</div>}
          {profile.phone && <div>{profile.phone}</div>}
          {profile.location && <div>{profile.location}</div>}
          {profile.website && <div>{profile.website}</div>}
          {profile.linkedin && <div>{profile.linkedin}</div>}
        </div>
      </header>

      {summary && <Sec title="// SUMMARY" accent={accent}><p>{summary}</p></Sec>}

      {(hardSkills.length > 0 || softSkills.length > 0) && (
        <Sec title="// SKILLS" accent={accent}>
          <div className="flex flex-wrap gap-1.5">
            {hardSkills.map((s) => (
              <span key={s} className="rounded-sm border px-1.5 py-0.5 font-mono text-[9pt]" style={{ borderColor: accent, color: accent }}>{s}</span>
            ))}
            {softSkills.map((s) => (
              <span key={s} className="rounded-sm bg-neutral-100 px-1.5 py-0.5 font-mono text-[9pt] text-neutral-700">{s}</span>
            ))}
          </div>
        </Sec>
      )}

      {work.length > 0 && (
        <Sec title="// EXPERIENCE" accent={accent}>
          <div className="space-y-2.5">
            {work.map((w) => (
              <div key={w.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <p className="font-semibold">{w.role} <span className="font-mono text-[9.5pt]" style={{ color: accent }}>@ {w.company}</span></p>
                  <p className="font-mono text-[9pt] text-neutral-600">{[w.startDate, w.endDate].filter(Boolean).join(" → ")}{w.location && ` · ${w.location}`}</p>
                </div>
                <ul className="mt-1 list-[square] space-y-0.5 pl-5">
                  {w.bullets.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Sec>
      )}

      {education.length > 0 && (
        <Sec title="// EDUCATION" accent={accent}>
          {education.map((e) => (
            <div key={e.id} className="flex flex-wrap items-baseline justify-between gap-x-2">
              <p><span className="font-semibold">{e.institution}</span>{(e.degree || e.major) && ` — ${[e.degree, e.major].filter(Boolean).join(" ")}`}</p>
              <p className="font-mono text-[9pt] text-neutral-600">{e.graduationYear}{e.gpa && ` · GPA ${e.gpa}`}</p>
            </div>
          ))}
        </Sec>
      )}

      {certifications.length > 0 && (
        <Sec title="// CERTIFICATIONS" accent={accent}><p>{certifications.join(" · ")}</p></Sec>
      )}
    </div>
  );
}

function Sec({ title, accent, children }: { title: string; accent: string; children: React.ReactNode }) {
  return (
    <section className="mb-3">
      <h2 className="mb-1 font-mono text-[10pt] font-bold" style={{ color: accent }}>{title}</h2>
      {children}
    </section>
  );
}
