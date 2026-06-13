import type { ResumeData } from "./resume-types";

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = "llama-3.3-70b-versatile";

export class GroqError extends Error {
  status: number;
  retryAfter?: number;
  constructor(message: string, status: number, retryAfter?: number) {
    super(message);
    this.status = status;
    this.retryAfter = retryAfter;
  }
}

interface ChatOpts {
  apiKey: string;
  system: string;
  user: string;
  json?: boolean;
  temperature?: number;
}

async function chat({ apiKey, system, user, json, temperature = 0.4 }: ChatOpts): Promise<string> {
  if (!apiKey) throw new GroqError("Missing Groq API key. Open Settings to add one.", 401);

  const res = await fetch(GROQ_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODEL,
      temperature,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      ...(json ? { response_format: { type: "json_object" } } : {}),
    }),
  });

  if (res.status === 429) {
    const ra = Number(res.headers.get("retry-after") ?? 0);
    throw new GroqError("Groq rate limit hit. Please wait a moment and retry.", 429, ra);
  }
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new GroqError(`Groq error ${res.status}: ${text.slice(0, 200)}`, res.status);
  }
  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? "";
}

export async function enhanceSummary(apiKey: string, summary: string, title: string): Promise<string> {
  return chat({
    apiKey,
    system:
      "You are an expert resume writer. Rewrite the user's professional summary into 2-3 punchy sentences that are specific, ATS-friendly, and use strong action verbs. Do not invent facts. Return ONLY the rewritten summary text, no preamble.",
    user: `Target role: ${title}\n\nCurrent summary:\n${summary}`,
  });
}

export async function optimizeBullets(
  apiKey: string,
  role: string,
  company: string,
  bullets: string[],
): Promise<string[]> {
  const raw = await chat({
    apiKey,
    json: true,
    system:
      'You are an expert resume writer. Rewrite each bullet to be quantified, metric-driven, and lead with a strong action verb. Preserve the user\'s domain and facts; if a metric is implied, keep it conservative. Return JSON: {"bullets": string[]} with the same length as the input.',
    user: `Role: ${role} at ${company}\n\nBullets:\n${bullets.map((b, i) => `${i + 1}. ${b}`).join("\n")}`,
  });
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.bullets)) return parsed.bullets.map((s: unknown) => String(s));
  } catch {
    /* fall through */
  }
  return bullets;
}

export async function generateCoverLetter(
  apiKey: string,
  resume: ResumeData,
  jobDescription: string,
): Promise<string> {
  return chat({
    apiKey,
    temperature: 0.6,
    system:
      "You are an expert career coach. Write a concise, tailored cover letter (3-4 short paragraphs) that highlights the candidate's most relevant experience for the target job. Use a confident, professional voice. Do not invent facts. Return ONLY the letter body — no preamble, no signature block placeholders beyond a single 'Sincerely, <Name>' line.",
    user: `CANDIDATE RESUME JSON:\n${JSON.stringify(resume)}\n\nJOB DESCRIPTION:\n${jobDescription}`,
  });
}

export interface JobMatchResult {
  score: number; // 0-100
  matched: string[];
  missing: string[];
  rationale: string;
}

export async function analyzeJobMatch(
  apiKey: string,
  resume: ResumeData,
  jobDescription: string,
): Promise<JobMatchResult> {
  const raw = await chat({
    apiKey,
    json: true,
    temperature: 0.2,
    system:
      'You are an ATS scoring engine. Extract the top 15 critical skills/keywords from the job description. Compare against the candidate resume (skills, summary, work bullets). Return JSON: {"score": number (0-100), "matched": string[], "missing": string[], "rationale": string (1-2 sentences)}. The score reflects overall semantic + keyword fit.',
    user: `RESUME JSON:\n${JSON.stringify(resume)}\n\nJOB DESCRIPTION:\n${jobDescription}`,
  });
  try {
    const parsed = JSON.parse(raw);
    return {
      score: Math.max(0, Math.min(100, Number(parsed.score) || 0)),
      matched: Array.isArray(parsed.matched) ? parsed.matched.map(String) : [],
      missing: Array.isArray(parsed.missing) ? parsed.missing.map(String) : [],
      rationale: String(parsed.rationale ?? ""),
    };
  } catch {
    return { score: 0, matched: [], missing: [], rationale: "Unable to parse response." };
  }
}

export async function generateFullResume(
  apiKey: string,
  prompt: string,
): Promise<Partial<ResumeData>> {
  const raw = await chat({
    apiKey,
    json: true,
    temperature: 0.5,
    system:
      'You are an expert resume writer. From the user\'s freeform description, produce a complete, ATS-friendly resume as JSON. Use strong action verbs and quantified bullets when reasonable; do not fabricate specific employer names or dates the user did not provide (use plausible placeholders only if absolutely needed). Return ONLY this JSON shape: {"profile":{"name":string,"title":string,"email":string,"phone":string,"website":string,"linkedin":string,"location":string},"summary":string,"work":[{"company":string,"role":string,"location":string,"startDate":string,"endDate":string,"bullets":string[]}],"education":[{"institution":string,"degree":string,"major":string,"graduationYear":string,"gpa":string}],"hardSkills":string[],"softSkills":string[],"certifications":string[]}',
    user: prompt,
  });
  try {
    const parsed = JSON.parse(raw);
    // attach ids to work/education
    if (Array.isArray(parsed.work)) {
      parsed.work = parsed.work.map((w: Record<string, unknown>) => ({
        id: crypto.randomUUID(),
        company: String(w.company ?? ""),
        role: String(w.role ?? ""),
        location: String(w.location ?? ""),
        startDate: String(w.startDate ?? ""),
        endDate: String(w.endDate ?? ""),
        bullets: Array.isArray(w.bullets) ? w.bullets.map(String) : [""],
      }));
    }
    if (Array.isArray(parsed.education)) {
      parsed.education = parsed.education.map((e: Record<string, unknown>) => ({
        id: crypto.randomUUID(),
        institution: String(e.institution ?? ""),
        degree: String(e.degree ?? ""),
        major: String(e.major ?? ""),
        graduationYear: String(e.graduationYear ?? ""),
        gpa: String(e.gpa ?? ""),
      }));
    }
    return parsed;
  } catch {
    throw new GroqError("AI returned an invalid resume payload. Try again.", 500);
  }
}
