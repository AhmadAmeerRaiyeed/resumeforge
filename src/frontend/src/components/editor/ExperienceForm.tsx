import { Button } from "@/components/shared/Button";
import { Input } from "@/components/shared/Input";
import { Textarea } from "@/components/shared/Textarea";
import type { ExperienceEntry } from "@/types/resume";
import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

interface Props {
  data: ExperienceEntry[];
  onChange: (val: ExperienceEntry[]) => void;
}

const blank = (): ExperienceEntry => ({
  company: "",
  title: "",
  startDate: "",
  endDate: "",
  isCurrent: false,
  bullets: [""],
});

export function ExperienceForm({ data, onChange }: Props) {
  const [expanded, setExpanded] = useState<Set<number>>(new Set([0]));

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

  const update = (i: number, patch: Partial<ExperienceEntry>) =>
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

  const setBullet = (ei: number, bi: number, v: string) =>
    update(ei, { bullets: data[ei].bullets.map((b, j) => (j === bi ? v : b)) });

  const addBullet = (ei: number) =>
    update(ei, { bullets: [...data[ei].bullets, ""] });

  const removeBullet = (ei: number, bi: number) =>
    update(ei, { bullets: data[ei].bullets.filter((_, j) => j !== bi) });

  return (
    <div className="flex flex-col gap-3">
      {data.map((entry, i) => (
        <div
          key={entry.company + entry.title}
          className="border border-border rounded-lg overflow-hidden"
          data-ocid={`experience.item.${i + 1}`}
        >
          <div className="flex items-center justify-between px-4 py-3 bg-muted/30">
            <button
              type="button"
              onClick={() => toggle(i)}
              className="flex-1 text-left text-sm font-display font-medium text-foreground truncate"
            >
              {entry.company || entry.title || `Experience ${i + 1}`}
            </button>
            <div className="flex items-center gap-1 ml-2">
              <button
                type="button"
                onClick={() => moveUp(i)}
                disabled={i === 0}
                className="p-1 text-muted-foreground hover:text-foreground disabled:opacity-30"
                aria-label="Move up"
                data-ocid={`experience.move_up.${i + 1}`}
              >
                <ChevronUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => moveDown(i)}
                disabled={i === data.length - 1}
                className="p-1 text-muted-foreground hover:text-foreground disabled:opacity-30"
                aria-label="Move down"
                data-ocid={`experience.move_down.${i + 1}`}
              >
                <ChevronDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => remove(i)}
                className="p-1 text-destructive hover:opacity-80"
                aria-label="Delete"
                data-ocid={`experience.delete_button.${i + 1}`}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {expanded.has(i) && (
            <div className="px-4 py-4 flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Company"
                  value={entry.company}
                  onChange={(e) => update(i, { company: e.target.value })}
                  placeholder="Acme Corp"
                  data-ocid={`experience.company_input.${i + 1}`}
                />
                <Input
                  label="Job Title"
                  value={entry.title}
                  onChange={(e) => update(i, { title: e.target.value })}
                  placeholder="Senior Engineer"
                  data-ocid={`experience.title_input.${i + 1}`}
                />
                <Input
                  label="Start Date"
                  value={entry.startDate}
                  onChange={(e) => update(i, { startDate: e.target.value })}
                  placeholder="Jan 2022"
                  data-ocid={`experience.start_date_input.${i + 1}`}
                />
                <div className="flex flex-col gap-1.5">
                  <Input
                    label="End Date"
                    value={entry.isCurrent ? "Present" : entry.endDate}
                    onChange={(e) => update(i, { endDate: e.target.value })}
                    placeholder="Dec 2024"
                    disabled={entry.isCurrent}
                    data-ocid={`experience.end_date_input.${i + 1}`}
                  />
                  <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
                    <input
                      type="checkbox"
                      checked={entry.isCurrent}
                      onChange={(e) =>
                        update(i, {
                          isCurrent: e.target.checked,
                          endDate: e.target.checked ? "" : entry.endDate,
                        })
                      }
                      className="rounded border-input"
                      data-ocid={`experience.current_checkbox.${i + 1}`}
                    />
                    Currently working here
                  </label>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-sm font-display font-medium text-foreground">
                  Bullet Points
                </p>
                {entry.bullets.map((b, bi) => (
                  <div
                    key={`${bi}-${b.slice(0, 8)}`}
                    className="flex gap-2 items-start"
                  >
                    <Textarea
                      value={b}
                      onChange={(e) => setBullet(i, bi, e.target.value)}
                      placeholder="Achieved X by doing Y, resulting in Z..."
                      rows={2}
                      className="flex-1 text-sm"
                      data-ocid={`experience.bullet_textarea.${i + 1}.${bi + 1}`}
                    />
                    <button
                      type="button"
                      onClick={() => removeBullet(i, bi)}
                      disabled={entry.bullets.length === 1}
                      className="mt-1 p-1.5 text-destructive hover:opacity-80 disabled:opacity-30"
                      aria-label="Remove bullet"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addBullet(i)}
                  className="text-xs text-accent hover:opacity-80 font-display font-medium self-start"
                >
                  + Add bullet
                </button>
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
        data-ocid="experience.add_button"
      >
        <Plus className="w-4 h-4" />
        Add Experience
      </Button>
    </div>
  );
}
