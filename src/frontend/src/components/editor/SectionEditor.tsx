import { ContactForm } from "@/components/editor/ContactForm";
import { CreativeSectionsForm } from "@/components/editor/CreativeSectionsForm";
import { EducationForm } from "@/components/editor/EducationForm";
import { ExperienceForm } from "@/components/editor/ExperienceForm";
import { ProjectsForm } from "@/components/editor/ProjectsForm";
import { SkillsForm } from "@/components/editor/SkillsForm";
import { Input } from "@/components/shared/Input";
import { Textarea } from "@/components/shared/Textarea";
import type { CertificationEntry, ResumeSections } from "@/types/resume";
import { ChevronDown, ChevronUp, GripVertical } from "lucide-react";
import { useState } from "react";

const CORE_SECTIONS = [
  { key: "contact", label: "Contact Info" },
  { key: "summary", label: "Professional Summary" },
  { key: "experience", label: "Work Experience" },
  { key: "education", label: "Education" },
  { key: "skills", label: "Skills" },
  { key: "projects", label: "Projects" },
  { key: "certifications", label: "Certifications" },
  { key: "languages", label: "Languages" },
] as const;

interface Props {
  sections: ResumeSections;
  onChange: (s: ResumeSections) => void;
}

type SectionKey = (typeof CORE_SECTIONS)[number]["key"];

export function SectionEditor({ sections, onChange }: Props) {
  const [order, setOrder] = useState<SectionKey[]>(
    CORE_SECTIONS.map((s) => s.key),
  );
  const [open, setOpen] = useState<Set<string>>(
    new Set(["contact", "summary"]),
  );

  const toggle = (k: string) =>
    setOpen((p) => {
      const n = new Set(p);
      n.has(k) ? n.delete(k) : n.add(k);
      return n;
    });

  const moveUp = (i: number) => {
    if (i === 0) return;
    setOrder((prev) => {
      const next = [...prev];
      [next[i - 1], next[i]] = [next[i], next[i - 1]];
      return next;
    });
  };

  const moveDown = (i: number) => {
    if (i === order.length - 1) return;
    setOrder((prev) => {
      const next = [...prev];
      [next[i], next[i + 1]] = [next[i + 1], next[i]];
      return next;
    });
  };

  const patch = (patch: Partial<ResumeSections>) =>
    onChange({ ...sections, ...patch });

  // Certifications helpers
  const certs = sections.certifications ?? [];
  const langs = sections.languages ?? [];

  return (
    <div className="flex flex-col gap-2">
      {order.map((key, i) => {
        const label = CORE_SECTIONS.find((s) => s.key === key)?.label ?? key;
        const isOpen = open.has(key);
        return (
          <div
            key={key}
            className="rounded-lg border border-border overflow-hidden bg-card"
            data-ocid={`section.${key}`}
          >
            <div className="flex items-center bg-muted/20">
              <span className="pl-3 pr-1 text-muted-foreground/40">
                <GripVertical className="w-4 h-4" />
              </span>
              <button
                type="button"
                onClick={() => toggle(key)}
                className="flex-1 flex items-center justify-between px-3 py-3 text-left hover:bg-muted/30 transition-smooth-fast"
                data-ocid={`section.toggle.${key}`}
              >
                <span className="text-sm font-display font-semibold text-foreground">
                  {label}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-muted-foreground transition-smooth-fast ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
              <div className="flex pr-2">
                <button
                  type="button"
                  onClick={() => moveUp(i)}
                  disabled={i === 0}
                  className="p-1 text-muted-foreground hover:text-foreground disabled:opacity-30"
                  aria-label={`Move ${label} up`}
                  data-ocid={`section.move_up.${key}`}
                >
                  <ChevronUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveDown(i)}
                  disabled={i === order.length - 1}
                  className="p-1 text-muted-foreground hover:text-foreground disabled:opacity-30"
                  aria-label={`Move ${label} down`}
                  data-ocid={`section.move_down.${key}`}
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {isOpen && (
              <div className="px-4 py-4 border-t border-border">
                {key === "contact" && (
                  <ContactForm
                    data={
                      sections.contact ?? {
                        name: "",
                        email: "",
                        phone: "",
                        location: "",
                      }
                    }
                    onChange={(v) => patch({ contact: v })}
                  />
                )}
                {key === "summary" && (
                  <Textarea
                    value={sections.summary?.content ?? ""}
                    onChange={(e) =>
                      patch({ summary: { content: e.target.value } })
                    }
                    placeholder="Write a compelling professional summary..."
                    rows={4}
                    data-ocid="summary.textarea"
                  />
                )}
                {key === "experience" && (
                  <ExperienceForm
                    data={sections.experience ?? []}
                    onChange={(v) => patch({ experience: v })}
                  />
                )}
                {key === "education" && (
                  <EducationForm
                    data={sections.education ?? []}
                    onChange={(v) => patch({ education: v })}
                  />
                )}
                {key === "skills" && (
                  <SkillsForm
                    data={sections.skills ?? []}
                    onChange={(v) => patch({ skills: v })}
                  />
                )}
                {key === "projects" && (
                  <ProjectsForm
                    data={sections.projects ?? []}
                    onChange={(v) => patch({ projects: v })}
                  />
                )}
                {key === "certifications" && (
                  <div className="flex flex-col gap-3">
                    {certs.map((c, i) => (
                      <div
                        key={c.name + c.issuer}
                        className="grid grid-cols-2 gap-2 relative border border-border rounded-md p-3"
                        data-ocid={`certifications.item.${i + 1}`}
                      >
                        <Input
                          label="Name"
                          value={c.name}
                          onChange={(e) =>
                            patch({
                              certifications: certs.map((x, j) =>
                                j === i ? { ...x, name: e.target.value } : x,
                              ),
                            })
                          }
                          placeholder="AWS Solutions Architect"
                        />
                        <Input
                          label="Issuer"
                          value={c.issuer}
                          onChange={(e) =>
                            patch({
                              certifications: certs.map((x, j) =>
                                j === i ? { ...x, issuer: e.target.value } : x,
                              ),
                            })
                          }
                          placeholder="Amazon"
                        />
                        <Input
                          label="Date"
                          value={c.date}
                          onChange={(e) =>
                            patch({
                              certifications: certs.map((x, j) =>
                                j === i ? { ...x, date: e.target.value } : x,
                              ),
                            })
                          }
                          placeholder="Mar 2023"
                        />
                        <Input
                          label="URL"
                          value={c.url ?? ""}
                          onChange={(e) =>
                            patch({
                              certifications: certs.map((x, j) =>
                                j === i ? { ...x, url: e.target.value } : x,
                              ),
                            })
                          }
                          placeholder="https://verify.aws..."
                        />
                        <button
                          type="button"
                          onClick={() =>
                            patch({
                              certifications: certs.filter((_, j) => j !== i),
                            })
                          }
                          className="absolute top-2 right-2 text-xs text-destructive"
                          aria-label="Delete"
                          data-ocid={`certifications.delete_button.${i + 1}`}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        patch({
                          certifications: [
                            ...certs,
                            {
                              name: "",
                              issuer: "",
                              date: "",
                              url: "",
                            } as CertificationEntry,
                          ],
                        })
                      }
                      className="text-xs text-accent hover:opacity-80 font-display font-medium self-start"
                      data-ocid="certifications.add_button"
                    >
                      + Add Certification
                    </button>
                  </div>
                )}
                {key === "languages" && (
                  <div className="flex flex-col gap-3">
                    {langs.map((l, i) => (
                      <div
                        key={l.language}
                        className="flex gap-2 items-end"
                        data-ocid={`languages.item.${i + 1}`}
                      >
                        <Input
                          label="Language"
                          value={l.language}
                          onChange={(e) =>
                            patch({
                              languages: langs.map((x, j) =>
                                j === i
                                  ? { ...x, language: e.target.value }
                                  : x,
                              ),
                            })
                          }
                          placeholder="Spanish"
                        />
                        <Input
                          label="Level"
                          value={l.proficiency}
                          onChange={(e) =>
                            patch({
                              languages: langs.map((x, j) =>
                                j === i
                                  ? { ...x, proficiency: e.target.value }
                                  : x,
                              ),
                            })
                          }
                          placeholder="Fluent"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            patch({
                              languages: langs.filter((_, j) => j !== i),
                            })
                          }
                          className="mb-1 text-xs text-destructive"
                          aria-label="Delete"
                          data-ocid={`languages.delete_button.${i + 1}`}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        patch({
                          languages: [
                            ...langs,
                            { language: "", proficiency: "" },
                          ],
                        })
                      }
                      className="text-xs text-accent hover:opacity-80 font-display font-medium self-start"
                      data-ocid="languages.add_button"
                    >
                      + Add Language
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* Creative Sections */}
      <div className="mt-2">
        <div className="px-2 py-1 mb-2">
          <span className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider">
            Creative Sections
          </span>
        </div>
        <CreativeSectionsForm sections={sections} onChange={patch} />
      </div>
    </div>
  );
}
