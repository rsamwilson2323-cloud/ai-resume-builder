import type { ResumeData } from "@/lib/resume-types";

export function ClassicTemplate({ data }: { data: ResumeData }) {
  const { profile, summary, work, education, hardSkills, softSkills, certifications } = data;
  return (
    <div className="font-serif text-[11pt] leading-snug text-neutral-900">
      <header className="mb-3 text-center">
        <h1 className="text-[24pt] font-semibold tracking-wide">{profile.name || "Your Name"}</h1>
        <p className="text-[12pt] italic text-neutral-700">{profile.title}</p>
        <p className="mt-1 text-[9.5pt] text-neutral-700">
          {[profile.email, profile.phone, profile.location, profile.website, profile.linkedin]
            .filter(Boolean)
            .join("  •  ")}
        </p>
        <hr className="mt-3 border-neutral-800" />
      </header>

      {summary && <Block title="Profile"><p className="text-justify">{summary}</p></Block>}

      {work.length > 0 && (
        <Block title="Professional Experience">
          <div className="space-y-3">
            {work.map((w) => (
              <div key={w.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <p className="font-semibold">{w.company}{w.location && `, ${w.location}`}</p>
                  <p className="text-[10pt] italic">{[w.startDate, w.endDate].filter(Boolean).join(" – ")}</p>
                </div>
                <p className="italic text-neutral-800">{w.role}</p>
                <ul className="mt-1 list-disc space-y-0.5 pl-5">
                  {w.bullets.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Block>
      )}

      {education.length > 0 && (
        <Block title="Education">
          <div className="space-y-1">
            {education.map((e) => (
              <div key={e.id} className="flex flex-wrap items-baseline justify-between gap-x-2">
                <p><span className="font-semibold">{e.institution}</span>{(e.degree || e.major) && ` — ${[e.degree, e.major].filter(Boolean).join(" ")}`}</p>
                <p className="text-[10pt] italic">{e.graduationYear}{e.gpa && ` · GPA ${e.gpa}`}</p>
              </div>
            ))}
          </div>
        </Block>
      )}

      {(hardSkills.length > 0 || softSkills.length > 0) && (
        <Block title="Skills">
          {hardSkills.length > 0 && <p><span className="font-semibold">Technical:</span> {hardSkills.join(", ")}</p>}
          {softSkills.length > 0 && <p><span className="font-semibold">Interpersonal:</span> {softSkills.join(", ")}</p>}
        </Block>
      )}

      {certifications.length > 0 && (
        <Block title="Certifications"><p>{certifications.join(" • ")}</p></Block>
      )}
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-3">
      <h2 className="mb-1 text-center text-[11pt] font-bold uppercase tracking-[0.2em]">{title}</h2>
      <hr className="mb-2 border-neutral-400" />
      {children}
    </section>
  );
}
