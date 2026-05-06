import { TemplatePreview } from "@/components/TemplatePreview";
import type { TemplateDef } from "@/types/resume";
import { Check, Zap } from "lucide-react";

const CATEGORY_COLORS: Record<string, string> = {
  Modern:
    "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800",
  Minimal: "bg-muted text-muted-foreground border-border",
  Creative:
    "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800",
  "ATS-Friendly":
    "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/60 dark:text-green-300 dark:border-green-800",
  Executive:
    "bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-950/60 dark:text-yellow-300 dark:border-yellow-800",
  Technical:
    "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800",
  Academic:
    "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800",
  Professional: "bg-muted text-muted-foreground border-border",
};

const COLOR_SCHEME_DOTS: Record<string, string[]> = {
  "modern-pro": ["#2d3a8c", "#4f5fc0", "#e8eaf6", "#1a1a2e"],
  "clean-minimal": ["#222", "#555", "#eee", "#888"],
  "creative-sidebar": ["#1a4a3a", "#2d7d5e", "#e8f5ef", "#333"],
  "ats-optimized": ["#000", "#333", "#f5f5f5", "#777"],
  "executive-dark": ["#1a1a1a", "#c9a84c", "#111", "#888"],
  "tech-engineer": ["#0f172a", "#7dd3fc", "#1e40af", "#a78bfa"],
  "academic-scholar": ["#1a1a1a", "#444", "#f9f9f9", "#666"],
  "startup-bold": ["#ff4757", "#fff", "#ff6b81", "#333"],
  "classic-professional": ["#2c2c2c", "#666", "#f8f7f4", "#aaa"],
  "two-column-grid": ["#4361ee", "#f0f4ff", "#e5e7eb", "#666"],
  "compact-dense": ["#333", "#555", "#fafafa", "#888"],
  "creative-artisan": ["#d4633a", "#e8952e", "#f5c842", "#fdf8f2"],
};

interface TemplateCardProps {
  template: TemplateDef;
  index: number;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onUse: (id: string) => void;
}

export function TemplateCard({
  template,
  index,
  isSelected,
  onSelect,
  onUse,
}: TemplateCardProps) {
  const categoryClass =
    CATEGORY_COLORS[template.category] ??
    "bg-muted text-muted-foreground border-border";
  const dots = COLOR_SCHEME_DOTS[template.id] ?? [
    "#888",
    "#aaa",
    "#ccc",
    "#eee",
  ];

  return (
    <button
      type="button"
      tabIndex={0}
      data-ocid={`templates.item.${index}`}
      onClick={() => onSelect(template.id)}
      onKeyDown={(e) => e.key === "Enter" && onSelect(template.id)}
      className={`group relative rounded-xl border bg-card overflow-hidden cursor-pointer transition-all duration-200 hover:-translate-y-0.5 text-left w-full ${
        isSelected
          ? "ring-2 ring-primary border-primary shadow-elevated"
          : "border-border hover:border-primary/40 hover:shadow-[0_8px_24px_-6px_rgba(0,0,0,0.12)]"
      }`}
    >
      {/* Selected check badge */}
      {isSelected && (
        <div className="absolute top-2.5 right-2.5 z-20 w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-sm">
          <Check className="w-3.5 h-3.5 text-primary-foreground" />
        </div>
      )}

      {/* Live miniature preview pane */}
      <div className="aspect-[3/4] relative overflow-hidden bg-white">
        <TemplatePreview templateId={template.id} />

        {/* Hover overlay with CTA */}
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-all duration-200 flex items-center justify-center">
          <button
            type="button"
            data-ocid={`templates.use_button.${index}`}
            onClick={(e) => {
              e.stopPropagation();
              onUse(template.id);
            }}
            className="opacity-0 group-hover:opacity-100 transition-all duration-200 translate-y-2 group-hover:translate-y-0 bg-primary text-primary-foreground text-xs font-display font-semibold px-4 py-2 rounded-lg shadow-elevated flex items-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5" />
            Use Template
          </button>
        </div>
      </div>

      {/* Card metadata */}
      <div className="p-3">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-display font-semibold text-[13px] text-foreground leading-tight truncate">
            {template.name}
          </h3>
          <span
            className={`flex-shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full border ${categoryClass}`}
          >
            {template.category}
          </span>
        </div>

        <p className="text-[11px] text-muted-foreground leading-snug line-clamp-2 mb-2.5">
          {template.description}
        </p>

        {/* Color scheme dots */}
        <div className="flex items-center gap-1.5">
          {dots.map((color) => (
            <div
              key={color}
              className="w-3.5 h-3.5 rounded-full border border-border/50 shadow-sm flex-shrink-0"
              style={{ background: color }}
            />
          ))}
          <span className="text-[10px] text-muted-foreground ml-auto">
            {template.colorScheme}
          </span>
        </div>
      </div>
    </button>
  );
}
