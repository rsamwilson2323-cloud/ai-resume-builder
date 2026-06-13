import type { ResumeData } from "@/lib/resume-types";

export function ModernTemplate({ data }: { data: ResumeData }) {
  const { profile, summary, work, education, hardSkills, softSkills, certifications } = data;
  return (
    <div className="font-sans text-[11pt] leading-snug text-neutral-900">
      <header className="mb-4">
        <h1 className="text-[22pt] font-semibold tracking-tight">{profile.name || "Your Name"}</h1>
        <p className="text-[12pt] text-neutral-700">{profile.title}</p>
        <p className="mt-1 text-[9.5pt] text-neutral-600">
          {[profile.email, profile.phone, profile.location, profile.website, profile.linkedin]
            .filter(Boolean)
            .join("  ·  ")}
        </p>
      </header>

      {summary && (
        <Section title="Summary">
          <p>{summary}</p>
        </Section>
      )}

      {work.length > 0 && (
        <Section title="Experience">
          <div className="space-y-3">
            {work.map((w) => (
              <div key={w.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <p className="font-semibold">
                    {w.role}
                    {w.company && <span className="font-normal text-neutral-700"> · {w.company}</span>}
                  </p>
                  <p className="text-[9.5pt] text-neutral-600">
                    {[w.startDate, w.endDate].filter(Boolean).join(" – ")}
                    {w.location && ` · ${w.location}`}
                  </p>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-5">
                  {w.bullets.filter(Boolean).map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      )}

      {education.length > 0 && (
        <Section title="Education">
          <div className="space-y-1.5">
            {education.map((e) => (
              <div key={e.id} className="flex flex-wrap items-baseline justify-between gap-x-2">
                <p>
                  <span className="font-semibold">{e.institution}</span>
                  {(e.degree || e.major) && <span> — {[e.degree, e.major].filter(Boolean).join(" ")}</span>}
                </p>
                <p className="text-[9.5pt] text-neutral-600">
                  {e.graduationYear}
                  {e.gpa && ` · GPA ${e.gpa}`}
                </p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {(hardSkills.length > 0 || softSkills.length > 0) && (
        <Section title="Skills">
          {hardSkills.length > 0 && (
            <p>
              <span className="font-semibold">Technical:</span> {hardSkills.join(", ")}
            </p>
          )}
          {softSkills.length > 0 && (
            <p>
              <span className="font-semibold">Soft:</span> {softSkills.join(", ")}
            </p>
          )}
        </Section>
      )}

      {certifications.length > 0 && (
        <Section title="Certifications">
          <p>{certifications.join(" · ")}</p>
        </Section>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-3 border-l-2 border-neutral-900 pl-3">
      <h2 className="mb-1 text-[10pt] font-bold uppercase tracking-[0.12em] text-neutral-900">{title}</h2>
      {children}
    </section>
  );
}
