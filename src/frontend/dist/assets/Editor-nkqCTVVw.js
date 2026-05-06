import { c as createLucideIcon, j as jsxRuntimeExports, r as reactExports, d as cn, e as useParams, u as useNavigate, b as Spinner } from "./index-DS7juaKh.js";
import { g as getTemplate, R as ResumeContent, T as TEMPLATES } from "./TemplateStyles-C23aoNUk.js";
import { B as Button } from "./Button-DNJqrXfQ.js";
import { T as Textarea, P as Plus } from "./Textarea-DxFUAtpb.js";
import { T as Trash2, P as Pencil } from "./trash-2-EPTaXana.js";
import { X, a as useResume } from "./useResumes-fl4bRHb-.js";
import { C as Check, L as LoaderCircle } from "./loader-circle-DEDQvTlJ.js";
import "./backend-BQJ1RzUG.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M12 8V4H8", key: "hb8ula" }],
  ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
  ["path", { d: "M2 14h2", key: "vft8re" }],
  ["path", { d: "M20 14h2", key: "4cs60a" }],
  ["path", { d: "M15 13v2", key: "1xurst" }],
  ["path", { d: "M9 13v2", key: "rq6x2g" }]
];
const Bot = createLucideIcon("bot", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]];
const ChevronUp = createLucideIcon("chevron-up", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }],
  ["circle", { cx: "9", cy: "5", r: "1", key: "hp0tcf" }],
  ["circle", { cx: "9", cy: "19", r: "1", key: "fkjjf6" }],
  ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }],
  ["circle", { cx: "15", cy: "5", r: "1", key: "19l28e" }],
  ["circle", { cx: "15", cy: "19", r: "1", key: "f4zoj3" }]
];
const GripVertical = createLucideIcon("grip-vertical", __iconNode);
function ResumePreview({ resume }) {
  const template = getTemplate(String(resume.templateId));
  const contact = resume.sections.contact;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      id: "resume-preview-print",
      className: `w-full bg-white text-[#1a1a1a] rounded shadow-elevated overflow-hidden flex flex-col ${template.fontStyle}`,
      style: { aspectRatio: "8.5 / 11", fontSize: "8px" },
      "data-ocid": "preview.canvas_target",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `${template.headerBg} ${template.headerText} px-4 py-3 shrink-0`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-[14px] font-bold leading-tight", children: (contact == null ? void 0 : contact.name) || "Your Name" }),
              resume.targetRole && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[8px] opacity-80 mt-0.5", children: resume.targetRole }),
              contact && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-x-3 gap-y-0.5 mt-1", children: [
                contact.email && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[7px] opacity-80", children: contact.email }),
                contact.phone && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[7px] opacity-80", children: contact.phone }),
                contact.location && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[7px] opacity-80", children: contact.location }),
                contact.linkedin && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[7px] opacity-80", children: contact.linkedin }),
                contact.github && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[7px] opacity-80", children: contact.github })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResumeContent,
          {
            sections: resume.sections,
            template,
            targetRole: resume.targetRole
          }
        )
      ]
    }
  );
}
const Input = reactExports.forwardRef(
  ({ label, error, hint, className, id, ...props }, ref) => {
    const inputId = id ?? (label == null ? void 0 : label.toLowerCase().replace(/\s+/g, "-"));
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      label && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "label",
        {
          htmlFor: inputId,
          className: "text-sm font-medium text-foreground font-display",
          children: label
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          ref,
          id: inputId,
          className: cn(
            "h-9 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth-fast disabled:opacity-50 disabled:cursor-not-allowed",
            error && "border-destructive focus:ring-destructive/40",
            className
          ),
          ...props
        }
      ),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: error }),
      hint && !error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: hint })
    ] });
  }
);
Input.displayName = "Input";
function ContactForm({ data, onChange }) {
  const set = (k, v) => onChange({ ...data, [k]: v });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input,
      {
        label: "Full Name",
        value: data.name,
        onChange: (e) => set("name", e.target.value),
        placeholder: "Jane Doe",
        "data-ocid": "contact.name_input"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input,
      {
        label: "Email",
        type: "email",
        value: data.email,
        onChange: (e) => set("email", e.target.value),
        placeholder: "jane@example.com",
        "data-ocid": "contact.email_input"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input,
      {
        label: "Phone",
        type: "tel",
        value: data.phone,
        onChange: (e) => set("phone", e.target.value),
        placeholder: "+1 555 000 0000",
        "data-ocid": "contact.phone_input"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input,
      {
        label: "Location",
        value: data.location,
        onChange: (e) => set("location", e.target.value),
        placeholder: "San Francisco, CA",
        "data-ocid": "contact.location_input"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input,
      {
        label: "LinkedIn",
        value: data.linkedin ?? "",
        onChange: (e) => set("linkedin", e.target.value),
        placeholder: "linkedin.com/in/jane",
        "data-ocid": "contact.linkedin_input"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input,
      {
        label: "GitHub",
        value: data.github ?? "",
        onChange: (e) => set("github", e.target.value),
        placeholder: "github.com/jane",
        "data-ocid": "contact.github_input"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input,
      {
        label: "Website",
        value: data.website ?? "",
        onChange: (e) => set("website", e.target.value),
        placeholder: "https://janedoe.dev",
        "data-ocid": "contact.website_input"
      }
    ) })
  ] });
}
function SectionBlock({
  label,
  expanded,
  onToggle,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border rounded-lg overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: onToggle,
        className: "flex items-center justify-between w-full px-4 py-3 bg-muted/20 text-left",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display font-semibold text-foreground", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChevronDown,
            {
              className: `w-4 h-4 text-muted-foreground transition-smooth-fast ${expanded ? "rotate-180" : ""}`
            }
          )
        ]
      }
    ),
    expanded && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-4", children })
  ] });
}
function CreativeSectionsForm({ sections, onChange }) {
  const [open, setOpen] = reactExports.useState(/* @__PURE__ */ new Set());
  const toggle = (k) => setOpen((p) => {
    const n = new Set(p);
    n.has(k) ? n.delete(k) : n.add(k);
    return n;
  });
  const volunteers = sections.volunteerWork ?? [];
  const addVolunteer = () => onChange({
    volunteerWork: [
      ...volunteers,
      {
        organization: "",
        role: "",
        startDate: "",
        endDate: "",
        description: ""
      }
    ]
  });
  const updateVolunteer = (i, patch) => onChange({
    volunteerWork: volunteers.map(
      (e, idx) => idx === i ? { ...e, ...patch } : e
    )
  });
  const removeVolunteer = (i) => onChange({ volunteerWork: volunteers.filter((_, idx) => idx !== i) });
  const techSkills = sections.techSkillsProficiency ?? [];
  const addTechSkill = () => onChange({
    techSkillsProficiency: [
      ...techSkills,
      { skill: "", proficiency: "intermediate" }
    ]
  });
  const updateTechSkill = (i, patch) => onChange({
    techSkillsProficiency: techSkills.map(
      (e, idx) => idx === i ? { ...e, ...patch } : e
    )
  });
  const removeTechSkill = (i) => onChange({
    techSkillsProficiency: techSkills.filter((_, idx) => idx !== i)
  });
  const levelLabels = [
    "beginner",
    "intermediate",
    "advanced",
    "expert"
  ];
  const levelToValue = (l) => levelLabels.indexOf(l) + 1;
  const publications = sections.publications ?? [];
  const addPub = () => onChange({
    publications: [
      ...publications,
      { title: "", publisher: "", date: "", url: "" }
    ]
  });
  const updatePub = (i, patch) => onChange({
    publications: publications.map(
      (e, idx) => idx === i ? { ...e, ...patch } : e
    )
  });
  const removePub = (i) => onChange({ publications: publications.filter((_, idx) => idx !== i) });
  const awards = sections.awards ?? [];
  const addAward = () => onChange({
    awards: [...awards, { title: "", issuer: "", date: "", description: "" }]
  });
  const updateAward = (i, patch) => onChange({
    awards: awards.map((e, idx) => idx === i ? { ...e, ...patch } : e)
  });
  const removeAward = (i) => onChange({ awards: awards.filter((_, idx) => idx !== i) });
  const openSource = sections.openSourceContributions ?? [];
  const addOs = () => onChange({
    openSourceContributions: [
      ...openSource,
      { project: "", role: "", description: "", url: "" }
    ]
  });
  const updateOs = (i, patch) => onChange({
    openSourceContributions: openSource.map(
      (e, idx) => idx === i ? { ...e, ...patch } : e
    )
  });
  const removeOs = (i) => onChange({
    openSourceContributions: openSource.filter((_, idx) => idx !== i)
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionBlock,
      {
        label: "Volunteer Work",
        expanded: open.has("volunteer"),
        onToggle: () => toggle("volunteer"),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
          volunteers.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "border border-border rounded-md p-3 flex flex-col gap-2 relative",
              "data-ocid": `volunteer.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => removeVolunteer(i),
                    className: "absolute top-2 right-2 p-1 text-destructive",
                    "aria-label": "Delete",
                    "data-ocid": `volunteer.delete_button.${i + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      label: "Organization",
                      value: v.organization,
                      onChange: (e) => updateVolunteer(i, { organization: e.target.value }),
                      placeholder: "Red Cross"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      label: "Role",
                      value: v.role,
                      onChange: (e) => updateVolunteer(i, { role: e.target.value }),
                      placeholder: "Coordinator"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      label: "Start Date",
                      value: v.startDate,
                      onChange: (e) => updateVolunteer(i, { startDate: e.target.value }),
                      placeholder: "Jan 2020"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      label: "End Date",
                      value: v.endDate,
                      onChange: (e) => updateVolunteer(i, { endDate: e.target.value }),
                      placeholder: "Present"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    label: "Description",
                    value: v.description,
                    onChange: (e) => updateVolunteer(i, { description: e.target.value }),
                    rows: 2,
                    placeholder: "What did you do?"
                  }
                )
              ]
            },
            v.organization + v.role
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: addVolunteer,
              className: "self-start",
              "data-ocid": "volunteer.add_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                "Add Volunteer"
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionBlock,
      {
        label: "Tech Skills with Proficiency",
        expanded: open.has("tech"),
        onToggle: () => toggle("tech"),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
          techSkills.map((ts, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-3",
              "data-ocid": `techskills.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    value: ts.skill,
                    onChange: (e) => updateTechSkill(i, { skill: e.target.value }),
                    placeholder: "e.g. TypeScript",
                    className: "h-9 flex-1 rounded-md border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                    "data-ocid": `techskills.skill_input.${i + 1}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5 min-w-[120px]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[10px] text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: ts.proficiency }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      levelToValue(ts.proficiency),
                      "/4"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "range",
                      min: 1,
                      max: 4,
                      value: levelToValue(ts.proficiency),
                      onChange: (e) => updateTechSkill(i, {
                        proficiency: levelLabels[Number(e.target.value) - 1]
                      }),
                      className: "w-full accent-primary",
                      "data-ocid": `techskills.level_slider.${i + 1}`
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => removeTechSkill(i),
                    className: "p-1 text-destructive",
                    "aria-label": "Delete",
                    "data-ocid": `techskills.delete_button.${i + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                  }
                )
              ]
            },
            ts.skill
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: addTechSkill,
              className: "self-start",
              "data-ocid": "techskills.add_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                "Add Skill"
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionBlock,
      {
        label: "Publications",
        expanded: open.has("publications"),
        onToggle: () => toggle("publications"),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
          publications.map((pub, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "border border-border rounded-md p-3 flex flex-col gap-2 relative",
              "data-ocid": `publications.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => removePub(i),
                    className: "absolute top-2 right-2 p-1 text-destructive",
                    "aria-label": "Delete",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      label: "Title",
                      value: pub.title,
                      onChange: (e) => updatePub(i, { title: e.target.value }),
                      placeholder: "Publication title"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      label: "Publisher",
                      value: pub.publisher,
                      onChange: (e) => updatePub(i, { publisher: e.target.value }),
                      placeholder: "IEEE"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      label: "Date",
                      value: pub.date,
                      onChange: (e) => updatePub(i, { date: e.target.value }),
                      placeholder: "Mar 2023"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      label: "URL",
                      value: pub.url ?? "",
                      onChange: (e) => updatePub(i, { url: e.target.value }),
                      placeholder: "https://doi.org/..."
                    }
                  ) })
                ] })
              ]
            },
            pub.title
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: addPub,
              className: "self-start",
              "data-ocid": "publications.add_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                "Add Publication"
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionBlock,
      {
        label: "Awards & Recognition",
        expanded: open.has("awards"),
        onToggle: () => toggle("awards"),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
          awards.map((aw, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "border border-border rounded-md p-3 flex flex-col gap-2 relative",
              "data-ocid": `awards.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => removeAward(i),
                    className: "absolute top-2 right-2 p-1 text-destructive",
                    "aria-label": "Delete",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      label: "Award",
                      value: aw.title,
                      onChange: (e) => updateAward(i, { title: e.target.value }),
                      placeholder: "Best Engineer Award"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      label: "Issuer",
                      value: aw.issuer,
                      onChange: (e) => updateAward(i, { issuer: e.target.value }),
                      placeholder: "Company / Organization"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      label: "Date",
                      value: aw.date,
                      onChange: (e) => updateAward(i, { date: e.target.value }),
                      placeholder: "Nov 2023"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      label: "Description (optional)",
                      value: aw.description ?? "",
                      onChange: (e) => updateAward(i, { description: e.target.value }),
                      placeholder: "Brief description"
                    }
                  ) })
                ] })
              ]
            },
            aw.title
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: addAward,
              className: "self-start",
              "data-ocid": "awards.add_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                "Add Award"
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionBlock,
      {
        label: "Open Source Contributions",
        expanded: open.has("opensource"),
        onToggle: () => toggle("opensource"),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
          openSource.map((os, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "border border-border rounded-md p-3 flex flex-col gap-2 relative",
              "data-ocid": `opensource.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => removeOs(i),
                    className: "absolute top-2 right-2 p-1 text-destructive",
                    "aria-label": "Delete",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      label: "Project",
                      value: os.project,
                      onChange: (e) => updateOs(i, { project: e.target.value }),
                      placeholder: "facebook/react"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      label: "Role",
                      value: os.role,
                      onChange: (e) => updateOs(i, { role: e.target.value }),
                      placeholder: "Core Contributor"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Textarea,
                    {
                      label: "Description",
                      value: os.description,
                      onChange: (e) => updateOs(i, { description: e.target.value }),
                      rows: 2,
                      placeholder: "Describe your contributions..."
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      label: "URL",
                      value: os.url ?? "",
                      onChange: (e) => updateOs(i, { url: e.target.value }),
                      placeholder: "https://github.com/..."
                    }
                  ) })
                ] })
              ]
            },
            os.project
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: addOs,
              className: "self-start",
              "data-ocid": "opensource.add_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                "Add Contribution"
              ]
            }
          )
        ] })
      }
    )
  ] });
}
const blank$2 = () => ({
  institution: "",
  degree: "",
  field: "",
  startDate: "",
  endDate: "",
  gpa: ""
});
function EducationForm({ data, onChange }) {
  const [expanded, setExpanded] = reactExports.useState(/* @__PURE__ */ new Set([0]));
  const toggle = (i) => setExpanded((p) => {
    const n = new Set(p);
    n.has(i) ? n.delete(i) : n.add(i);
    return n;
  });
  const add = () => {
    const next = [...data, blank$2()];
    onChange(next);
    setExpanded((p) => /* @__PURE__ */ new Set([...p, next.length - 1]));
  };
  const remove = (i) => {
    onChange(data.filter((_, idx) => idx !== i));
    setExpanded((p) => {
      const n = /* @__PURE__ */ new Set();
      for (const v of p) {
        if (v < i) n.add(v);
        else if (v > i) n.add(v - 1);
      }
      return n;
    });
  };
  const update = (i, patch) => onChange(data.map((e, idx) => idx === i ? { ...e, ...patch } : e));
  const moveUp = (i) => {
    if (i === 0) return;
    const next = [...data];
    [next[i - 1], next[i]] = [next[i], next[i - 1]];
    onChange(next);
  };
  const moveDown = (i) => {
    if (i === data.length - 1) return;
    const next = [...data];
    [next[i], next[i + 1]] = [next[i + 1], next[i]];
    onChange(next);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
    data.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "border border-border rounded-lg overflow-hidden",
        "data-ocid": `education.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 bg-muted/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => toggle(i),
                className: "flex-1 text-left text-sm font-display font-medium text-foreground truncate",
                children: entry.institution || entry.degree || `Education ${i + 1}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 ml-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => moveUp(i),
                  disabled: i === 0,
                  className: "p-1 text-muted-foreground hover:text-foreground disabled:opacity-30",
                  "aria-label": "Move up",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => moveDown(i),
                  disabled: i === data.length - 1,
                  className: "p-1 text-muted-foreground hover:text-foreground disabled:opacity-30",
                  "aria-label": "Move down",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => remove(i),
                  className: "p-1 text-destructive hover:opacity-80",
                  "aria-label": "Delete",
                  "data-ocid": `education.delete_button.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                }
              )
            ] })
          ] }),
          expanded.has(i) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-4 grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                label: "Institution",
                value: entry.institution,
                onChange: (e) => update(i, { institution: e.target.value }),
                placeholder: "MIT",
                "data-ocid": `education.institution_input.${i + 1}`
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                label: "Degree",
                value: entry.degree,
                onChange: (e) => update(i, { degree: e.target.value }),
                placeholder: "Bachelor of Science",
                "data-ocid": `education.degree_input.${i + 1}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                label: "Field of Study",
                value: entry.field,
                onChange: (e) => update(i, { field: e.target.value }),
                placeholder: "Computer Science",
                "data-ocid": `education.field_input.${i + 1}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                label: "Start Date",
                value: entry.startDate,
                onChange: (e) => update(i, { startDate: e.target.value }),
                placeholder: "Sep 2018",
                "data-ocid": `education.start_date_input.${i + 1}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                label: "End Date",
                value: entry.endDate,
                onChange: (e) => update(i, { endDate: e.target.value }),
                placeholder: "Jun 2022",
                "data-ocid": `education.end_date_input.${i + 1}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                label: "GPA (optional)",
                value: entry.gpa ?? "",
                onChange: (e) => update(i, { gpa: e.target.value }),
                placeholder: "3.9 / 4.0",
                "data-ocid": `education.gpa_input.${i + 1}`
              }
            ) })
          ] })
        ]
      },
      entry.institution + entry.degree
    )),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "outline",
        size: "sm",
        onClick: add,
        className: "self-start",
        "data-ocid": "education.add_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
          "Add Education"
        ]
      }
    )
  ] });
}
const blank$1 = () => ({
  company: "",
  title: "",
  startDate: "",
  endDate: "",
  isCurrent: false,
  bullets: [""]
});
function ExperienceForm({ data, onChange }) {
  const [expanded, setExpanded] = reactExports.useState(/* @__PURE__ */ new Set([0]));
  const toggle = (i) => setExpanded((p) => {
    const n = new Set(p);
    n.has(i) ? n.delete(i) : n.add(i);
    return n;
  });
  const add = () => {
    const next = [...data, blank$1()];
    onChange(next);
    setExpanded((p) => /* @__PURE__ */ new Set([...p, next.length - 1]));
  };
  const remove = (i) => {
    onChange(data.filter((_, idx) => idx !== i));
    setExpanded((p) => {
      const n = /* @__PURE__ */ new Set();
      for (const v of p) {
        if (v < i) n.add(v);
        else if (v > i) n.add(v - 1);
      }
      return n;
    });
  };
  const update = (i, patch) => onChange(data.map((e, idx) => idx === i ? { ...e, ...patch } : e));
  const moveUp = (i) => {
    if (i === 0) return;
    const next = [...data];
    [next[i - 1], next[i]] = [next[i], next[i - 1]];
    onChange(next);
  };
  const moveDown = (i) => {
    if (i === data.length - 1) return;
    const next = [...data];
    [next[i], next[i + 1]] = [next[i + 1], next[i]];
    onChange(next);
  };
  const setBullet = (ei, bi, v) => update(ei, { bullets: data[ei].bullets.map((b, j) => j === bi ? v : b) });
  const addBullet = (ei) => update(ei, { bullets: [...data[ei].bullets, ""] });
  const removeBullet = (ei, bi) => update(ei, { bullets: data[ei].bullets.filter((_, j) => j !== bi) });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
    data.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "border border-border rounded-lg overflow-hidden",
        "data-ocid": `experience.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 bg-muted/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => toggle(i),
                className: "flex-1 text-left text-sm font-display font-medium text-foreground truncate",
                children: entry.company || entry.title || `Experience ${i + 1}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 ml-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => moveUp(i),
                  disabled: i === 0,
                  className: "p-1 text-muted-foreground hover:text-foreground disabled:opacity-30",
                  "aria-label": "Move up",
                  "data-ocid": `experience.move_up.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => moveDown(i),
                  disabled: i === data.length - 1,
                  className: "p-1 text-muted-foreground hover:text-foreground disabled:opacity-30",
                  "aria-label": "Move down",
                  "data-ocid": `experience.move_down.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => remove(i),
                  className: "p-1 text-destructive hover:opacity-80",
                  "aria-label": "Delete",
                  "data-ocid": `experience.delete_button.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                }
              )
            ] })
          ] }),
          expanded.has(i) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-4 flex flex-col gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  label: "Company",
                  value: entry.company,
                  onChange: (e) => update(i, { company: e.target.value }),
                  placeholder: "Acme Corp",
                  "data-ocid": `experience.company_input.${i + 1}`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  label: "Job Title",
                  value: entry.title,
                  onChange: (e) => update(i, { title: e.target.value }),
                  placeholder: "Senior Engineer",
                  "data-ocid": `experience.title_input.${i + 1}`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  label: "Start Date",
                  value: entry.startDate,
                  onChange: (e) => update(i, { startDate: e.target.value }),
                  placeholder: "Jan 2022",
                  "data-ocid": `experience.start_date_input.${i + 1}`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    label: "End Date",
                    value: entry.isCurrent ? "Present" : entry.endDate,
                    onChange: (e) => update(i, { endDate: e.target.value }),
                    placeholder: "Dec 2024",
                    disabled: entry.isCurrent,
                    "data-ocid": `experience.end_date_input.${i + 1}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-xs text-muted-foreground cursor-pointer", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: entry.isCurrent,
                      onChange: (e) => update(i, {
                        isCurrent: e.target.checked,
                        endDate: e.target.checked ? "" : entry.endDate
                      }),
                      className: "rounded border-input",
                      "data-ocid": `experience.current_checkbox.${i + 1}`
                    }
                  ),
                  "Currently working here"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-medium text-foreground", children: "Bullet Points" }),
              entry.bullets.map((b, bi) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex gap-2 items-start",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Textarea,
                      {
                        value: b,
                        onChange: (e) => setBullet(i, bi, e.target.value),
                        placeholder: "Achieved X by doing Y, resulting in Z...",
                        rows: 2,
                        className: "flex-1 text-sm",
                        "data-ocid": `experience.bullet_textarea.${i + 1}.${bi + 1}`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => removeBullet(i, bi),
                        disabled: entry.bullets.length === 1,
                        className: "mt-1 p-1.5 text-destructive hover:opacity-80 disabled:opacity-30",
                        "aria-label": "Remove bullet",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                      }
                    )
                  ]
                },
                `${bi}-${b.slice(0, 8)}`
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => addBullet(i),
                  className: "text-xs text-accent hover:opacity-80 font-display font-medium self-start",
                  children: "+ Add bullet"
                }
              )
            ] })
          ] })
        ]
      },
      entry.company + entry.title
    )),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "outline",
        size: "sm",
        onClick: add,
        className: "self-start",
        "data-ocid": "experience.add_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
          "Add Experience"
        ]
      }
    )
  ] });
}
const blank = () => ({
  name: "",
  description: "",
  technologies: [],
  url: ""
});
function ProjectsForm({ data, onChange }) {
  const [expanded, setExpanded] = reactExports.useState(/* @__PURE__ */ new Set([0]));
  const [techDraft, setTechDraft] = reactExports.useState({});
  const toggle = (i) => setExpanded((p) => {
    const n = new Set(p);
    n.has(i) ? n.delete(i) : n.add(i);
    return n;
  });
  const add = () => {
    const next = [...data, blank()];
    onChange(next);
    setExpanded((p) => /* @__PURE__ */ new Set([...p, next.length - 1]));
  };
  const remove = (i) => {
    onChange(data.filter((_, idx) => idx !== i));
    setExpanded((p) => {
      const n = /* @__PURE__ */ new Set();
      for (const v of p) {
        if (v < i) n.add(v);
        else if (v > i) n.add(v - 1);
      }
      return n;
    });
  };
  const update = (i, patch) => onChange(data.map((e, idx) => idx === i ? { ...e, ...patch } : e));
  const moveUp = (i) => {
    if (i === 0) return;
    const next = [...data];
    [next[i - 1], next[i]] = [next[i], next[i - 1]];
    onChange(next);
  };
  const moveDown = (i) => {
    if (i === data.length - 1) return;
    const next = [...data];
    [next[i], next[i + 1]] = [next[i + 1], next[i]];
    onChange(next);
  };
  const addTech = (i) => {
    var _a;
    const t = (_a = techDraft[i]) == null ? void 0 : _a.trim();
    if (t && !data[i].technologies.includes(t)) {
      update(i, { technologies: [...data[i].technologies, t] });
    }
    setTechDraft((p) => ({ ...p, [i]: "" }));
  };
  const removeTech = (i, t) => update(i, { technologies: data[i].technologies.filter((x) => x !== t) });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
    data.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "border border-border rounded-lg overflow-hidden",
        "data-ocid": `projects.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 bg-muted/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => toggle(i),
                className: "flex-1 text-left text-sm font-display font-medium text-foreground truncate",
                children: entry.name || `Project ${i + 1}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 ml-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => moveUp(i),
                  disabled: i === 0,
                  className: "p-1 text-muted-foreground hover:text-foreground disabled:opacity-30",
                  "aria-label": "Move up",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => moveDown(i),
                  disabled: i === data.length - 1,
                  className: "p-1 text-muted-foreground hover:text-foreground disabled:opacity-30",
                  "aria-label": "Move down",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => remove(i),
                  className: "p-1 text-destructive hover:opacity-80",
                  "aria-label": "Delete",
                  "data-ocid": `projects.delete_button.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                }
              )
            ] })
          ] }),
          expanded.has(i) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-4 flex flex-col gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                label: "Project Name",
                value: entry.name,
                onChange: (e) => update(i, { name: e.target.value }),
                placeholder: "My Awesome App",
                "data-ocid": `projects.name_input.${i + 1}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                label: "Description",
                value: entry.description,
                onChange: (e) => update(i, { description: e.target.value }),
                placeholder: "Describe what this project does and your role...",
                rows: 3,
                "data-ocid": `projects.description_textarea.${i + 1}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                label: "URL (optional)",
                value: entry.url ?? "",
                onChange: (e) => update(i, { url: e.target.value }),
                placeholder: "https://myproject.com",
                "data-ocid": `projects.url_input.${i + 1}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-medium text-foreground", children: "Technologies" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    value: techDraft[i] ?? "",
                    onChange: (e) => setTechDraft((p) => ({ ...p, [i]: e.target.value })),
                    onKeyDown: (e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addTech(i);
                      }
                    },
                    placeholder: "React, TypeScript...",
                    className: "h-8 flex-1 rounded-md border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                    "data-ocid": `projects.tech_input.${i + 1}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    onClick: () => addTech(i),
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" })
                  }
                )
              ] }),
              entry.technologies.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: entry.technologies.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent/10 text-accent text-xs font-display",
                  children: [
                    t,
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => removeTech(i, t),
                        "aria-label": `Remove ${t}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                      }
                    )
                  ]
                },
                t
              )) })
            ] })
          ] })
        ]
      },
      entry.name
    )),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "outline",
        size: "sm",
        onClick: add,
        className: "self-start",
        "data-ocid": "projects.add_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
          "Add Project"
        ]
      }
    )
  ] });
}
function SkillsForm({ data, onChange }) {
  const [draft, setDraft] = reactExports.useState("");
  const inputRef = reactExports.useRef(null);
  const allSkills = data.flatMap((g) => g.skills);
  const add = () => {
    var _a;
    const trimmed = draft.trim();
    if (!trimmed || allSkills.includes(trimmed)) {
      setDraft("");
      return;
    }
    const generalIdx = data.findIndex((g) => g.category === "General");
    if (generalIdx >= 0) {
      onChange(
        data.map(
          (g, i) => i === generalIdx ? { ...g, skills: [...g.skills, trimmed] } : g
        )
      );
    } else {
      onChange([...data, { category: "General", skills: [trimmed] }]);
    }
    setDraft("");
    (_a = inputRef.current) == null ? void 0 : _a.focus();
  };
  const remove = (skill) => {
    onChange(
      data.map((g) => ({ ...g, skills: g.skills.filter((s) => s !== skill) })).filter((g) => g.skills.length > 0)
    );
  };
  const onKey = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      add();
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          ref: inputRef,
          value: draft,
          onChange: (e) => setDraft(e.target.value),
          onKeyDown: onKey,
          placeholder: "Add a skill (press Enter)",
          className: "h-9 flex-1 rounded-md border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth-fast",
          "data-ocid": "skills.input"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: add,
          disabled: !draft.trim(),
          "data-ocid": "skills.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            "Add"
          ]
        }
      )
    ] }),
    allSkills.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: allSkills.map((skill, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-display font-medium",
        "data-ocid": `skills.item.${i + 1}`,
        children: [
          skill,
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => remove(skill),
              "aria-label": `Remove ${skill}`,
              className: "hover:text-destructive transition-colors",
              "data-ocid": `skills.delete_button.${i + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
            }
          )
        ]
      },
      skill
    )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: "text-xs text-muted-foreground",
        "data-ocid": "skills.empty_state",
        children: "No skills added yet."
      }
    )
  ] });
}
const CORE_SECTIONS = [
  { key: "contact", label: "Contact Info" },
  { key: "summary", label: "Professional Summary" },
  { key: "experience", label: "Work Experience" },
  { key: "education", label: "Education" },
  { key: "skills", label: "Skills" },
  { key: "projects", label: "Projects" },
  { key: "certifications", label: "Certifications" },
  { key: "languages", label: "Languages" }
];
function SectionEditor({ sections, onChange }) {
  const [order, setOrder] = reactExports.useState(
    CORE_SECTIONS.map((s) => s.key)
  );
  const [open, setOpen] = reactExports.useState(
    /* @__PURE__ */ new Set(["contact", "summary"])
  );
  const toggle = (k) => setOpen((p) => {
    const n = new Set(p);
    n.has(k) ? n.delete(k) : n.add(k);
    return n;
  });
  const moveUp = (i) => {
    if (i === 0) return;
    setOrder((prev) => {
      const next = [...prev];
      [next[i - 1], next[i]] = [next[i], next[i - 1]];
      return next;
    });
  };
  const moveDown = (i) => {
    if (i === order.length - 1) return;
    setOrder((prev) => {
      const next = [...prev];
      [next[i], next[i + 1]] = [next[i + 1], next[i]];
      return next;
    });
  };
  const patch = (patch2) => onChange({ ...sections, ...patch2 });
  const certs = sections.certifications ?? [];
  const langs = sections.languages ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
    order.map((key, i) => {
      var _a, _b;
      const label = ((_a = CORE_SECTIONS.find((s) => s.key === key)) == null ? void 0 : _a.label) ?? key;
      const isOpen = open.has(key);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-lg border border-border overflow-hidden bg-card",
          "data-ocid": `section.${key}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center bg-muted/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pl-3 pr-1 text-muted-foreground/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GripVertical, { className: "w-4 h-4" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => toggle(key),
                  className: "flex-1 flex items-center justify-between px-3 py-3 text-left hover:bg-muted/30 transition-smooth-fast",
                  "data-ocid": `section.toggle.${key}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display font-semibold text-foreground", children: label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ChevronDown,
                      {
                        className: `w-4 h-4 text-muted-foreground transition-smooth-fast ${isOpen ? "rotate-180" : ""}`
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex pr-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => moveUp(i),
                    disabled: i === 0,
                    className: "p-1 text-muted-foreground hover:text-foreground disabled:opacity-30",
                    "aria-label": `Move ${label} up`,
                    "data-ocid": `section.move_up.${key}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3.5 h-3.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => moveDown(i),
                    disabled: i === order.length - 1,
                    className: "p-1 text-muted-foreground hover:text-foreground disabled:opacity-30",
                    "aria-label": `Move ${label} down`,
                    "data-ocid": `section.move_down.${key}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3.5 h-3.5" })
                  }
                )
              ] })
            ] }),
            isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-4 border-t border-border", children: [
              key === "contact" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                ContactForm,
                {
                  data: sections.contact ?? {
                    name: "",
                    email: "",
                    phone: "",
                    location: ""
                  },
                  onChange: (v) => patch({ contact: v })
                }
              ),
              key === "summary" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  value: ((_b = sections.summary) == null ? void 0 : _b.content) ?? "",
                  onChange: (e) => patch({ summary: { content: e.target.value } }),
                  placeholder: "Write a compelling professional summary...",
                  rows: 4,
                  "data-ocid": "summary.textarea"
                }
              ),
              key === "experience" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                ExperienceForm,
                {
                  data: sections.experience ?? [],
                  onChange: (v) => patch({ experience: v })
                }
              ),
              key === "education" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                EducationForm,
                {
                  data: sections.education ?? [],
                  onChange: (v) => patch({ education: v })
                }
              ),
              key === "skills" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                SkillsForm,
                {
                  data: sections.skills ?? [],
                  onChange: (v) => patch({ skills: v })
                }
              ),
              key === "projects" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                ProjectsForm,
                {
                  data: sections.projects ?? [],
                  onChange: (v) => patch({ projects: v })
                }
              ),
              key === "certifications" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
                certs.map((c, i2) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "grid grid-cols-2 gap-2 relative border border-border rounded-md p-3",
                    "data-ocid": `certifications.item.${i2 + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          label: "Name",
                          value: c.name,
                          onChange: (e) => patch({
                            certifications: certs.map(
                              (x, j) => j === i2 ? { ...x, name: e.target.value } : x
                            )
                          }),
                          placeholder: "AWS Solutions Architect"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          label: "Issuer",
                          value: c.issuer,
                          onChange: (e) => patch({
                            certifications: certs.map(
                              (x, j) => j === i2 ? { ...x, issuer: e.target.value } : x
                            )
                          }),
                          placeholder: "Amazon"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          label: "Date",
                          value: c.date,
                          onChange: (e) => patch({
                            certifications: certs.map(
                              (x, j) => j === i2 ? { ...x, date: e.target.value } : x
                            )
                          }),
                          placeholder: "Mar 2023"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          label: "URL",
                          value: c.url ?? "",
                          onChange: (e) => patch({
                            certifications: certs.map(
                              (x, j) => j === i2 ? { ...x, url: e.target.value } : x
                            )
                          }),
                          placeholder: "https://verify.aws..."
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => patch({
                            certifications: certs.filter((_, j) => j !== i2)
                          }),
                          className: "absolute top-2 right-2 text-xs text-destructive",
                          "aria-label": "Delete",
                          "data-ocid": `certifications.delete_button.${i2 + 1}`,
                          children: "✕"
                        }
                      )
                    ]
                  },
                  c.name + c.issuer
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => patch({
                      certifications: [
                        ...certs,
                        {
                          name: "",
                          issuer: "",
                          date: "",
                          url: ""
                        }
                      ]
                    }),
                    className: "text-xs text-accent hover:opacity-80 font-display font-medium self-start",
                    "data-ocid": "certifications.add_button",
                    children: "+ Add Certification"
                  }
                )
              ] }),
              key === "languages" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
                langs.map((l, i2) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex gap-2 items-end",
                    "data-ocid": `languages.item.${i2 + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          label: "Language",
                          value: l.language,
                          onChange: (e) => patch({
                            languages: langs.map(
                              (x, j) => j === i2 ? { ...x, language: e.target.value } : x
                            )
                          }),
                          placeholder: "Spanish"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          label: "Level",
                          value: l.proficiency,
                          onChange: (e) => patch({
                            languages: langs.map(
                              (x, j) => j === i2 ? { ...x, proficiency: e.target.value } : x
                            )
                          }),
                          placeholder: "Fluent"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => patch({
                            languages: langs.filter((_, j) => j !== i2)
                          }),
                          className: "mb-1 text-xs text-destructive",
                          "aria-label": "Delete",
                          "data-ocid": `languages.delete_button.${i2 + 1}`,
                          children: "✕"
                        }
                      )
                    ]
                  },
                  l.language
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => patch({
                      languages: [
                        ...langs,
                        { language: "", proficiency: "" }
                      ]
                    }),
                    className: "text-xs text-accent hover:opacity-80 font-display font-medium self-start",
                    "data-ocid": "languages.add_button",
                    children: "+ Add Language"
                  }
                )
              ] })
            ] })
          ]
        },
        key
      );
    }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2 py-1 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider", children: "Creative Sections" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CreativeSectionsForm, { sections, onChange: patch })
    ] })
  ] });
}
function Editor() {
  const { resumeId } = useParams({ from: "/app/editor/$resumeId" });
  const navigate = useNavigate();
  const { data: resume, isLoading, updateResume } = useResume(resumeId);
  const [draft, setDraft] = reactExports.useState(null);
  const [saveStatus, setSaveStatus] = reactExports.useState("idle");
  const [editingTitle, setEditingTitle] = reactExports.useState(false);
  const [titleInput, setTitleInput] = reactExports.useState("");
  const [showTemplates, setShowTemplates] = reactExports.useState(false);
  const saveTimerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (resume && !draft) {
      setDraft(resume);
      setTitleInput(resume.title);
    }
  }, [resume, draft]);
  const scheduleSave = reactExports.useCallback(
    (data) => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      setSaveStatus("saving");
      saveTimerRef.current = setTimeout(async () => {
        try {
          await updateResume.mutateAsync(data);
          setSaveStatus("saved");
          setTimeout(() => setSaveStatus("idle"), 3e3);
        } catch {
          setSaveStatus("idle");
        }
      }, 3e4);
    },
    [updateResume]
  );
  const handleSave = reactExports.useCallback(async () => {
    if (!draft) return;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    setSaveStatus("saving");
    try {
      await updateResume.mutateAsync(draft);
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus("idle"), 3e3);
    } catch {
      setSaveStatus("idle");
    }
  }, [draft, updateResume]);
  const updateDraft = (patch) => {
    setDraft((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...patch };
      scheduleSave(next);
      return next;
    });
  };
  const updateSections = (sections) => updateDraft({ sections });
  const handleTemplateSelect = (id) => {
    updateDraft({ templateId: Number(id) });
    setShowTemplates(false);
  };
  const handleTitleSave = () => {
    if (titleInput.trim()) updateDraft({ title: titleInput.trim() });
    setEditingTitle(false);
  };
  const handleDownloadPDF = () => {
    window.print();
  };
  if (isLoading || !draft)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center justify-center h-full",
        "data-ocid": "editor.loading_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "lg" })
      }
    );
  const currentTemplate = TEMPLATES.find((t) => t.id === String(draft.templateId)) ?? TEMPLATES[0];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full overflow-hidden", "data-ocid": "editor.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col w-[50%] min-w-0 border-r border-border bg-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-0 z-20 bg-card border-b border-border px-4 py-3 flex items-center gap-3 shadow-subtle", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: editingTitle ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              value: titleInput,
              onChange: (e) => setTitleInput(e.target.value),
              onKeyDown: (e) => {
                if (e.key === "Enter") handleTitleSave();
                if (e.key === "Escape") setEditingTitle(false);
              },
              className: "flex-1 text-sm font-display font-semibold bg-background border border-ring rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-ring",
              "data-ocid": "editor.title_input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handleTitleSave,
              className: "p-1 text-accent",
              "aria-label": "Save title",
              "data-ocid": "editor.title_save_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setEditingTitle(false),
              className: "p-1 text-muted-foreground",
              "aria-label": "Cancel title edit",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setEditingTitle(true),
            className: "flex items-center gap-1.5 text-sm font-display font-semibold text-foreground hover:text-accent transition-colors truncate max-w-full",
            "data-ocid": "editor.title_edit_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: draft.title || "Untitled Resume" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3 h-3 shrink-0 opacity-50" })
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground shrink-0", children: [
          saveStatus === "saving" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3 h-3 animate-spin" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-ocid": "editor.saving_state", children: "Saving..." })
          ] }),
          saveStatus === "saved" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3 h-3 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", "data-ocid": "editor.success_state", children: "Saved" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "accent",
            size: "sm",
            onClick: handleSave,
            loading: updateResume.isPending,
            "data-ocid": "editor.save_button",
            children: "Save"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto px-4 py-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SectionEditor, { sections: draft.sections, onChange: updateSections }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col w-[50%] min-w-0 bg-muted/30",
        "data-ocid": "preview.panel",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-0 z-20 bg-card border-b border-border px-4 py-3 flex items-center gap-2 shadow-subtle", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display font-semibold text-foreground flex-1", children: "Live Preview" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setShowTemplates((p) => !p),
                  className: "flex items-center gap-1.5 h-8 px-3 rounded-md border border-border bg-card text-xs font-display text-foreground hover:bg-muted transition-smooth-fast",
                  "data-ocid": "editor.template_select",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `w-2.5 h-2.5 rounded-sm ${currentTemplate.headerBg}`
                      }
                    ),
                    currentTemplate.name,
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3 h-3 text-muted-foreground" })
                  ]
                }
              ),
              showTemplates && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute right-0 top-full mt-1 z-50 bg-card border border-border rounded-lg shadow-elevated p-2 w-[320px] grid grid-cols-4 gap-1.5",
                  "data-ocid": "editor.template_dropdown",
                  children: TEMPLATES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => handleTemplateSelect(t.id),
                      className: `flex flex-col items-center gap-1 p-1.5 rounded-md border transition-smooth-fast hover:bg-muted/50 ${draft.templateId === Number(t.id) ? "border-accent ring-1 ring-accent" : "border-border"}`,
                      "data-ocid": `editor.template.${t.id}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-full h-6 rounded ${t.headerBg}` }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-display text-center leading-tight text-foreground", children: t.name })
                      ]
                    },
                    t.id
                  ))
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: handleDownloadPDF,
                "data-ocid": "editor.download_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5" }),
                  "PDF"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "primary",
                size: "sm",
                onClick: () => navigate({ to: "/tailor/$resumeId", params: { resumeId } }),
                "data-ocid": "editor.tailor_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Bot, { className: "w-3.5 h-3.5" }),
                  "Tailor with AI"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex-1 overflow-y-auto p-5 flex flex-col items-center",
              id: "print-area",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResumePreview, { resume: draft })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @media print {
          body > * { display: none !important; }
          #print-area { display: block !important; position: fixed; inset: 0; }
          #resume-preview-print { box-shadow: none !important; border-radius: 0 !important; width: 100%; height: 100%; aspect-ratio: auto !important; }
        }
      ` })
  ] });
}
export {
  Editor
};
