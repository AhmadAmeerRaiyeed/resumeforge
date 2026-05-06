import { Button } from "@/components/shared/Button";
import { Textarea } from "@/components/shared/Textarea";
import { FileText, Sparkles } from "lucide-react";

interface JobDescriptionInputProps {
  value: string;
  onChange: (v: string) => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
  isReady: boolean;
}

export function JobDescriptionInput({
  value,
  onChange,
  onAnalyze,
  isAnalyzing,
  isReady,
}: JobDescriptionInputProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="bg-card border border-border rounded-xl shadow-subtle p-5 flex flex-col gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
            <FileText className="w-4 h-4 text-accent" />
          </div>
          <div>
            <h2 className="font-display font-semibold text-sm text-foreground">
              Job Description
            </h2>
            <p className="text-xs text-muted-foreground">
              Paste the full posting for best results
            </p>
          </div>
        </div>

        <Textarea
          data-ocid="tailor.job_description_textarea"
          placeholder="Paste the full job description here — include requirements, responsibilities, and qualifications for the best match analysis..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={14}
          className="resize-none text-sm leading-relaxed"
        />

        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {value.trim().split(/\s+/).filter(Boolean).length} words
          </span>
          <Button
            variant="accent"
            loading={isAnalyzing}
            disabled={!value.trim() || !isReady}
            onClick={onAnalyze}
            data-ocid="tailor.analyze_button"
            className="gap-2"
          >
            <Sparkles className="w-4 h-4" />
            {isAnalyzing ? "Analyzing..." : "Analyze & Tailor"}
          </Button>
        </div>
      </div>

      <div className="bg-accent/5 border border-accent/15 rounded-xl p-4">
        <p className="text-xs font-medium text-accent mb-1.5">💡 Pro tip</p>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Include the full job description — responsibilities, requirements, and
          preferred qualifications — for the most accurate keyword matching and
          suggestions.
        </p>
      </div>
    </div>
  );
}
