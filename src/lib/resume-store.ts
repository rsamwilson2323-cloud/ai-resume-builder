import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  defaultResume,
  newEducationItem,
  newWorkItem,
  type EducationItem,
  type ResumeData,
  type TemplateId,
  type WorkItem,
} from "./resume-types";

interface ResumeStore {
  resume: ResumeData;
  template: TemplateId;
  groqApiKey: string;
  setGroqApiKey: (key: string) => void;
  setTemplate: (t: TemplateId) => void;
  setProfileField: <K extends keyof ResumeData["profile"]>(k: K, v: ResumeData["profile"][K]) => void;
  setResume: (patch: Partial<ResumeData>) => void;
  setSummary: (s: string) => void;
  // work
  addWork: () => void;
  updateWork: (id: string, patch: Partial<WorkItem>) => void;
  removeWork: (id: string) => void;
  setBullet: (workId: string, idx: number, text: string) => void;
  addBullet: (workId: string) => void;
  removeBullet: (workId: string, idx: number) => void;
  // education
  addEducation: () => void;
  updateEducation: (id: string, patch: Partial<EducationItem>) => void;
  removeEducation: (id: string) => void;
  // skills
  setHardSkills: (s: string[]) => void;
  setSoftSkills: (s: string[]) => void;
  setCertifications: (s: string[]) => void;
  reset: () => void;
}

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set) => ({
      resume: defaultResume(),
      template: "modern",
      groqApiKey: "",
      setGroqApiKey: (key) => set({ groqApiKey: key }),
      setTemplate: (t) => set({ template: t }),
      setProfileField: (k, v) =>
        set((s) => ({ resume: { ...s.resume, profile: { ...s.resume.profile, [k]: v } } })),
      setResume: (patch) => set((s) => ({ resume: { ...s.resume, ...patch } })),
      setSummary: (summary) => set((s) => ({ resume: { ...s.resume, summary } })),
      addWork: () => set((s) => ({ resume: { ...s.resume, work: [...s.resume.work, newWorkItem()] } })),
      updateWork: (id, patch) =>
        set((s) => ({
          resume: {
            ...s.resume,
            work: s.resume.work.map((w) => (w.id === id ? { ...w, ...patch } : w)),
          },
        })),
      removeWork: (id) =>
        set((s) => ({ resume: { ...s.resume, work: s.resume.work.filter((w) => w.id !== id) } })),
      setBullet: (workId, idx, text) =>
        set((s) => ({
          resume: {
            ...s.resume,
            work: s.resume.work.map((w) =>
              w.id === workId
                ? { ...w, bullets: w.bullets.map((b, i) => (i === idx ? text : b)) }
                : w,
            ),
          },
        })),
      addBullet: (workId) =>
        set((s) => ({
          resume: {
            ...s.resume,
            work: s.resume.work.map((w) =>
              w.id === workId ? { ...w, bullets: [...w.bullets, ""] } : w,
            ),
          },
        })),
      removeBullet: (workId, idx) =>
        set((s) => ({
          resume: {
            ...s.resume,
            work: s.resume.work.map((w) =>
              w.id === workId
                ? { ...w, bullets: w.bullets.filter((_, i) => i !== idx) }
                : w,
            ),
          },
        })),
      addEducation: () =>
        set((s) => ({ resume: { ...s.resume, education: [...s.resume.education, newEducationItem()] } })),
      updateEducation: (id, patch) =>
        set((s) => ({
          resume: {
            ...s.resume,
            education: s.resume.education.map((e) => (e.id === id ? { ...e, ...patch } : e)),
          },
        })),
      removeEducation: (id) =>
        set((s) => ({
          resume: { ...s.resume, education: s.resume.education.filter((e) => e.id !== id) },
        })),
      setHardSkills: (hardSkills) => set((s) => ({ resume: { ...s.resume, hardSkills } })),
      setSoftSkills: (softSkills) => set((s) => ({ resume: { ...s.resume, softSkills } })),
      setCertifications: (certifications) =>
        set((s) => ({ resume: { ...s.resume, certifications } })),
      reset: () => set({ resume: defaultResume() }),
    }),
    { name: "resume-builder-store" },
  ),
);
