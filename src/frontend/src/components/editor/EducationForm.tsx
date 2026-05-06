import { Button } from "@/components/shared/Button";
import { Input } from "@/components/shared/Input";
import type { EducationEntry } from "@/types/resume";
import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

interface Props {
  data: EducationEntry[];
  onChange: (val: EducationEntry[]) => void;
}

const blank = (): EducationEntry => ({
  institution: "",
  degree: "",
  field: "",
  startDate: "",
  endDate: "",
  gpa: "",
});

export function EducationForm({ data, onChange }: Props) {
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

  const update = (i: number, patch: Partial<EducationEntry>) =>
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

  return (
    <div className="flex flex-col gap-3">
      {data.map((entry, i) => (
        <div
          key={entry.institution + entry.degree}
          className="border border-border rounded-lg overflow-hidden"
          data-ocid={`education.item.${i + 1}`}
        >
          <div className="flex items-center justify-between px-4 py-3 bg-muted/30">
            <button
              type="button"
              onClick={() => toggle(i)}
              className="flex-1 text-left text-sm font-display font-medium text-foreground truncate"
            >
              {entry.institution || entry.degree || `Education ${i + 1}`}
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
                data-ocid={`education.delete_button.${i + 1}`}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {expanded.has(i) && (
            <div className="px-4 py-4 grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <Input
                  label="Institution"
                  value={entry.institution}
                  onChange={(e) => update(i, { institution: e.target.value })}
                  placeholder="MIT"
                  data-ocid={`education.institution_input.${i + 1}`}
                />
              </div>
              <Input
                label="Degree"
                value={entry.degree}
                onChange={(e) => update(i, { degree: e.target.value })}
                placeholder="Bachelor of Science"
                data-ocid={`education.degree_input.${i + 1}`}
              />
              <Input
                label="Field of Study"
                value={entry.field}
                onChange={(e) => update(i, { field: e.target.value })}
                placeholder="Computer Science"
                data-ocid={`education.field_input.${i + 1}`}
              />
              <Input
                label="Start Date"
                value={entry.startDate}
                onChange={(e) => update(i, { startDate: e.target.value })}
                placeholder="Sep 2018"
                data-ocid={`education.start_date_input.${i + 1}`}
              />
              <Input
                label="End Date"
                value={entry.endDate}
                onChange={(e) => update(i, { endDate: e.target.value })}
                placeholder="Jun 2022"
                data-ocid={`education.end_date_input.${i + 1}`}
              />
              <div className="col-span-2">
                <Input
                  label="GPA (optional)"
                  value={entry.gpa ?? ""}
                  onChange={(e) => update(i, { gpa: e.target.value })}
                  placeholder="3.9 / 4.0"
                  data-ocid={`education.gpa_input.${i + 1}`}
                />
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
        data-ocid="education.add_button"
      >
        <Plus className="w-4 h-4" />
        Add Education
      </Button>
    </div>
  );
}
