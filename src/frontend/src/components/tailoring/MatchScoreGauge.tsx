import { motion } from "motion/react";

interface MatchScoreGaugeProps {
  score: number;
}

function getScoreColor(score: number): { color: string } {
  if (score >= 75) return { color: "oklch(0.62 0.18 160)" };
  if (score >= 50) return { color: "oklch(0.75 0.18 70)" };
  return { color: "oklch(0.62 0.22 25)" };
}

function getScoreBarColor(score: number): string {
  if (score >= 75) return "oklch(0.62 0.18 160)";
  if (score >= 50) return "oklch(0.75 0.18 70)";
  return "oklch(0.62 0.22 25)";
}

function getScoreLabel(score: number): string {
  if (score >= 75) return "Strong Match";
  if (score >= 50) return "Moderate Match";
  return "Low Match";
}

const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function MatchScoreGauge({ score }: MatchScoreGaugeProps) {
  const clampedScore = Math.min(100, Math.max(0, score));
  const strokeDashoffset = CIRCUMFERENCE - (clampedScore / 100) * CIRCUMFERENCE;

  const circleColor =
    clampedScore >= 75
      ? "oklch(0.62 0.18 160)"
      : clampedScore >= 50
        ? "oklch(0.75 0.18 70)"
        : "oklch(0.62 0.22 25)";

  return (
    <div
      className="bg-card border border-border rounded-xl shadow-elevated p-6"
      data-ocid="tailor.match_score_card"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-36 h-36">
          <svg
            className="w-full h-full -rotate-90"
            viewBox="0 0 128 128"
            aria-hidden="true"
          >
            {/* Track */}
            <circle
              cx="64"
              cy="64"
              r={RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              className="text-muted"
            />
            {/* Progress */}
            <motion.circle
              cx="64"
              cy="64"
              r={RADIUS}
              fill="none"
              stroke={circleColor}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              initial={{ strokeDashoffset: CIRCUMFERENCE }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
          </svg>
          {/* Center number */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              className="font-display font-bold text-3xl leading-none"
              style={getScoreColor(clampedScore)}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.4 }}
            >
              {clampedScore}
            </motion.span>
            <span className="text-xs text-muted-foreground font-medium mt-0.5">
              / 100
            </span>
          </div>
        </div>

        <div className="text-center">
          <span
            className="font-display font-semibold text-base"
            style={getScoreColor(clampedScore)}
          >
            {getScoreLabel(clampedScore)}
          </span>
          <p className="text-xs text-muted-foreground mt-0.5">
            Resume–Job Description Match
          </p>
        </div>

        {/* Linear bar */}
        <div className="w-full">
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: getScoreBarColor(clampedScore) }}
              initial={{ width: 0 }}
              animate={{ width: `${clampedScore}%` }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-[10px] text-muted-foreground">0%</span>
            <span className="text-[10px] text-muted-foreground">100%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
