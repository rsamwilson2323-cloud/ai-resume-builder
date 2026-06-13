export interface Profile {
  name: string;
  title: string;
  email: string;
  phone: string;
  website: string;
  linkedin: string;
  location: string;
}

export interface WorkItem {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  major: string;
  graduationYear: string;
  gpa: string;
}

export interface ResumeData {
  profile: Profile;
  summary: string;
  work: WorkItem[];
  education: EducationItem[];
  hardSkills: string[];
  softSkills: string[];
  certifications: string[];
}

export type TemplateId =
  | "modern"
  | "classic"
  | "tech"
  | "executive"
  | "minimal"
  | "creative"
  | "elegant"
  | "compact"
  | "professional"
  | "nurse";

export const TEMPLATE_OPTIONS: { id: TemplateId; label: string; blurb: string }[] = [
  { id: "modern", label: "Modern", blurb: "Clean sans-serif with accent rail" },
  { id: "classic", label: "Classic", blurb: "Traditional serif, centered headings" },
  { id: "tech", label: "Tech", blurb: "Mono accents, skill tags" },
  { id: "executive", label: "Executive", blurb: "Bold uppercase, double rule" },
  { id: "minimal", label: "Minimal", blurb: "Airy two-column with timeline" },
  { id: "creative", label: "Creative", blurb: "Dark sidebar, color accent" },
  { id: "elegant", label: "Elegant", blurb: "Serif with monogram avatar" },
  { id: "compact", label: "Compact", blurb: "Dense single-page layout" },
  { id: "professional", label: "Professional", blurb: "Navy banner header" },
  { id: "nurse", label: "Healthcare", blurb: "Teal, credentials first" },
];

export const newWorkItem = (): WorkItem => ({
  id: crypto.randomUUID(),
  company: "",
  role: "",
  location: "",
  startDate: "",
  endDate: "",
  bullets: [""],
});

export const newEducationItem = (): EducationItem => ({
  id: crypto.randomUUID(),
  institution: "",
  degree: "",
  major: "",
  graduationYear: "",
  gpa: "",
});

export const defaultResume = (): ResumeData => ({
  profile: {
    name: "Alex Morgan",
    title: "Senior Product Engineer",
    email: "alex.morgan@example.com",
    phone: "+1 (555) 123-4567",
    website: "alexmorgan.dev",
    linkedin: "linkedin.com/in/alexmorgan",
    location: "San Francisco, CA",
  },
  summary:
    "Product-minded full-stack engineer with 7+ years building scalable web platforms. Shipped products used by millions, led cross-functional teams, and partnered closely with design and data to ship measurable outcomes.",
  work: [
    {
      id: crypto.randomUUID(),
      company: "Lumen Labs",
      role: "Senior Software Engineer",
      location: "Remote",
      startDate: "Mar 2022",
      endDate: "Present",
      bullets: [
        "Led migration of monolithic Rails app to a TypeScript service mesh, cutting p95 latency by 38%.",
        "Mentored 4 engineers and instituted a code-review playbook that reduced production incidents by 45%.",
      ],
    },
    {
      id: crypto.randomUUID(),
      company: "Northwind",
      role: "Software Engineer",
      location: "New York, NY",
      startDate: "Jun 2019",
      endDate: "Feb 2022",
      bullets: [
        "Built realtime analytics dashboard adopted by 12k+ daily active users.",
        "Owned billing pipeline processing $4M/mo with 99.99% reliability.",
      ],
    },
  ],
  education: [
    {
      id: crypto.randomUUID(),
      institution: "University of California, Berkeley",
      degree: "B.S.",
      major: "Computer Science",
      graduationYear: "2019",
      gpa: "3.8",
    },
  ],
  hardSkills: ["TypeScript", "React", "Node.js", "PostgreSQL", "AWS", "Docker"],
  softSkills: ["Leadership", "Mentoring", "Communication", "Product Thinking"],
  certifications: ["AWS Solutions Architect Associate"],
});
