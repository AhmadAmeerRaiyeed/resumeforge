import type { ResumeSections } from "@/types/resume";
import type { ReactNode } from "react";

export interface TemplateConfig {
  id: string;
  name: string;
  headerBg: string;
  headerText: string;
  accentColor: string;
  fontStyle: string;
  layout: "single" | "sidebar-left" | "two-column";
}

export const TEMPLATES: TemplateConfig[] = [
  {
    id: "1",
    name: "Classic Professional",
    headerBg: "bg-[#1a2942]",
    headerText: "text-white",
    accentColor: "text-[#1a2942]",
    fontStyle: "font-serif",
    layout: "single",
  },
  {
    id: "2",
    name: "Modern Minimal",
    headerBg: "bg-[#f8fafc]",
    headerText: "text-[#0f172a]",
    accentColor: "text-[#6366f1]",
    fontStyle: "font-sans",
    layout: "single",
  },
  {
    id: "3",
    name: "Creative Sidebar",
    headerBg: "bg-[#0d9488]",
    headerText: "text-white",
    accentColor: "text-[#0d9488]",
    fontStyle: "font-sans",
    layout: "sidebar-left",
  },
  {
    id: "4",
    name: "Executive Bold",
    headerBg: "bg-[#7c3aed]",
    headerText: "text-white",
    accentColor: "text-[#7c3aed]",
    fontStyle: "font-sans",
    layout: "single",
  },
  {
    id: "5",
    name: "Elegant Serif",
    headerBg: "bg-[#92400e]",
    headerText: "text-white",
    accentColor: "text-[#92400e]",
    fontStyle: "font-serif",
    layout: "single",
  },
  {
    id: "6",
    name: "Tech Dark",
    headerBg: "bg-[#111827]",
    headerText: "text-[#10b981]",
    accentColor: "text-[#10b981]",
    fontStyle: "font-mono",
    layout: "single",
  },
  {
    id: "7",
    name: "Clean Slate",
    headerBg: "bg-[#e2e8f0]",
    headerText: "text-[#1e293b]",
    accentColor: "text-[#475569]",
    fontStyle: "font-sans",
    layout: "single",
  },
  {
    id: "8",
    name: "Vibrant Blue",
    headerBg: "bg-[#1d4ed8]",
    headerText: "text-white",
    accentColor: "text-[#1d4ed8]",
    fontStyle: "font-sans",
    layout: "single",
  },
  {
    id: "9",
    name: "Rose Gold",
    headerBg: "bg-[#9f1239]",
    headerText: "text-white",
    accentColor: "text-[#9f1239]",
    fontStyle: "font-serif",
    layout: "single",
  },
  {
    id: "10",
    name: "Two-Column Grid",
    headerBg: "bg-[#374151]",
    headerText: "text-white",
    accentColor: "text-[#374151]",
    fontStyle: "font-sans",
    layout: "two-column",
  },
  {
    id: "11",
    name: "Pastel Soft",
    headerBg: "bg-[#fdf4ff]",
    headerText: "text-[#581c87]",
    accentColor: "text-[#9333ea]",
    fontStyle: "font-sans",
    layout: "single",
  },
  {
    id: "12",
    name: "Forest Green",
    headerBg: "bg-[#14532d]",
    headerText: "text-white",
    accentColor: "text-[#15803d]",
    fontStyle: "font-sans",
    layout: "single",
  },
];

export function getTemplate(id: string): TemplateConfig {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}

// Section heading component
function SecHead({ label, accent }: { label: string; accent: string }) {
  return (
    <div
      className={`text-[7px] font-bold uppercase tracking-[0.12em] ${accent} border-b border-current pb-0.5 mb-1`}
    >
      {label}
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="pl-2 space-y-0.5">
      {items.filter(Boolean).map((b, i) => (
        <li
          key={`${b.slice(0, 12)}-${i}`}
          className="text-[7px] leading-tight flex gap-1"
        >
          <span>•</span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

export function ResumeContent({
  sections,
  template,
}: {
  sections: ResumeSections;
  template: TemplateConfig;
  targetRole?: string;
}) {
  const _contact = sections.contact;
  const exp = sections.experience ?? [];
  const edu = sections.education ?? [];
  const skillGroups = sections.skills ?? [];
  const allSkills = skillGroups.flatMap((g) => g.skills);
  const proj = sections.projects ?? [];
  const certs = sections.certifications ?? [];
  const langs = sections.languages ?? [];
  const techSkills = sections.techSkillsProficiency ?? [];
  const awards = sections.awards ?? [];

  const mainContent: ReactNode = (
    <>
      {sections.summary && (
        <div className="mb-2">
          <SecHead label="Summary" accent={template.accentColor} />
          <p className="text-[7px] leading-snug">{sections.summary.content}</p>
        </div>
      )}
      {exp.length > 0 && (
        <div className="mb-2">
          <SecHead label="Experience" accent={template.accentColor} />
          {exp.map((e) => (
            <div key={e.company + e.title} className="mb-1.5">
              <div className="flex justify-between items-baseline">
                <span className="text-[7.5px] font-bold leading-tight">
                  {e.title}
                </span>
                <span className="text-[6.5px] text-muted-foreground">
                  {e.startDate}–{e.isCurrent ? "Present" : e.endDate}
                </span>
              </div>
              <p className="text-[7px] italic text-muted-foreground mb-0.5">
                {e.company}
              </p>
              <BulletList items={e.bullets} />
            </div>
          ))}
        </div>
      )}
      {proj.length > 0 && (
        <div className="mb-2">
          <SecHead label="Projects" accent={template.accentColor} />
          {proj.map((p) => (
            <div key={p.name} className="mb-1">
              <span className="text-[7.5px] font-bold">{p.name}</span>
              {p.technologies.length > 0 && (
                <span className="text-[6.5px] text-muted-foreground/60 ml-1">
                  [{p.technologies.join(", ")}]
                </span>
              )}
              <p className="text-[7px] leading-tight">{p.description}</p>
            </div>
          ))}
        </div>
      )}
      {edu.length > 0 && (
        <div className="mb-2">
          <SecHead label="Education" accent={template.accentColor} />
          {edu.map((e) => (
            <div key={e.institution + e.degree} className="mb-1">
              <div className="flex justify-between items-baseline">
                <span className="text-[7.5px] font-bold">
                  {e.degree} {e.field && `in ${e.field}`}
                </span>
                <span className="text-[6.5px] text-muted-foreground">
                  {e.startDate}–{e.endDate}
                </span>
              </div>
              <p className="text-[7px] italic text-muted-foreground">
                {e.institution}
                {e.gpa && ` | GPA: ${e.gpa}`}
              </p>
            </div>
          ))}
        </div>
      )}
      {certs.length > 0 && (
        <div className="mb-2">
          <SecHead label="Certifications" accent={template.accentColor} />
          {certs.map((c) => (
            <div key={c.name + c.issuer} className="text-[7px]">
              {c.name} — {c.issuer} ({c.date})
            </div>
          ))}
        </div>
      )}
      {awards.length > 0 && (
        <div className="mb-2">
          <SecHead label="Awards" accent={template.accentColor} />
          {awards.map((a) => (
            <div key={a.title} className="text-[7px]">
              {a.title} — {a.issuer} ({a.date})
            </div>
          ))}
        </div>
      )}
    </>
  );

  const sidebarContent: ReactNode = (
    <>
      {allSkills.length > 0 && (
        <div className="mb-2">
          <SecHead label="Skills" accent={template.accentColor} />
          <div className="flex flex-wrap gap-0.5">
            {allSkills.map((s) => (
              <span
                key={s}
                className="text-[6.5px] bg-black/10 px-1 py-0.5 rounded"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}
      {techSkills.length > 0 && (
        <div className="mb-2">
          <SecHead label="Tech Proficiency" accent={template.accentColor} />
          {techSkills.map((ts) => (
            <div key={ts.skill} className="mb-1">
              <div className="flex justify-between text-[6.5px]">
                <span>{ts.skill}</span>
                <span className="capitalize">{ts.proficiency}</span>
              </div>
              <div className="h-1 bg-black/10 rounded-full">
                <div
                  className="h-full rounded-full bg-current"
                  style={{
                    width: `${(["beginner", "intermediate", "advanced", "expert"].indexOf(ts.proficiency) + 1) * 25}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
      {langs.length > 0 && (
        <div className="mb-2">
          <SecHead label="Languages" accent={template.accentColor} />
          {langs.map((l) => (
            <div key={l.language} className="text-[7px]">
              {l.language} — {l.proficiency}
            </div>
          ))}
        </div>
      )}
    </>
  );

  if (template.layout === "sidebar-left") {
    return (
      <div className="flex flex-1 overflow-hidden">
        <div
          className={`w-[28%] ${template.headerBg} ${template.headerText} p-2 flex flex-col gap-1 shrink-0`}
        >
          {sidebarContent}
        </div>
        <div className="flex-1 p-2 overflow-hidden">{mainContent}</div>
      </div>
    );
  }

  if (template.layout === "two-column") {
    return (
      <div className="grid grid-cols-2 gap-2 flex-1 p-2">
        <div>{mainContent}</div>
        <div>{sidebarContent}</div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-2">
      {mainContent}
      {allSkills.length > 0 && (
        <div className="mb-2">
          <SecHead label="Skills" accent={template.accentColor} />
          <div className="flex flex-wrap gap-0.5">
            {allSkills.map((s) => (
              <span
                key={s}
                className="text-[6.5px] bg-black/5 px-1 py-0.5 rounded border border-current/10"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}
      {langs.length > 0 && (
        <div className="mb-2">
          <SecHead label="Languages" accent={template.accentColor} />
          {langs.map((l) => (
            <div key={l.language} className="text-[7px]">
              {l.language} — {l.proficiency}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
