import { cn } from "@/lib/utils";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = { sm: "w-4 h-4", md: "w-6 h-6", lg: "w-9 h-9" };

export function Spinner({ size = "md", className }: SpinnerProps) {
  return (
    <output
      className={cn(
        "inline-flex items-center justify-center animate-spin text-accent",
        sizes[size],
        className,
      )}
      aria-label="Loading"
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <title>Loading</title>
        <circle
          className="opacity-20"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          className="opacity-80"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>
    </output>
  );
}
