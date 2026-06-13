import { useState } from "react";
import { Loader2, Target, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useResumeStore } from "@/lib/resume-store";
import { analyzeJobMatch, generateCoverLetter, GroqError, type JobMatchResult } from "@/lib/groq";
import { toast } from "sonner";

export function JobMatchPanel() {
  const { resume, groqApiKey } = useResumeStore();
  const [jd, setJd] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [coverLoading, setCoverLoading] = useState(false);
  const [result, setResult] = useState<JobMatchResult | null>(null);
  const [coverLetter, setCoverLetter] = useState("");

  const run = async () => {
    if (!jd.trim()) {
      toast.error("Paste a job description first");
      return;
    }
    setAnalyzing(true);
    try {
      setResult(await analyzeJobMatch(groqApiKey, resume, jd));
    } catch (e) {
      toast.error(e instanceof GroqError ? e.message : "Analysis failed");
    } finally {
      setAnalyzing(false);
    }
  };

  const writeCover = async () => {
    if (!jd.trim()) {
      toast.error("Paste a job description first");
      return;
    }
    setCoverLoading(true);
    try {
      setCoverLetter(await generateCoverLetter(groqApiKey, resume, jd));
    } catch (e) {
      toast.error(e instanceof GroqError ? e.message : "Cover letter failed");
    } finally {
      setCoverLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-sm text-muted-foreground">Paste a job description to analyze fit and draft a tailored cover letter.</p>
        <Textarea
          rows={8}
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          placeholder="Paste the full job description here..."
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button onClick={run} disabled={analyzing} className="gap-2">
          {analyzing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Target className="h-4 w-4" />}
          Analyze match
        </Button>
        <Button onClick={writeCover} disabled={coverLoading} variant="secondary" className="gap-2">
          {coverLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Generate cover letter
        </Button>
      </div>

      {result && (
        <div className="space-y-3 rounded-lg border bg-card p-4">
          <div>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Match Score</span>
              <span className="text-2xl font-semibold text-primary">{result.score}%</span>
            </div>
            <Progress value={result.score} />
          </div>
          {result.rationale && <p className="text-sm text-muted-foreground">{result.rationale}</p>}
          {result.matched.length > 0 && (
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Matched</p>
              <div className="flex flex-wrap gap-1.5">
                {result.matched.map((m) => (
                  <Badge key={m} className="gap-1 bg-success/15 text-foreground hover:bg-success/20">
                    <Check className="h-3 w-3" />{m}
                  </Badge>
                ))}
              </div>
            </div>
          )}
          {result.missing.length > 0 && (
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Missing keywords</p>
              <div className="flex flex-wrap gap-1.5">
                {result.missing.map((m) => (
                  <Badge key={m} variant="outline" className="gap-1 border-warning/40 text-foreground">
                    <X className="h-3 w-3" />{m}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {coverLetter && (
        <div className="rounded-lg border bg-card p-4">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold">Cover Letter</p>
            <Button size="sm" variant="ghost" onClick={() => { navigator.clipboard.writeText(coverLetter); toast.success("Copied"); }}>
              Copy
            </Button>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground">{coverLetter}</pre>
        </div>
      )}
    </div>
  );
}
