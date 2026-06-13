import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Download, FileText, KeyRound, Sparkles, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { useResumeStore } from "@/lib/resume-store";
import { SettingsDialog } from "@/components/resume/SettingsDialog";
import { ResumeForm } from "@/components/resume/ResumeForm";
import { ResumePreview } from "@/components/resume/ResumePreview";
import { JobMatchPanel } from "@/components/resume/JobMatchPanel";
import { TemplateGallery } from "@/components/resume/TemplateGallery";
import { FullAIPanel } from "@/components/resume/FullAIPanel";
import { TEMPLATE_OPTIONS, type TemplateId } from "@/lib/resume-types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Forge — AI Resume Builder" },
      { name: "description", content: "Craft ATS-ready resumes with AI: enhance summaries, optimize bullets, tailor cover letters, and score your match." },
      { property: "og:title", content: "Forge — AI Resume Builder" },
      { property: "og:description", content: "ATS-ready resumes with AI enhancement, tailored cover letters, and semantic job matching." },
    ],
  }),
  component: Index,
});

function Index() {
  const { template, setTemplate, groqApiKey } = useResumeStore();
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Toaster richColors theme="dark" position="top-right" />

      {/* Ambient gradient backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute right-[-10%] top-[20%] h-[480px] w-[480px] rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute bottom-[-15%] left-[30%] h-[520px] w-[520px] rounded-full bg-sky-500/15 blur-3xl" />
      </div>

      <header className="no-print sticky top-0 z-30 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1600px] items-center gap-3 px-6 py-3">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-fuchsia-500 via-violet-500 to-sky-500 shadow-lg shadow-fuchsia-500/30">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="bg-gradient-to-r from-fuchsia-300 via-violet-200 to-sky-300 bg-clip-text text-lg font-bold tracking-tight text-transparent">
              Forge
            </span>
            <span className="hidden text-xs text-muted-foreground sm:inline">· AI Resume Builder</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Select value={template} onValueChange={(v) => setTemplate(v as TemplateId)}>
              <SelectTrigger className="h-9 w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TEMPLATE_OPTIONS.map((o) => (
                  <SelectItem key={o.id} value={o.id}>{o.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              size="sm"
              onClick={() => window.print()}
              className="gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:opacity-90"
            >
              <Download className="h-4 w-4" />
              Export PDF
            </Button>
            <SettingsDialog />
          </div>
        </div>
        {hydrated && !groqApiKey && (
          <div className="border-t border-warning/30 bg-gradient-to-r from-amber-500/15 via-orange-500/15 to-pink-500/15">
            <div className="mx-auto flex max-w-[1600px] items-center gap-3 px-6 py-2 text-sm">
              <KeyRound className="h-4 w-4 text-warning" />
              <span className="text-foreground/90">Add your Groq API key to unlock AI features.</span>
              <div className="ml-auto">
                <SettingsDialog
                  trigger={<Button size="sm" variant="secondary">Add key</Button>}
                />
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto grid max-w-[1600px] gap-6 px-6 py-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <section className="no-print">
          <Tabs defaultValue="ai">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="ai" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-fuchsia-500 data-[state=active]:to-violet-600 data-[state=active]:text-white">
                <Wand2 className="h-4 w-4" /> Full AI
              </TabsTrigger>
              <TabsTrigger value="edit" className="gap-2">
                <FileText className="h-4 w-4" /> Manual
              </TabsTrigger>
              <TabsTrigger value="templates" className="gap-2">
                <Sparkles className="h-4 w-4" /> Templates
              </TabsTrigger>
              <TabsTrigger value="match" className="gap-2">
                <Sparkles className="h-4 w-4" /> Match
              </TabsTrigger>
            </TabsList>
            <TabsContent value="ai" className="mt-4">
              <FullAIPanel />
            </TabsContent>
            <TabsContent value="edit" className="mt-4">
              <ResumeForm />
            </TabsContent>
            <TabsContent value="templates" className="mt-4">
              <TemplateGallery />
            </TabsContent>
            <TabsContent value="match" className="mt-4">
              <JobMatchPanel />
            </TabsContent>
          </Tabs>
        </section>

        <section className="lg:sticky lg:top-[88px] lg:h-[calc(100vh-104px)] lg:overflow-auto">
          <ResumePreview />
          <p className="no-print mt-3 text-center text-xs text-muted-foreground">
            Live preview · Exported PDF preserves selectable, ATS-parsable text.
          </p>
        </section>
      </main>
    </div>
  );
}
