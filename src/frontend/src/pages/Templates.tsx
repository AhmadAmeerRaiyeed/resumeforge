import { CreateResumeModal } from "@/components/CreateResumeModal";
import { TemplateCard } from "@/components/TemplateCard";
import { useTemplates } from "@/hooks/useTemplates";
import type { TemplateDef } from "@/types/resume";
import { LayoutTemplate, Search, X, Zap } from "lucide-react";
import { useState } from "react";

const CATEGORIES = [
  "All",
  "Modern",
  "Minimal",
  "Creative",
  "ATS-Friendly",
  "Executive",
  "Technical",
  "Academic",
];

const TEMPLATE_DEFS: TemplateDef[] = [
  {
    id: "modern-pro",
    name: "Modern Pro",
    category: "Modern",
    description:
      "Bold gradient header with clean typography. Great for tech and product roles.",
    colorScheme: "Indigo + White",
  },
  {
    id: "clean-minimal",
    name: "Clean Minimal",
    category: "Minimal",
    description:
      "Timeless serif design with generous whitespace. Universally accepted by all industries.",
    colorScheme: "Black + White",
  },
  {
    id: "creative-sidebar",
    name: "Creative Sidebar",
    category: "Creative",
    description:
      "Dark green sidebar with contact info and skills. Eye-catching and highly readable.",
    colorScheme: "Forest + White",
  },
  {
    id: "ats-optimized",
    name: "ATS Optimized",
    category: "ATS-Friendly",
    description:
      "Monospace layout structured for applicant tracking systems. Maximum parse accuracy.",
    colorScheme: "Pure Black",
  },
  {
    id: "executive-dark",
    name: "Executive Dark",
    category: "Executive",
    description:
      "Gold accents on charcoal. Commands attention for senior leadership positions.",
    colorScheme: "Charcoal + Gold",
  },
  {
    id: "tech-engineer",
    name: "Tech Engineer",
    category: "Technical",
    description:
      "Dark IDE-inspired theme with code-style formatting. Perfect for software engineers.",
    colorScheme: "Midnight + Cyan",
  },
  {
    id: "academic-scholar",
    name: "Academic Scholar",
    category: "Academic",
    description:
      "Double-rule dividers and small-caps headings. Suited for research and academia.",
    colorScheme: "Classic Ivory",
  },
  {
    id: "startup-bold",
    name: "Startup Bold",
    category: "Creative",
    description:
      "Red header with bold typography and pill-shaped skill badges. High energy and memorable.",
    colorScheme: "Red + White",
  },
  {
    id: "classic-professional",
    name: "Classic Professional",
    category: "Minimal",
    description:
      "Palatino serif with centered header and spaced caps. Traditional and authoritative.",
    colorScheme: "Charcoal + Ivory",
  },
  {
    id: "two-column-grid",
    name: "Two-Column Grid",
    category: "Modern",
    description:
      "Split layout with skill bars and experience. Efficient use of space for dense CVs.",
    colorScheme: "Blue + Light Gray",
  },
  {
    id: "compact-dense",
    name: "Compact Dense",
    category: "Minimal",
    description:
      "Maximum information density with tabular layout. Fits more in less space.",
    colorScheme: "Dark Gray + White",
  },
  {
    id: "creative-artisan",
    name: "Creative Artisan",
    category: "Creative",
    description:
      "Warm gradient header with orange-to-gold palette. Stands out in creative fields.",
    colorScheme: "Amber + Cream",
  },
];

export function Templates() {
  const { data: backendTemplates, isLoading } = useTemplates();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [modalTemplateId, setModalTemplateId] = useState<string | null>(null);

  // Merge backend templates with local definitions; local definitions are the source of truth for UI.
  const allTemplates: TemplateDef[] = TEMPLATE_DEFS.map((def) => {
    const backendMatch = (backendTemplates ?? []).find((t) => t.id === def.id);
    return backendMatch ?? def;
  });

  const filtered = allTemplates.filter(
    (t) =>
      (activeCategory === "All" || t.category === activeCategory) &&
      t.name.toLowerCase().includes(search.toLowerCase()),
  );

  const modalTemplate = modalTemplateId
    ? (allTemplates.find((t) => t.id === modalTemplateId) ?? null)
    : null;

  const handleUse = (id: string) => {
    setSelectedId(id);
    setModalTemplateId(id);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground tracking-tight">
          Resume Templates
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          12 professionally designed templates — click any to select, hover to
          preview
        </p>
      </div>

      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-7">
        <div className="relative flex-shrink-0 w-56">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <input
            data-ocid="templates.search_input"
            className="h-9 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth-fast"
            placeholder="Search templates…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              data-ocid={`templates.filter.${cat.toLowerCase().replace(/[^a-z0-9]/g, "_")}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-display font-medium rounded-md border transition-smooth-fast ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="sm:ml-auto flex items-center">
          <span className="text-xs text-muted-foreground">
            {filtered.length} template{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* Grid */}
      {isLoading ? (
        <div
          className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5"
          data-ocid="templates.loading_state"
        >
          {Array.from({ length: 12 }, (_, idx) => idx).map((i) => (
            <div
              key={i}
              className="rounded-xl border border-border bg-card overflow-hidden animate-pulse"
            >
              <div className="aspect-[3/4] bg-muted" />
              <div className="p-3 space-y-2">
                <div className="h-3 bg-muted rounded w-3/4" />
                <div className="h-2.5 bg-muted rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="text-center py-20 text-muted-foreground flex flex-col items-center gap-3"
          data-ocid="templates.empty_state"
        >
          <LayoutTemplate className="w-10 h-10 opacity-30" />
          <p className="font-display font-medium">
            No templates match your search.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveCategory("All");
            }}
            className="text-sm text-primary hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((t, i) => (
            <TemplateCard
              key={t.id}
              template={t}
              index={i + 1}
              isSelected={selectedId === t.id}
              onSelect={setSelectedId}
              onUse={handleUse}
            />
          ))}
        </div>
      )}

      {/* Sticky action bar when a template is selected */}
      {selectedId && !modalTemplate && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
          <div className="bg-card border border-border shadow-elevated rounded-xl px-5 py-3 flex items-center gap-4 pointer-events-auto">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <p className="text-sm font-display font-medium text-foreground">
                {allTemplates.find((t) => t.id === selectedId)?.name ??
                  "Template"}{" "}
                selected
              </p>
            </div>
            <button
              type="button"
              data-ocid="templates.use_button"
              onClick={() => setModalTemplateId(selectedId)}
              className="bg-primary text-primary-foreground text-sm font-display font-semibold px-4 py-2 rounded-lg hover:bg-primary/90 transition-smooth-fast flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5" />
              Use This Template
            </button>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="p-1.5 rounded text-muted-foreground hover:text-foreground transition-smooth-fast"
              aria-label="Deselect"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Create resume modal */}
      <CreateResumeModal
        template={modalTemplate}
        onClose={() => setModalTemplateId(null)}
      />
    </div>
  );
}
