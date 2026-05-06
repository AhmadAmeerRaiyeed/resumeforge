import { j as jsxRuntimeExports } from "./index-DS7juaKh.js";
const TEMPLATES = [
  {
    id: "1",
    name: "Classic Professional",
    headerBg: "bg-[#1a2942]",
    headerText: "text-white",
    accentColor: "text-[#1a2942]",
    fontStyle: "font-serif",
    layout: "single"
  },
  {
    id: "2",
    name: "Modern Minimal",
    headerBg: "bg-[#f8fafc]",
    headerText: "text-[#0f172a]",
    accentColor: "text-[#6366f1]",
    fontStyle: "font-sans",
    layout: "single"
  },
  {
    id: "3",
    name: "Creative Sidebar",
    headerBg: "bg-[#0d9488]",
    headerText: "text-white",
    accentColor: "text-[#0d9488]",
    fontStyle: "font-sans",
    layout: "sidebar-left"
  },
  {
    id: "4",
    name: "Executive Bold",
    headerBg: "bg-[#7c3aed]",
    headerText: "text-white",
    accentColor: "text-[#7c3aed]",
    fontStyle: "font-sans",
    layout: "single"
  },
  {
    id: "5",
    name: "Elegant Serif",
    headerBg: "bg-[#92400e]",
    headerText: "text-white",
    accentColor: "text-[#92400e]",
    fontStyle: "font-serif",
    layout: "single"
  },
  {
    id: "6",
    name: "Tech Dark",
    headerBg: "bg-[#111827]",
    headerText: "text-[#10b981]",
    accentColor: "text-[#10b981]",
    fontStyle: "font-mono",
    layout: "single"
  },
  {
    id: "7",
    name: "Clean Slate",
    headerBg: "bg-[#e2e8f0]",
    headerText: "text-[#1e293b]",
    accentColor: "text-[#475569]",
    fontStyle: "font-sans",
    layout: "single"
  },
  {
    id: "8",
    name: "Vibrant Blue",
    headerBg: "bg-[#1d4ed8]",
    headerText: "text-white",
    accentColor: "text-[#1d4ed8]",
    fontStyle: "font-sans",
    layout: "single"
  },
  {
    id: "9",
    name: "Rose Gold",
    headerBg: "bg-[#9f1239]",
    headerText: "text-white",
    accentColor: "text-[#9f1239]",
    fontStyle: "font-serif",
    layout: "single"
  },
  {
    id: "10",
    name: "Two-Column Grid",
    headerBg: "bg-[#374151]",
    headerText: "text-white",
    accentColor: "text-[#374151]",
    fontStyle: "font-sans",
    layout: "two-column"
  },
  {
    id: "11",
    name: "Pastel Soft",
    headerBg: "bg-[#fdf4ff]",
    headerText: "text-[#581c87]",
    accentColor: "text-[#9333ea]",
    fontStyle: "font-sans",
    layout: "single"
  },
  {
    id: "12",
    name: "Forest Green",
    headerBg: "bg-[#14532d]",
    headerText: "text-white",
    accentColor: "text-[#15803d]",
    fontStyle: "font-sans",
    layout: "single"
  }
];
function getTemplate(id) {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}
function SecHead({ label, accent }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `text-[7px] font-bold uppercase tracking-[0.12em] ${accent} border-b border-current pb-0.5 mb-1`,
      children: label
    }
  );
}
function BulletList({ items }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "pl-2 space-y-0.5", children: items.filter(Boolean).map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "li",
    {
      className: "text-[7px] leading-tight flex gap-1",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "•" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: b })
      ]
    },
    `${b.slice(0, 12)}-${i}`
  )) });
}
function ResumeContent({
  sections,
  template
}) {
  sections.contact;
  const exp = sections.experience ?? [];
  const edu = sections.education ?? [];
  const skillGroups = sections.skills ?? [];
  const allSkills = skillGroups.flatMap((g) => g.skills);
  const proj = sections.projects ?? [];
  const certs = sections.certifications ?? [];
  const langs = sections.languages ?? [];
  const techSkills = sections.techSkillsProficiency ?? [];
  const awards = sections.awards ?? [];
  const mainContent = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    sections.summary && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SecHead, { label: "Summary", accent: template.accentColor }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[7px] leading-snug", children: sections.summary.content })
    ] }),
    exp.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SecHead, { label: "Experience", accent: template.accentColor }),
      exp.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-baseline", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[7.5px] font-bold leading-tight", children: e.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[6.5px] text-muted-foreground", children: [
            e.startDate,
            "–",
            e.isCurrent ? "Present" : e.endDate
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[7px] italic text-muted-foreground mb-0.5", children: e.company }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(BulletList, { items: e.bullets })
      ] }, e.company + e.title))
    ] }),
    proj.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SecHead, { label: "Projects", accent: template.accentColor }),
      proj.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[7.5px] font-bold", children: p.name }),
        p.technologies.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[6.5px] text-muted-foreground/60 ml-1", children: [
          "[",
          p.technologies.join(", "),
          "]"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[7px] leading-tight", children: p.description })
      ] }, p.name))
    ] }),
    edu.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SecHead, { label: "Education", accent: template.accentColor }),
      edu.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-baseline", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[7.5px] font-bold", children: [
            e.degree,
            " ",
            e.field && `in ${e.field}`
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[6.5px] text-muted-foreground", children: [
            e.startDate,
            "–",
            e.endDate
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[7px] italic text-muted-foreground", children: [
          e.institution,
          e.gpa && ` | GPA: ${e.gpa}`
        ] })
      ] }, e.institution + e.degree))
    ] }),
    certs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SecHead, { label: "Certifications", accent: template.accentColor }),
      certs.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[7px]", children: [
        c.name,
        " — ",
        c.issuer,
        " (",
        c.date,
        ")"
      ] }, c.name + c.issuer))
    ] }),
    awards.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SecHead, { label: "Awards", accent: template.accentColor }),
      awards.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[7px]", children: [
        a.title,
        " — ",
        a.issuer,
        " (",
        a.date,
        ")"
      ] }, a.title))
    ] })
  ] });
  const sidebarContent = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    allSkills.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SecHead, { label: "Skills", accent: template.accentColor }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-0.5", children: allSkills.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "text-[6.5px] bg-black/10 px-1 py-0.5 rounded",
          children: s
        },
        s
      )) })
    ] }),
    techSkills.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SecHead, { label: "Tech Proficiency", accent: template.accentColor }),
      techSkills.map((ts) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[6.5px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: ts.skill }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "capitalize", children: ts.proficiency })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 bg-black/10 rounded-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-full rounded-full bg-current",
            style: {
              width: `${(["beginner", "intermediate", "advanced", "expert"].indexOf(ts.proficiency) + 1) * 25}%`
            }
          }
        ) })
      ] }, ts.skill))
    ] }),
    langs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SecHead, { label: "Languages", accent: template.accentColor }),
      langs.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[7px]", children: [
        l.language,
        " — ",
        l.proficiency
      ] }, l.language))
    ] })
  ] });
  if (template.layout === "sidebar-left") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `w-[28%] ${template.headerBg} ${template.headerText} p-2 flex flex-col gap-1 shrink-0`,
          children: sidebarContent
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 p-2 overflow-hidden", children: mainContent })
    ] });
  }
  if (template.layout === "two-column") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 flex-1 p-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: mainContent }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: sidebarContent })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 p-2", children: [
    mainContent,
    allSkills.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SecHead, { label: "Skills", accent: template.accentColor }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-0.5", children: allSkills.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "text-[6.5px] bg-black/5 px-1 py-0.5 rounded border border-current/10",
          children: s
        },
        s
      )) })
    ] }),
    langs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SecHead, { label: "Languages", accent: template.accentColor }),
      langs.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[7px]", children: [
        l.language,
        " — ",
        l.proficiency
      ] }, l.language))
    ] })
  ] });
}
export {
  ResumeContent as R,
  TEMPLATES as T,
  getTemplate as g
};
