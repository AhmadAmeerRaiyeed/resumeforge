import type { TailoringSession } from "@/types/resume";
import { Calendar, ChevronRight, Clock, History } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface PreviousSessionsProps {
  sessions: TailoringSession[];
  isLoading: boolean;
  onLoad: (session: TailoringSession) => void;
}

function getScoreColor(score: number): string {
  if (score >= 75) return "text-emerald-500 dark:text-emerald-400";
  if (score >= 50) return "text-amber-500 dark:text-amber-400";
  return "text-red-500 dark:text-red-400";
}

function getScoreBadgeBg(score: number): string {
  if (score >= 75) return "bg-emerald-500/10 border-emerald-500/25";
  if (score >= 50) return "bg-amber-500/10 border-amber-500/25";
  return "bg-red-500/10 border-red-500/25";
}

function formatDate(ts: bigint): string {
  const ms = Number(ts) / 1_000_000;
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function excerptJobDescription(jd: string, maxLen = 90): string {
  if (jd.length <= maxLen) return jd;
  return `${jd.slice(0, maxLen).trimEnd()}…`;
}

export function PreviousSessions({
  sessions,
  isLoading,
  onLoad,
}: PreviousSessionsProps) {
  return (
    <section
      className="mt-10 pt-8 border-t border-border"
      data-ocid="tailor.previous_sessions_section"
    >
      <div className="flex items-center gap-2.5 mb-5">
        <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center">
          <History className="w-4 h-4 text-muted-foreground" />
        </div>
        <h2 className="font-display font-semibold text-base text-foreground">
          Previous Tailoring Sessions
        </h2>
        {sessions.length > 0 && (
          <span className="ml-auto text-xs text-muted-foreground">
            {sessions.length} session{sessions.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {isLoading && (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
          data-ocid="tailor.sessions_loading_state"
        >
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="bg-card border border-border rounded-xl p-4 animate-pulse"
            >
              <div className="h-3 bg-muted rounded w-4/5 mb-2" />
              <div className="h-3 bg-muted rounded w-3/5 mb-4" />
              <div className="flex gap-2">
                <div className="h-5 bg-muted rounded w-12" />
                <div className="h-5 bg-muted rounded w-16" />
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && sessions.length === 0 && (
        <div
          className="bg-card border border-dashed border-border rounded-xl p-8 text-center"
          data-ocid="tailor.sessions_empty_state"
        >
          <Clock className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">
            No previous sessions yet. Run your first analysis above.
          </p>
        </div>
      )}

      {!isLoading && sessions.length > 0 && (
        <AnimatePresence mode="popLayout">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {sessions.map((session, i) => (
              <motion.div
                key={`${session.resumeId}-${i}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.35 }}
                className="bg-card border border-border rounded-xl p-4 hover:shadow-subtle transition-smooth-fast group flex flex-col gap-3"
                data-ocid={`tailor.session_card.${i + 1}`}
              >
                <p className="text-sm text-foreground leading-snug line-clamp-2">
                  {excerptJobDescription(session.jobDescription)}
                </p>

                <div className="flex items-center gap-2 flex-wrap">
                  <div
                    className={`inline-flex items-center gap-1 border rounded-full px-2 py-0.5 text-xs font-semibold ${getScoreBadgeBg(
                      session.matchScore,
                    )} ${getScoreColor(session.matchScore)}`}
                    data-ocid={`tailor.session_score.${i + 1}`}
                  >
                    {session.matchScore}% match
                  </div>

                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground ml-auto">
                    <Calendar className="w-3 h-3" />
                    {formatDate(session.createdAt)}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-border">
                  <span className="text-xs text-muted-foreground">
                    {session.suggestions.length} suggestion
                    {session.suggestions.length !== 1 ? "s" : ""}
                  </span>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-xs text-accent font-medium hover:text-accent/80 transition-smooth-fast"
                    onClick={(e) => {
                      e.stopPropagation();
                      onLoad(session);
                    }}
                    data-ocid={`tailor.session_load_button.${i + 1}`}
                  >
                    Load
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-smooth-fast" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      )}
    </section>
  );
}
