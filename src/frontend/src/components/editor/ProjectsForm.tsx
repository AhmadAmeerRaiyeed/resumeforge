import { Button } from "@/components/shared/Button";
import { Input } from "@/components/shared/Input";
import { Textarea } from "@/components/shared/Textarea";
import type { ProjectEntry } from "@/types/resume";
import { ChevronDown, ChevronUp, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";

interface Props {
  data: ProjectEntry[];
  onChange: (val: ProjectEntry[]) => void;
}

const blank = (): ProjectEntry => ({
  name: "",
  description: "",
  technologies: [],
  url: "",
});

export function ProjectsForm({ data, onChange }: Props) {
  const [expanded, setExpanded] = useState<Set<number>>(new Set([0]));
  const [techDraft, setTechDraft] = useState<Record<number, string>>({});

  const toggle = (i: number) =>
    setExpanded((p) => {
      const n = new Set(p);
      n.has(i) ? n.delete(i) : n.add(i);
      return n;
    });

  const add = () => {
    const next = [...data, blank()];
    onChange(next);
    setExpanded((p) => new Set([...p, next.length - 1]));
  };

  const remove = (i: number) => {
    onChange(data.filter((_, idx) => idx !== i));
    setExpanded((p) => {
      const n = new Set<number>();
      for (const v of p) {
        if (v < i) n.add(v);
        else if (v > i) n.add(v - 1);
      }
      return n;
    });
  };

  const update = (i: number, patch: Partial<ProjectEntry>) =>
    onChange(data.map((e, idx) => (idx === i ? { ...e, ...patch } : e)));

  const moveUp = (i: number) => {
    if (i === 0) return;
    const next = [...data];
    [next[i - 1], next[i]] = [next[i], next[i - 1]];
    onChange(next);
  };

  const moveDown = (i: number) => {
    if (i === data.length - 1) return;
    const next = [...data];
    [next[i], next[i + 1]] = [next[i + 1], next[i]];
    onChange(next);
  };

  const addTech = (i: number) => {
    const t = techDraft[i]?.trim();
    if (t && !data[i].technologies.includes(t)) {
      update(i, { technologies: [...data[i].technologies, t] });
    }
    setTechDraft((p) => ({ ...p, [i]: "" }));
  };

  const removeTech = (i: number, t: string) =>
    update(i, { technologies: data[i].technologies.filter((x) => x !== t) });

  return (
    <div className="flex flex-col gap-3">
      {data.map((entry, i) => (
        <div
          key={entry.name}
          className="border border-border rounded-lg overflow-hidden"
          data-ocid={`projects.item.${i + 1}`}
        >
          <div className="flex items-center justify-between px-4 py-3 bg-muted/30">
            <button
              type="button"
              onClick={() => toggle(i)}
              className="flex-1 text-left text-sm font-display font-medium text-foreground truncate"
            >
              {entry.name || `Project ${i + 1}`}
            </button>
            <div className="flex items-center gap-1 ml-2">
              <button
                type="button"
                onClick={() => moveUp(i)}
                disabled={i === 0}
                className="p-1 text-muted-foreground hover:text-foreground disabled:opacity-30"
                aria-label="Move up"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => moveDown(i)}
                disabled={i === data.length - 1}
                className="p-1 text-muted-foreground hover:text-foreground disabled:opacity-30"
                aria-label="Move down"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => remove(i)}
                className="p-1 text-destructive hover:opacity-80"
                aria-label="Delete"
                data-ocid={`projects.delete_button.${i + 1}`}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {expanded.has(i) && (
            <div className="px-4 py-4 flex flex-col gap-3">
              <Input
                label="Project Name"
                value={entry.name}
                onChange={(e) => update(i, { name: e.target.value })}
                placeholder="My Awesome App"
                data-ocid={`projects.name_input.${i + 1}`}
              />
              <Textarea
                label="Description"
                value={entry.description}
                onChange={(e) => update(i, { description: e.target.value })}
                placeholder="Describe what this project does and your role..."
                rows={3}
                data-ocid={`projects.description_textarea.${i + 1}`}
              />
              <Input
                label="URL (optional)"
                value={entry.url ?? ""}
                onChange={(e) => update(i, { url: e.target.value })}
                placeholder="https://myproject.com"
                data-ocid={`projects.url_input.${i + 1}`}
              />
              <div className="flex flex-col gap-2">
                <p className="text-sm font-display font-medium text-foreground">
                  Technologies
                </p>
                <div className="flex gap-2">
                  <input
                    value={techDraft[i] ?? ""}
                    onChange={(e) =>
                      setTechDraft((p) => ({ ...p, [i]: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addTech(i);
                      }
                    }}
                    placeholder="React, TypeScript..."
                    className="h-8 flex-1 rounded-md border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    data-ocid={`projects.tech_input.${i + 1}`}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => addTech(i)}
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </Button>
                </div>
                {entry.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {entry.technologies.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent/10 text-accent text-xs font-display"
                      >
                        {t}
                        <button
                          type="button"
                          onClick={() => removeTech(i, t)}
                          aria-label={`Remove ${t}`}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      ))}

      <Button
        variant="outline"
        size="sm"
        onClick={add}
        className="self-start"
        data-ocid="projects.add_button"
      >
        <Plus className="w-4 h-4" />
        Add Project
      </Button>
    </div>
  );
}
