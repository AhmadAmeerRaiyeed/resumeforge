import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, F as FileText, L as LayoutTemplate, S as Sparkles, a as Link, b as Spinner } from "./index-DS7juaKh.js";
import { u as useTemplates, C as CreateResumeModal, a as ue } from "./CreateResumeModal-BGwTsj8y.js";
import { C as CirclePlus, R as ResumeCard } from "./ResumeCard-03m5sl4Z.js";
import { B as Badge } from "./Badge-Bd9oPiAp.js";
import { B as Button } from "./Button-DNJqrXfQ.js";
import { C as Card, a as CardBody } from "./Card-VeUROE83.js";
import { u as useResumes } from "./useResumes-fl4bRHb-.js";
import { C as Clock } from "./clock-D9hllCcN.js";
import "./backend-BQJ1RzUG.js";
import "./useBackend-CrWrthAZ.js";
import "./loader-circle-DEDQvTlJ.js";
import "./chevron-right-DYxiPZ7Z.js";
import "./calendar-DTvN-Zcc.js";
import "./trash-2-EPTaXana.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
];
const ChartColumn = createLucideIcon("chart-column", __iconNode);
function formatDate(ts) {
  const ms = Number(ts) / 1e6;
  if (ms === 0) return "—";
  const diff = Date.now() - ms;
  const days = Math.floor(diff / 864e5);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric"
  });
}
function Dashboard() {
  const {
    data: resumes,
    isLoading,
    duplicateResume,
    deleteResume
  } = useResumes();
  const { data: templates } = useTemplates();
  const [createOpen, setCreateOpen] = reactExports.useState(false);
  const [duplicatingId, setDuplicatingId] = reactExports.useState(null);
  const recent = (resumes ?? []).slice(0, 4);
  const totalResumes = (resumes == null ? void 0 : resumes.length) ?? 0;
  const templatesUsed = new Set((resumes ?? []).map((r) => r.templateId)).size;
  const lastUpdated = resumes && resumes.length > 0 ? formatDate(
    resumes.reduce((a, b) => a.updatedAt > b.updatedAt ? a : b).updatedAt
  ) : "—";
  const totalTemplates = (templates == null ? void 0 : templates.length) ?? 0;
  const stats = [
    {
      label: "Total Resumes",
      value: isLoading ? "…" : String(totalResumes),
      icon: FileText,
      color: "bg-primary/10 text-primary"
    },
    {
      label: "Templates Used",
      value: isLoading ? "…" : String(templatesUsed),
      icon: LayoutTemplate,
      color: "bg-accent/10 text-accent"
    },
    {
      label: "AI Sessions",
      value: "—",
      icon: Sparkles,
      color: "bg-chart-4/15 text-chart-4"
    },
    {
      label: "Last Edited",
      value: isLoading ? "…" : lastUpdated,
      icon: Clock,
      color: "bg-chart-2/15 text-chart-2"
    }
  ];
  const handleDuplicate = async (id) => {
    setDuplicatingId(id);
    try {
      await duplicateResume.mutateAsync(id);
      ue.success("Resume duplicated", {
        description: "A copy has been added to your list."
      });
    } catch {
      ue.error("Failed to duplicate resume");
    } finally {
      setDuplicatingId(null);
    }
  };
  const handleDelete = (id, title) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    deleteResume.mutate(id, {
      onSuccess: () => ue.success("Resume deleted"),
      onError: () => ue.error("Failed to delete resume")
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-full bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border px-8 py-6 shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto flex items-start justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Dashboard" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Your resume workspace — build, tailor, and impress." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "accent",
          size: "md",
          onClick: () => setCreateOpen(true),
          "data-ocid": "dashboard.create_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "w-4 h-4" }),
            "New Resume"
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-8 py-8 space-y-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: stats.map(({ label, value, icon: Icon, color }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          variant: "default",
          className: "hover:shadow-elevated transition-smooth",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardBody, { className: "py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-display mb-1", children: label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground", children: value })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-9 h-9 rounded-md flex items-center justify-center ${color}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4" })
              }
            )
          ] }) })
        },
        label
      )) }),
      !isLoading && totalResumes === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl overflow-hidden bg-gradient-to-br from-accent/10 via-primary/5 to-background border border-accent/20 p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row items-center gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-xl bg-accent/15 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "w-8 h-8 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-center md:text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-foreground", children: "Build your first resume in minutes" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1 max-w-md", children: [
            "Choose from ",
            totalTemplates,
            " professional templates, then let our AI tailor it to any job description."
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-2 flex-shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "accent",
              size: "md",
              onClick: () => setCreateOpen(true),
              "data-ocid": "dashboard.hero_create_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "w-4 h-4" }),
                "Create Resume"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/templates", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "md",
              "data-ocid": "dashboard.hero_templates_button",
              children: "Browse Templates"
            }
          ) })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "Recent Resumes" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: totalResumes > 0 ? `${totalResumes} total` : "Nothing yet" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            totalResumes > 4 && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/resumes", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                "data-ocid": "dashboard.view_all_link",
                children: "View all"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: () => setCreateOpen(true),
                "data-ocid": "dashboard.create_secondary_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "w-3.5 h-3.5" }),
                  "New"
                ]
              }
            )
          ] })
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex justify-center py-16",
            "data-ocid": "dashboard.loading_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "lg" })
          }
        ) : !resumes || resumes.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { variant: "flat", className: "border-dashed border-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          CardBody,
          {
            className: "flex flex-col items-center py-14 text-center",
            "data-ocid": "dashboard.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-xl bg-muted flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-7 h-7 text-muted-foreground/50" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-base mb-1", children: "No resumes yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-5 max-w-xs", children: "Create your first resume to get started. Pick a template and go!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "accent",
                    size: "md",
                    onClick: () => setCreateOpen(true),
                    "data-ocid": "dashboard.empty_create_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "w-4 h-4" }),
                      "Create Resume"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/templates", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", size: "md", children: "Browse Templates" }) })
              ] })
            ]
          }
        ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: recent.map((resume, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResumeCard,
          {
            resume,
            template: templates == null ? void 0 : templates.find(
              (t) => t.id === String(resume.templateId)
            ),
            index: i + 1,
            onDelete: handleDelete,
            onDuplicate: handleDuplicate,
            isDuplicating: duplicatingId === resume.id,
            viewMode: "grid"
          },
          resume.id
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground mb-5", children: "Quick Actions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              className: "hover:shadow-elevated transition-smooth cursor-pointer group",
              onClick: () => setCreateOpen(true),
              "data-ocid": "dashboard.quick_create_card",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardBody, { className: "flex items-center gap-4 py-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/25 transition-smooth-fast", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "w-5 h-5 text-accent" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm", children: "New Resume" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Start from a template" })
                ] })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/templates", className: "block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              className: "hover:shadow-elevated transition-smooth cursor-pointer group h-full",
              "data-ocid": "dashboard.quick_templates_card",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardBody, { className: "flex items-center gap-4 py-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-smooth-fast", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutTemplate, { className: "w-5 h-5 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm", children: "Templates" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: totalTemplates ? `${totalTemplates} designs` : "Browse designs" })
                ] })
              ] })
            }
          ) }),
          resumes && resumes.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/tailor/$resumeId",
              params: { resumeId: resumes[0].id },
              className: "block",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Card,
                {
                  className: "hover:shadow-elevated transition-smooth cursor-pointer group h-full",
                  "data-ocid": "dashboard.quick_tailor_card",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardBody, { className: "flex items-center gap-4 py-5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-chart-4/15 flex items-center justify-center flex-shrink-0 group-hover:bg-chart-4/25 transition-smooth-fast", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-5 h-5 text-chart-4" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm", children: "AI Tailor" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Match a job posting" })
                    ] })
                  ] })
                }
              )
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              className: "opacity-50",
              "data-ocid": "dashboard.quick_tailor_disabled_card",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardBody, { className: "flex items-center gap-4 py-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-chart-4/15 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-5 h-5 text-chart-4" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm", children: "AI Tailor" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Create a resume first" })
                ] })
              ] })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          variant: "flat",
          className: "bg-gradient-to-r from-primary/5 to-accent/5 border-primary/15",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardBody, { className: "flex flex-col sm:flex-row items-center gap-4 py-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-center sm:text-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm", children: "Stand out with creative sections" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Add Open Source Contributions, Tech Skills Proficiency, Publications, and more — sections most resumes don't have." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "accent", className: "flex-shrink-0", children: "New" })
          ] })
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CreateResumeModal,
      {
        open: createOpen,
        template: null,
        onClose: () => setCreateOpen(false)
      }
    )
  ] });
}
export {
  Dashboard
};
