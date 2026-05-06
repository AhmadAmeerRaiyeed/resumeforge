import { Button } from "@/components/shared/Button";
import { Input } from "@/components/shared/Input";
import { Textarea } from "@/components/shared/Textarea";
import type {
  AwardEntry,
  OpenSourceEntry,
  PublicationEntry,
  ResumeSections,
  TechSkillEntry,
  VolunteerEntry,
} from "@/types/resume";
import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

interface Props {
  sections: ResumeSections;
  onChange: (patch: Partial<ResumeSections>) => void;
}

function SectionBlock({
  label,
  expanded,
  onToggle,
  children,
}: {
  label: string;
  expanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="flex items-center justify-between w-full px-4 py-3 bg-muted/20 text-left"
      >
        <span className="text-sm font-display font-semibold text-foreground">
          {label}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-muted-foreground transition-smooth-fast ${expanded ? "rotate-180" : ""}`}
        />
      </button>
      {expanded && <div className="px-4 py-4">{children}</div>}
    </div>
  );
}

export function CreativeSectionsForm({ sections, onChange }: Props) {
  const [open, setOpen] = useState<Set<string>>(new Set());

  const toggle = (k: string) =>
    setOpen((p) => {
      const n = new Set(p);
      n.has(k) ? n.delete(k) : n.add(k);
      return n;
    });

  // --- Volunteer Work ---
  const volunteers = sections.volunteerWork ?? [];
  const addVolunteer = () =>
    onChange({
      volunteerWork: [
        ...volunteers,
        {
          organization: "",
          role: "",
          startDate: "",
          endDate: "",
          description: "",
        },
      ],
    });
  const updateVolunteer = (i: number, patch: Partial<VolunteerEntry>) =>
    onChange({
      volunteerWork: volunteers.map((e, idx) =>
        idx === i ? { ...e, ...patch } : e,
      ),
    });
  const removeVolunteer = (i: number) =>
    onChange({ volunteerWork: volunteers.filter((_, idx) => idx !== i) });

  // --- Tech Skills Proficiency ---
  const techSkills = sections.techSkillsProficiency ?? [];
  const addTechSkill = () =>
    onChange({
      techSkillsProficiency: [
        ...techSkills,
        { skill: "", proficiency: "intermediate" },
      ],
    });
  const updateTechSkill = (i: number, patch: Partial<TechSkillEntry>) =>
    onChange({
      techSkillsProficiency: techSkills.map((e, idx) =>
        idx === i ? { ...e, ...patch } : e,
      ),
    });
  const removeTechSkill = (i: number) =>
    onChange({
      techSkillsProficiency: techSkills.filter((_, idx) => idx !== i),
    });

  const levelLabels = [
    "beginner",
    "intermediate",
    "advanced",
    "expert",
  ] as const;
  const levelToValue = (l: TechSkillEntry["proficiency"]) =>
    levelLabels.indexOf(l) + 1;

  // --- Publications ---
  const publications = sections.publications ?? [];
  const addPub = () =>
    onChange({
      publications: [
        ...publications,
        { title: "", publisher: "", date: "", url: "" },
      ],
    });
  const updatePub = (i: number, patch: Partial<PublicationEntry>) =>
    onChange({
      publications: publications.map((e, idx) =>
        idx === i ? { ...e, ...patch } : e,
      ),
    });
  const removePub = (i: number) =>
    onChange({ publications: publications.filter((_, idx) => idx !== i) });

  // --- Awards ---
  const awards = sections.awards ?? [];
  const addAward = () =>
    onChange({
      awards: [...awards, { title: "", issuer: "", date: "", description: "" }],
    });
  const updateAward = (i: number, patch: Partial<AwardEntry>) =>
    onChange({
      awards: awards.map((e, idx) => (idx === i ? { ...e, ...patch } : e)),
    });
  const removeAward = (i: number) =>
    onChange({ awards: awards.filter((_, idx) => idx !== i) });

  // --- Open Source ---
  const openSource = sections.openSourceContributions ?? [];
  const addOs = () =>
    onChange({
      openSourceContributions: [
        ...openSource,
        { project: "", role: "", description: "", url: "" },
      ],
    });
  const updateOs = (i: number, patch: Partial<OpenSourceEntry>) =>
    onChange({
      openSourceContributions: openSource.map((e, idx) =>
        idx === i ? { ...e, ...patch } : e,
      ),
    });
  const removeOs = (i: number) =>
    onChange({
      openSourceContributions: openSource.filter((_, idx) => idx !== i),
    });

  return (
    <div className="flex flex-col gap-3">
      {/* Volunteer Work */}
      <SectionBlock
        label="Volunteer Work"
        expanded={open.has("volunteer")}
        onToggle={() => toggle("volunteer")}
      >
        <div className="flex flex-col gap-3">
          {volunteers.map((v, i) => (
            <div
              key={v.organization + v.role}
              className="border border-border rounded-md p-3 flex flex-col gap-2 relative"
              data-ocid={`volunteer.item.${i + 1}`}
            >
              <button
                type="button"
                onClick={() => removeVolunteer(i)}
                className="absolute top-2 right-2 p-1 text-destructive"
                aria-label="Delete"
                data-ocid={`volunteer.delete_button.${i + 1}`}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  label="Organization"
                  value={v.organization}
                  onChange={(e) =>
                    updateVolunteer(i, { organization: e.target.value })
                  }
                  placeholder="Red Cross"
                />
                <Input
                  label="Role"
                  value={v.role}
                  onChange={(e) => updateVolunteer(i, { role: e.target.value })}
                  placeholder="Coordinator"
                />
                <Input
                  label="Start Date"
                  value={v.startDate}
                  onChange={(e) =>
                    updateVolunteer(i, { startDate: e.target.value })
                  }
                  placeholder="Jan 2020"
                />
                <Input
                  label="End Date"
                  value={v.endDate}
                  onChange={(e) =>
                    updateVolunteer(i, { endDate: e.target.value })
                  }
                  placeholder="Present"
                />
              </div>
              <Textarea
                label="Description"
                value={v.description}
                onChange={(e) =>
                  updateVolunteer(i, { description: e.target.value })
                }
                rows={2}
                placeholder="What did you do?"
              />
            </div>
          ))}
          <Button
            variant="outline"
            size="sm"
            onClick={addVolunteer}
            className="self-start"
            data-ocid="volunteer.add_button"
          >
            <Plus className="w-4 h-4" />
            Add Volunteer
          </Button>
        </div>
      </SectionBlock>

      {/* Tech Skills Proficiency */}
      <SectionBlock
        label="Tech Skills with Proficiency"
        expanded={open.has("tech")}
        onToggle={() => toggle("tech")}
      >
        <div className="flex flex-col gap-3">
          {techSkills.map((ts, i) => (
            <div
              key={ts.skill}
              className="flex items-center gap-3"
              data-ocid={`techskills.item.${i + 1}`}
            >
              <input
                value={ts.skill}
                onChange={(e) => updateTechSkill(i, { skill: e.target.value })}
                placeholder="e.g. TypeScript"
                className="h-9 flex-1 rounded-md border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                data-ocid={`techskills.skill_input.${i + 1}`}
              />
              <div className="flex flex-col gap-0.5 min-w-[120px]">
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>{ts.proficiency}</span>
                  <span>{levelToValue(ts.proficiency)}/4</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={4}
                  value={levelToValue(ts.proficiency)}
                  onChange={(e) =>
                    updateTechSkill(i, {
                      proficiency: levelLabels[Number(e.target.value) - 1],
                    })
                  }
                  className="w-full accent-primary"
                  data-ocid={`techskills.level_slider.${i + 1}`}
                />
              </div>
              <button
                type="button"
                onClick={() => removeTechSkill(i)}
                className="p-1 text-destructive"
                aria-label="Delete"
                data-ocid={`techskills.delete_button.${i + 1}`}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          <Button
            variant="outline"
            size="sm"
            onClick={addTechSkill}
            className="self-start"
            data-ocid="techskills.add_button"
          >
            <Plus className="w-4 h-4" />
            Add Skill
          </Button>
        </div>
      </SectionBlock>

      {/* Publications */}
      <SectionBlock
        label="Publications"
        expanded={open.has("publications")}
        onToggle={() => toggle("publications")}
      >
        <div className="flex flex-col gap-3">
          {publications.map((pub, i) => (
            <div
              key={pub.title}
              className="border border-border rounded-md p-3 flex flex-col gap-2 relative"
              data-ocid={`publications.item.${i + 1}`}
            >
              <button
                type="button"
                onClick={() => removePub(i)}
                className="absolute top-2 right-2 p-1 text-destructive"
                aria-label="Delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <div className="grid grid-cols-2 gap-2">
                <div className="col-span-2">
                  <Input
                    label="Title"
                    value={pub.title}
                    onChange={(e) => updatePub(i, { title: e.target.value })}
                    placeholder="Publication title"
                  />
                </div>
                <Input
                  label="Publisher"
                  value={pub.publisher}
                  onChange={(e) => updatePub(i, { publisher: e.target.value })}
                  placeholder="IEEE"
                />
                <Input
                  label="Date"
                  value={pub.date}
                  onChange={(e) => updatePub(i, { date: e.target.value })}
                  placeholder="Mar 2023"
                />
                <div className="col-span-2">
                  <Input
                    label="URL"
                    value={pub.url ?? ""}
                    onChange={(e) => updatePub(i, { url: e.target.value })}
                    placeholder="https://doi.org/..."
                  />
                </div>
              </div>
            </div>
          ))}
          <Button
            variant="outline"
            size="sm"
            onClick={addPub}
            className="self-start"
            data-ocid="publications.add_button"
          >
            <Plus className="w-4 h-4" />
            Add Publication
          </Button>
        </div>
      </SectionBlock>

      {/* Awards */}
      <SectionBlock
        label="Awards & Recognition"
        expanded={open.has("awards")}
        onToggle={() => toggle("awards")}
      >
        <div className="flex flex-col gap-3">
          {awards.map((aw, i) => (
            <div
              key={aw.title}
              className="border border-border rounded-md p-3 flex flex-col gap-2 relative"
              data-ocid={`awards.item.${i + 1}`}
            >
              <button
                type="button"
                onClick={() => removeAward(i)}
                className="absolute top-2 right-2 p-1 text-destructive"
                aria-label="Delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  label="Award"
                  value={aw.title}
                  onChange={(e) => updateAward(i, { title: e.target.value })}
                  placeholder="Best Engineer Award"
                />
                <Input
                  label="Issuer"
                  value={aw.issuer}
                  onChange={(e) => updateAward(i, { issuer: e.target.value })}
                  placeholder="Company / Organization"
                />
                <Input
                  label="Date"
                  value={aw.date}
                  onChange={(e) => updateAward(i, { date: e.target.value })}
                  placeholder="Nov 2023"
                />
                <div className="col-span-2">
                  <Input
                    label="Description (optional)"
                    value={aw.description ?? ""}
                    onChange={(e) =>
                      updateAward(i, { description: e.target.value })
                    }
                    placeholder="Brief description"
                  />
                </div>
              </div>
            </div>
          ))}
          <Button
            variant="outline"
            size="sm"
            onClick={addAward}
            className="self-start"
            data-ocid="awards.add_button"
          >
            <Plus className="w-4 h-4" />
            Add Award
          </Button>
        </div>
      </SectionBlock>

      {/* Open Source */}
      <SectionBlock
        label="Open Source Contributions"
        expanded={open.has("opensource")}
        onToggle={() => toggle("opensource")}
      >
        <div className="flex flex-col gap-3">
          {openSource.map((os, i) => (
            <div
              key={os.project}
              className="border border-border rounded-md p-3 flex flex-col gap-2 relative"
              data-ocid={`opensource.item.${i + 1}`}
            >
              <button
                type="button"
                onClick={() => removeOs(i)}
                className="absolute top-2 right-2 p-1 text-destructive"
                aria-label="Delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  label="Project"
                  value={os.project}
                  onChange={(e) => updateOs(i, { project: e.target.value })}
                  placeholder="facebook/react"
                />
                <Input
                  label="Role"
                  value={os.role}
                  onChange={(e) => updateOs(i, { role: e.target.value })}
                  placeholder="Core Contributor"
                />
                <div className="col-span-2">
                  <Textarea
                    label="Description"
                    value={os.description}
                    onChange={(e) =>
                      updateOs(i, { description: e.target.value })
                    }
                    rows={2}
                    placeholder="Describe your contributions..."
                  />
                </div>
                <div className="col-span-2">
                  <Input
                    label="URL"
                    value={os.url ?? ""}
                    onChange={(e) => updateOs(i, { url: e.target.value })}
                    placeholder="https://github.com/..."
                  />
                </div>
              </div>
            </div>
          ))}
          <Button
            variant="outline"
            size="sm"
            onClick={addOs}
            className="self-start"
            data-ocid="opensource.add_button"
          >
            <Plus className="w-4 h-4" />
            Add Contribution
          </Button>
        </div>
      </SectionBlock>
    </div>
  );
}
