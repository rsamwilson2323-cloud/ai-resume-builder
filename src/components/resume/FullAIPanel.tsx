import { useState } from "react";
import { Wand2, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useResumeStore } from "@/lib/resume-store";
import { generateFullResume, GroqError } from "@/lib/groq";
import { toast } from "sonner";

const EXAMPLE = `I'm Priya Sharma, a frontend engineer in Bangalore with 4 years of experience. Worked at Zomato (2022-present) building React/Next.js dashboards used by 200k restaurant partners, and at Freshworks (2020-2022) on a TypeScript design system. B.Tech in Computer Science from VIT, 2020, GPA 8.6. Skills: React, TypeScript, Next.js, GraphQL, Tailwind, Jest, Figma. Looking for a senior frontend role at a product startup.`;

export function FullAIPanel() {
  const { groqApiKey, setResume } = useResumeStore();
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const run = async () => {
    if (!groqApiKey) return toast.error("Add your Groq API key in Settings first.");
    if (prompt.trim().length < 30) return toast.error("Add a bit more detail about yourself first.");
    setLoading(true);
    try {
      const data = await generateFullResume(groqApiKey, prompt);
      setResume(data);
      toast.success("Resume generated — flip through the templates to compare.");
    } catch (e) {
      const msg = e instanceof GroqError ? e.message : "Generation failed";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-gradient-to-br from-fuchsia-500/10 via-violet-500/10 to-sky-500/10 p-4">
        <div className="mb-2 flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-md bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <p className="font-semibold">Full-AI mode</p>
            <p className="text-xs text-muted-foreground">
              Describe yourself in plain language. AI builds a complete resume — preview it in all 10 templates.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Tell the AI about you</Label>
        <Textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={EXAMPLE}
          className="min-h-[220px]"
        />
        <div className="flex flex-wrap items-center gap-2">
          <Button onClick={run} disabled={loading} className="gap-2 bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white hover:opacity-90">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
            Generate full resume
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setPrompt(EXAMPLE)}>
            Use example
          </Button>
          <p className="ml-auto text-xs text-muted-foreground">
            Tip: include name, role, years, companies, education, top skills.
          </p>
        </div>
      </div>
    </div>
  );
}
