import { useState } from "react";
import { Settings, KeyRound, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useResumeStore } from "@/lib/resume-store";
import { toast } from "sonner";

export function SettingsDialog({ trigger }: { trigger?: React.ReactNode }) {
  const { groqApiKey, setGroqApiKey } = useResumeStore();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(groqApiKey);

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (o) setDraft(groqApiKey);
      }}
    >
      <DialogTrigger asChild>
        {trigger ?? (
          <Button variant="outline" size="sm" className="gap-2">
            <Settings className="h-4 w-4" />
            Settings
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <KeyRound className="h-5 w-5 text-primary" />
            Groq API Key
          </DialogTitle>
          <DialogDescription>
            Your key is stored locally in your browser and sent directly to Groq. It never touches our servers.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3 py-2">
          <Label htmlFor="groq-key">API Key</Label>
          <Input
            id="groq-key"
            type="password"
            placeholder="gsk_..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            autoComplete="off"
          />
          <a
            href="https://console.groq.com/keys"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
          >
            Get a free key from console.groq.com <ExternalLink className="h-3 w-3" />
          </a>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              setGroqApiKey(draft.trim());
              toast.success("API key saved");
              setOpen(false);
            }}
          >
            Save key
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
