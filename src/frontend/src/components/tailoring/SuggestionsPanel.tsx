import type { TailoredSuggestion } from "@/types/resume";
import {
  AlertCircle,
  ArrowRightLeft,
  CheckCircle2,
  Hash,
  Lightbulb,
  Plus,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface SuggestionsPanelProps {
  suggestions: TailoredSuggestion[];
  isLoading: boolean;
  onApply: (suggestion: TailoredSuggestion) => void;
}

function SkeletonCard() {
  return (
    <div className="bg-card border border-border rounded-xl p-5 animate-pulse">
      <div className="h-4 bg-muted rounded w-1/3 mb-4" />
      <div className="space-y-2">
        <div className="h-3 bg-muted rounded w-full" />
        <div className="h-3 bg-muted rounded w-4/5" />
        <div className="h-3 bg-muted rounded w-3/4" />
      </div>
      <div className="flex gap-2 mt-4">
        <div className="h-7 bg-muted rounded w-16" />
        <div className="h-7 bg-muted rounded w-16" />
      </div>
    </div>
  );
}

interface KeywordChipProps {
  keyword: string;
  onApply: () => void;
  onDismiss: () => void;
  index: number;
}

function KeywordChip({ keyword, onApply, onDismiss, index }: KeywordChipProps) {
  const [dismissed, setDismissed] = useState(false);
  const [applied, setApplied] = useState(false);

  if (dismissed || applied) return null;

  return (
    <motion.span
      key={keyword}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.7 }}
      transition={{ delay: index * 0.05 }}
      className="inline-flex items-center gap-1 bg-accent/10 border border-accent/20 text-accent text-xs font-medium px-2.5 py-1 rounded-full cursor-pointer group hover:bg-accent/20 transition-smooth-fast"
      data-ocid={`tailor.keyword_chip.${index + 1}`}
    >
      <Hash className="w-3 h-3" />
      {keyword}
      <button
        type="button"
        aria-label={`Apply keyword ${keyword}`}
        onClick={() => {
          setApplied(true);
          onApply();
        }}
        className="ml-0.5 text-accent hover:text-accent/60"
        data-ocid={`tailor.keyword_apply_button.${index + 1}`}
      >
        <Plus className="w-3 h-3" />
      </button>
      <button
        type="button"
        aria-label={`Dismiss keyword ${keyword}`}
        onClick={() => {
          setDismissed(true);
          onDismiss();
        }}
        className="text-muted-foreground hover:text-foreground"
        data-ocid={`tailor.keyword_dismiss_button.${index + 1}`}
      >
        <X className="w-3 h-3" />
      </button>
    </motion.span>
  );
}

interface SuggestionCardProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  index: number;
}

function SuggestionCard({ title, icon, children, index }: SuggestionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.4 }}
      className="bg-card border border-border rounded-xl shadow-subtle overflow-hidden"
      data-ocid={`tailor.suggestion_card.${index + 1}`}
    >
      <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-border bg-muted/30">
        <div className="w-6 h-6 rounded-md bg-accent/10 flex items-center justify-center">
          {icon}
        </div>
        <h3 className="font-display font-semibold text-sm text-foreground">
          {title}
        </h3>
      </div>
      <div className="p-5">{children}</div>
    </motion.div>
  );
}

interface BulletSuggestionItemProps {
  suggestion: TailoredSuggestion;
  onApply: () => void;
  index: number;
}

function BulletSuggestionItem({
  suggestion,
  onApply,
  index,
}: BulletSuggestionItemProps) {
  const [dismissed, setDismissed] = useState(false);
  const [applied, setApplied] = useState(false);

  if (dismissed) return null;

  return (
    <motion.div
      layout
      exit={{ opacity: 0, height: 0 }}
      className="border rounded-lg p-3.5 transition-smooth-fast border-border bg-background"
      style={
        applied
          ? {
              borderColor: "oklch(0.62 0.18 160 / 0.3)",
              background: "oklch(0.62 0.18 160 / 0.05)",
            }
          : undefined
      }
      data-ocid={`tailor.improvement.${index + 1}`}
    >
      <p className="text-xs text-muted-foreground mb-1 font-medium">
        {suggestion.reason}
      </p>
      <p className="text-sm text-foreground leading-relaxed">
        {suggestion.suggested}
      </p>
      {!applied && (
        <div className="flex gap-2 mt-3">
          <button
            type="button"
            onClick={() => {
              setApplied(true);
              onApply();
            }}
            className="inline-flex items-center gap-1 text-xs font-medium text-accent bg-accent/10 hover:bg-accent/20 border border-accent/20 px-2.5 py-1.5 rounded-md transition-smooth-fast"
            data-ocid={`tailor.improvement_apply_button.${index + 1}`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Apply
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground bg-muted/50 hover:bg-muted px-2.5 py-1.5 rounded-md transition-smooth-fast"
            data-ocid={`tailor.improvement_dismiss_button.${index + 1}`}
          >
            <X className="w-3.5 h-3.5" />
            Dismiss
          </button>
        </div>
      )}
      {applied && (
        <div className="flex items-center gap-1.5 mt-2">
          <CheckCircle2
            className="w-3.5 h-3.5"
            style={{ color: "oklch(0.62 0.18 160)" }}
          />
          <span
            className="text-xs font-medium"
            style={{ color: "oklch(0.62 0.18 160)" }}
          >
            Applied
          </span>
        </div>
      )}
    </motion.div>
  );
}

interface SummaryBeforeAfterProps {
  suggestion: TailoredSuggestion;
  onApply: () => void;
  index: number;
}

function SummaryBeforeAfter({
  suggestion,
  onApply,
  index,
}: SummaryBeforeAfterProps) {
  const [applied, setApplied] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <motion.div
      layout
      exit={{ opacity: 0, height: 0 }}
      className="flex flex-col gap-2"
      data-ocid={`tailor.summary_suggestion.${index + 1}`}
    >
      {suggestion.original && (
        <div className="rounded-lg p-3 bg-muted/50 border border-border">
          <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-medium mb-1">
            Before
          </p>
          <p className="text-sm text-foreground/70 leading-relaxed">
            {suggestion.original}
          </p>
        </div>
      )}
      <div
        className="rounded-lg p-3 border transition-smooth-fast bg-accent/5 border-accent/20"
        style={
          applied
            ? {
                background: "oklch(0.62 0.18 160 / 0.05)",
                borderColor: "oklch(0.62 0.18 160 / 0.3)",
              }
            : undefined
        }
      >
        <p className="text-[10px] uppercase tracking-wide text-accent font-medium mb-1">
          After
        </p>
        <p className="text-sm text-foreground leading-relaxed">
          {suggestion.suggested}
        </p>
      </div>
      {!applied && (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setApplied(true);
              onApply();
            }}
            className="inline-flex items-center gap-1 text-xs font-medium text-accent bg-accent/10 hover:bg-accent/20 border border-accent/20 px-2.5 py-1.5 rounded-md transition-smooth-fast"
            data-ocid={`tailor.summary_apply_button.${index + 1}`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Apply
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground bg-muted/50 hover:bg-muted px-2.5 py-1.5 rounded-md transition-smooth-fast"
            data-ocid={`tailor.summary_dismiss_button.${index + 1}`}
          >
            <X className="w-3.5 h-3.5" />
            Dismiss
          </button>
        </div>
      )}
      {applied && (
        <div className="flex items-center gap-1.5">
          <CheckCircle2
            className="w-3.5 h-3.5"
            style={{ color: "oklch(0.62 0.18 160)" }}
          />
          <span
            className="text-xs font-medium"
            style={{ color: "oklch(0.62 0.18 160)" }}
          >
            Applied
          </span>
        </div>
      )}
    </motion.div>
  );
}

export function SuggestionsPanel({
  suggestions,
  isLoading,
  onApply,
}: SuggestionsPanelProps) {
  if (isLoading) {
    return (
      <div
        className="flex flex-col gap-4"
        data-ocid="tailor.suggestions_loading_state"
      >
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  if (!suggestions.length) {
    return (
      <div
        className="bg-card border border-dashed border-border rounded-xl p-12 flex flex-col items-center text-center"
        data-ocid="tailor.suggestions_empty_state"
      >
        <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
          <Lightbulb className="w-6 h-6 text-accent/40" />
        </div>
        <p className="font-display font-semibold text-foreground">
          Suggestions will appear here
        </p>
        <p className="text-sm text-muted-foreground mt-1.5 max-w-xs leading-relaxed">
          Paste a job description and click Analyze & Tailor to get personalized
          recommendations
        </p>
      </div>
    );
  }

  const keywords = suggestions.filter((s) => s.section === "skills");
  const experienceSuggestions = suggestions.filter(
    (s) => s.section === "experience",
  );
  const summarySuggestions = suggestions.filter((s) => s.section === "summary");

  return (
    <div className="flex flex-col gap-4" data-ocid="tailor.suggestions_panel">
      {keywords.length > 0 && (
        <SuggestionCard
          title="Keywords to Add"
          icon={<Hash className="w-3.5 h-3.5 text-accent" />}
          index={0}
        >
          <AnimatePresence>
            <div className="flex flex-wrap gap-2">
              {keywords.map((s, i) => (
                <KeywordChip
                  key={`${s.suggested}-${i}`}
                  keyword={s.suggested}
                  onApply={() => onApply(s)}
                  onDismiss={() => {}}
                  index={i}
                />
              ))}
            </div>
          </AnimatePresence>
        </SuggestionCard>
      )}

      {experienceSuggestions.length > 0 && (
        <SuggestionCard
          title="Experience Improvements"
          icon={<TrendingUpIcon />}
          index={1}
        >
          <div className="flex flex-col gap-3">
            <AnimatePresence>
              {experienceSuggestions.map((s, i) => (
                <BulletSuggestionItem
                  key={`${s.section}-${i}`}
                  suggestion={s}
                  onApply={() => onApply(s)}
                  index={i}
                />
              ))}
            </AnimatePresence>
          </div>
        </SuggestionCard>
      )}

      {summarySuggestions.length > 0 && (
        <SuggestionCard
          title="Summary Tone Adjustments"
          icon={<ArrowRightLeft className="w-3.5 h-3.5 text-accent" />}
          index={2}
        >
          <div className="flex flex-col gap-4">
            <AnimatePresence>
              {summarySuggestions.map((s, i) => (
                <SummaryBeforeAfter
                  key={`${s.section}-${i}`}
                  suggestion={s}
                  onApply={() => onApply(s)}
                  index={i}
                />
              ))}
            </AnimatePresence>
          </div>
        </SuggestionCard>
      )}

      {keywords.length === 0 &&
        experienceSuggestions.length === 0 &&
        summarySuggestions.length === 0 && (
          <div
            className="bg-card border border-border rounded-xl p-6 flex items-start gap-3"
            data-ocid="tailor.no_sections_state"
          >
            <AlertCircle className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Analysis complete
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                No specific section improvements found for this job description.
              </p>
            </div>
          </div>
        )}
    </div>
  );
}

function TrendingUpIcon() {
  return (
    <svg
      className="w-3.5 h-3.5 text-accent"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}
