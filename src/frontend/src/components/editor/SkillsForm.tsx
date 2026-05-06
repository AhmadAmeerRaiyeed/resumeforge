import { Button } from "@/components/shared/Button";
import type { SkillGroup } from "@/types/resume";
import { Plus, X } from "lucide-react";
import { useRef, useState } from "react";

interface Props {
  data: SkillGroup[];
  onChange: (val: SkillGroup[]) => void;
}

export function SkillsForm({ data, onChange }: Props) {
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Flatten all skills from all groups for display; manage under "General" group
  const allSkills = data.flatMap((g) => g.skills);

  const add = () => {
    const trimmed = draft.trim();
    if (!trimmed || allSkills.includes(trimmed)) {
      setDraft("");
      return;
    }
    const generalIdx = data.findIndex((g) => g.category === "General");
    if (generalIdx >= 0) {
      onChange(
        data.map((g, i) =>
          i === generalIdx ? { ...g, skills: [...g.skills, trimmed] } : g,
        ),
      );
    } else {
      onChange([...data, { category: "General", skills: [trimmed] }]);
    }
    setDraft("");
    inputRef.current?.focus();
  };

  const remove = (skill: string) => {
    onChange(
      data
        .map((g) => ({ ...g, skills: g.skills.filter((s) => s !== skill) }))
        .filter((g) => g.skills.length > 0),
    );
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      add();
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKey}
          placeholder="Add a skill (press Enter)"
          className="h-9 flex-1 rounded-md border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth-fast"
          data-ocid="skills.input"
        />
        <Button
          variant="outline"
          size="sm"
          onClick={add}
          disabled={!draft.trim()}
          data-ocid="skills.add_button"
        >
          <Plus className="w-4 h-4" />
          Add
        </Button>
      </div>

      {allSkills.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {allSkills.map((skill, i) => (
            <span
              key={skill}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-display font-medium"
              data-ocid={`skills.item.${i + 1}`}
            >
              {skill}
              <button
                type="button"
                onClick={() => remove(skill)}
                aria-label={`Remove ${skill}`}
                className="hover:text-destructive transition-colors"
                data-ocid={`skills.delete_button.${i + 1}`}
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      ) : (
        <p
          className="text-xs text-muted-foreground"
          data-ocid="skills.empty_state"
        >
          No skills added yet.
        </p>
      )}
    </div>
  );
}
