import { useState } from "react";
import { Plus, Trash2, Sparkles, Loader2, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useResumeStore } from "@/lib/resume-store";
import { enhanceSummary, optimizeBullets, GroqError } from "@/lib/groq";
import { toast } from "sonner";

function SkillEditor({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
}) {
  const [draft, setDraft] = useState("");
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex flex-wrap gap-1.5">
        {value.map((s, i) => (
          <Badge
            key={`${s}-${i}`}
            variant="secondary"
            className="cursor-pointer gap-1 pl-2 pr-1 py-1"
            onClick={() => onChange(value.filter((_, j) => j !== i))}
          >
            {s}
            <Trash2 className="h-3 w-3 opacity-60" />
          </Badge>
        ))}
      </div>
      <div className="flex gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && draft.trim()) {
              e.preventDefault();
              onChange([...value, draft.trim()]);
              setDraft("");
            }
          }}
          placeholder="Type and press Enter"
        />
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            if (draft.trim()) {
              onChange([...value, draft.trim()]);
              setDraft("");
            }
          }}
        >
          Add
        </Button>
      </div>
    </div>
  );
}

export function ResumeForm() {
  const s = useResumeStore();
  const [enhancing, setEnhancing] = useState(false);
  const [optimizingId, setOptimizingId] = useState<string | null>(null);

  const handleEnhance = async () => {
    setEnhancing(true);
    try {
      const out = await enhanceSummary(s.groqApiKey, s.resume.summary, s.resume.profile.title);
      s.setSummary(out.trim());
      toast.success("Summary enhanced");
    } catch (e) {
      toast.error(e instanceof GroqError ? e.message : "Enhancement failed");
    } finally {
      setEnhancing(false);
    }
  };

  const handleOptimize = async (workId: string) => {
    const w = s.resume.work.find((x) => x.id === workId);
    if (!w) return;
    setOptimizingId(workId);
    try {
      const out = await optimizeBullets(s.groqApiKey, w.role, w.company, w.bullets);
      s.updateWork(workId, { bullets: out });
      toast.success("Bullets optimized");
    } catch (e) {
      toast.error(e instanceof GroqError ? e.message : "Optimization failed");
    } finally {
      setOptimizingId(null);
    }
  };

  return (
    <Accordion type="multiple" defaultValue={["profile", "summary", "work"]} className="space-y-2">
      {/* Profile */}
      <AccordionItem value="profile" className="rounded-lg border bg-card px-4">
        <AccordionTrigger className="hover:no-underline">Profile</AccordionTrigger>
        <AccordionContent className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {([
            ["name", "Full Name"],
            ["title", "Job Title"],
            ["email", "Email"],
            ["phone", "Phone"],
            ["website", "Website"],
            ["linkedin", "LinkedIn"],
            ["location", "Location"],
          ] as const).map(([k, label]) => (
            <div key={k} className="space-y-1">
              <Label className="text-xs text-muted-foreground">{label}</Label>
              <Input
                value={s.resume.profile[k]}
                onChange={(e) => s.setProfileField(k, e.target.value)}
              />
            </div>
          ))}
        </AccordionContent>
      </AccordionItem>

      {/* Summary */}
      <AccordionItem value="summary" className="rounded-lg border bg-card px-4">
        <AccordionTrigger className="hover:no-underline">Professional Summary</AccordionTrigger>
        <AccordionContent className="space-y-2">
          <Textarea
            rows={5}
            value={s.resume.summary}
            onChange={(e) => s.setSummary(e.target.value)}
          />
          <Button size="sm" variant="secondary" onClick={handleEnhance} disabled={enhancing} className="gap-2">
            {enhancing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            AI Enhance
          </Button>
        </AccordionContent>
      </AccordionItem>

      {/* Work */}
      <AccordionItem value="work" className="rounded-lg border bg-card px-4">
        <AccordionTrigger className="hover:no-underline">Work Experience</AccordionTrigger>
        <AccordionContent className="space-y-4">
          {s.resume.work.map((w) => (
            <div key={w.id} className="space-y-2 rounded-md border border-border/60 bg-background/40 p-3">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <Input placeholder="Company" value={w.company} onChange={(e) => s.updateWork(w.id, { company: e.target.value })} />
                <Input placeholder="Role" value={w.role} onChange={(e) => s.updateWork(w.id, { role: e.target.value })} />
                <Input placeholder="Location" value={w.location} onChange={(e) => s.updateWork(w.id, { location: e.target.value })} />
                <div className="grid grid-cols-2 gap-2">
                  <Input placeholder="Start" value={w.startDate} onChange={(e) => s.updateWork(w.id, { startDate: e.target.value })} />
                  <Input placeholder="End" value={w.endDate} onChange={(e) => s.updateWork(w.id, { endDate: e.target.value })} />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Bullets</Label>
                {w.bullets.map((b, i) => (
                  <div key={i} className="flex gap-2">
                    <Textarea
                      rows={2}
                      value={b}
                      onChange={(e) => s.setBullet(w.id, i, e.target.value)}
                      className="flex-1"
                    />
                    <Button type="button" variant="ghost" size="icon" onClick={() => s.removeBullet(w.id, i)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <div className="flex flex-wrap gap-2">
                  <Button type="button" size="sm" variant="outline" onClick={() => s.addBullet(w.id)} className="gap-1">
                    <Plus className="h-3 w-3" /> Add bullet
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    disabled={optimizingId === w.id}
                    onClick={() => handleOptimize(w.id)}
                    className="gap-1"
                  >
                    {optimizingId === w.id ? <Loader2 className="h-3 w-3 animate-spin" /> : <Wand2 className="h-3 w-3" />}
                    Optimize with AI
                  </Button>
                  <Button type="button" size="sm" variant="ghost" onClick={() => s.removeWork(w.id)} className="ml-auto gap-1 text-destructive">
                    <Trash2 className="h-3 w-3" /> Remove role
                  </Button>
                </div>
              </div>
            </div>
          ))}
          <Button type="button" variant="outline" onClick={s.addWork} className="w-full gap-1">
            <Plus className="h-4 w-4" /> Add role
          </Button>
        </AccordionContent>
      </AccordionItem>

      {/* Education */}
      <AccordionItem value="education" className="rounded-lg border bg-card px-4">
        <AccordionTrigger className="hover:no-underline">Education</AccordionTrigger>
        <AccordionContent className="space-y-3">
          {s.resume.education.map((e) => (
            <div key={e.id} className="grid grid-cols-1 gap-2 rounded-md border border-border/60 bg-background/40 p-3 sm:grid-cols-2">
              <Input placeholder="Institution" value={e.institution} onChange={(ev) => s.updateEducation(e.id, { institution: ev.target.value })} />
              <Input placeholder="Degree" value={e.degree} onChange={(ev) => s.updateEducation(e.id, { degree: ev.target.value })} />
              <Input placeholder="Major" value={e.major} onChange={(ev) => s.updateEducation(e.id, { major: ev.target.value })} />
              <div className="grid grid-cols-2 gap-2">
                <Input placeholder="Year" value={e.graduationYear} onChange={(ev) => s.updateEducation(e.id, { graduationYear: ev.target.value })} />
                <Input placeholder="GPA" value={e.gpa} onChange={(ev) => s.updateEducation(e.id, { gpa: ev.target.value })} />
              </div>
              <Button type="button" variant="ghost" size="sm" onClick={() => s.removeEducation(e.id)} className="col-span-full justify-end text-destructive">
                <Trash2 className="mr-1 h-3 w-3" /> Remove
              </Button>
            </div>
          ))}
          <Button type="button" variant="outline" onClick={s.addEducation} className="w-full gap-1">
            <Plus className="h-4 w-4" /> Add education
          </Button>
        </AccordionContent>
      </AccordionItem>

      {/* Skills */}
      <AccordionItem value="skills" className="rounded-lg border bg-card px-4">
        <AccordionTrigger className="hover:no-underline">Skills & Certifications</AccordionTrigger>
        <AccordionContent className="space-y-4">
          <SkillEditor label="Technical / Hard Skills" value={s.resume.hardSkills} onChange={s.setHardSkills} />
          <SkillEditor label="Soft Skills" value={s.resume.softSkills} onChange={s.setSoftSkills} />
          <SkillEditor label="Certifications" value={s.resume.certifications} onChange={s.setCertifications} />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
