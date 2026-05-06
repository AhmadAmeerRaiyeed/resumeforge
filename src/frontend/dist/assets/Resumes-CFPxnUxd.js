import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, b as Spinner, F as FileText } from "./index-DS7juaKh.js";
import { u as useTemplates, C as CreateResumeModal, a as ue } from "./CreateResumeModal-BGwTsj8y.js";
import { C as CirclePlus, R as ResumeCard } from "./ResumeCard-03m5sl4Z.js";
import { B as Button } from "./Button-DNJqrXfQ.js";
import { C as Card, a as CardBody } from "./Card-VeUROE83.js";
import { u as useResumes, X } from "./useResumes-fl4bRHb-.js";
import { S as Search } from "./search-b88nsXwl.js";
import "./Badge-Bd9oPiAp.js";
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
const __iconNode$3 = [
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }],
  ["path", { d: "M11 12h4", key: "q8tih4" }],
  ["path", { d: "M11 16h7", key: "uosisv" }],
  ["path", { d: "M11 20h10", key: "jvxblo" }]
];
const ArrowUpNarrowWide = createLucideIcon("arrow-up-narrow-wide", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
];
const LayoutGrid = createLucideIcon("layout-grid", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 12h.01", key: "nlz23k" }],
  ["path", { d: "M3 18h.01", key: "1tta3j" }],
  ["path", { d: "M3 6h.01", key: "1rqtza" }],
  ["path", { d: "M8 12h13", key: "1za7za" }],
  ["path", { d: "M8 18h13", key: "1lx6n3" }],
  ["path", { d: "M8 6h13", key: "ik3vkj" }]
];
const List = createLucideIcon("list", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
function DeleteConfirmDialog({
  title,
  onConfirm,
  onCancel,
  isDeleting
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "dialog",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent border-0 max-w-none max-h-none w-full h-full",
      "data-ocid": "delete_resume.dialog",
      open: true,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 bg-foreground/20 backdrop-blur-sm",
            onClick: onCancel,
            onKeyDown: (e) => e.key === "Escape" && onCancel(),
            role: "presentation"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-card border border-border rounded-xl shadow-elevated w-full max-w-sm p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-md bg-destructive/10 flex items-center justify-center flex-shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-destructive" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground", children: "Delete resume?" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                  '"',
                  title,
                  '"'
                ] }),
                " ",
                "will be permanently deleted. This action cannot be undone."
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "md",
                onClick: onCancel,
                "data-ocid": "delete_resume.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "destructive",
                size: "md",
                loading: isDeleting,
                onClick: onConfirm,
                "data-ocid": "delete_resume.confirm_button",
                children: "Delete"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function sortResumes(resumes, key) {
  return [...resumes].sort((a, b) => {
    if (key === "updatedAt") return Number(b.updatedAt - a.updatedAt);
    if (key === "title") return a.title.localeCompare(b.title);
    if (key === "templateId")
      return String(a.templateId).localeCompare(String(b.templateId));
    return 0;
  });
}
const SORT_OPTIONS = [
  { label: "Last Modified", value: "updatedAt" },
  { label: "Name", value: "title" },
  { label: "Template", value: "templateId" }
];
function Resumes() {
  const {
    data: resumes,
    isLoading,
    deleteResume,
    duplicateResume
  } = useResumes();
  const { data: templates } = useTemplates();
  const [createOpen, setCreateOpen] = reactExports.useState(false);
  const [viewMode, setViewMode] = reactExports.useState("grid");
  const [sortKey, setSortKey] = reactExports.useState("updatedAt");
  const [search, setSearch] = reactExports.useState("");
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const [duplicatingId, setDuplicatingId] = reactExports.useState(null);
  const filtered = reactExports.useMemo(() => {
    const base = sortResumes(resumes ?? [], sortKey);
    if (!search.trim()) return base;
    const q = search.toLowerCase();
    return base.filter(
      (r) => r.title.toLowerCase().includes(q) || r.targetRole.toLowerCase().includes(q) || r.templateId.toString().toLowerCase().includes(q)
    );
  }, [resumes, sortKey, search]);
  const handleDuplicate = async (id) => {
    setDuplicatingId(id);
    try {
      await duplicateResume.mutateAsync(id);
      ue.success("Resume duplicated", {
        description: "A copy has been added to your list."
      });
    } catch {
      ue.error("Failed to duplicate");
    } finally {
      setDuplicatingId(null);
    }
  };
  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await deleteResume.mutateAsync(deleteTarget.id);
      ue.success("Resume deleted");
    } catch {
      ue.error("Failed to delete");
    } finally {
      setDeleteTarget(null);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-full bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border px-8 py-6 shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto flex items-start justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "My Resumes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: resumes ? `${resumes.length} resume${resumes.length !== 1 ? "s" : ""} — keep them sharp.` : "Manage and edit all your resumes" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "accent",
          size: "md",
          onClick: () => setCreateOpen(true),
          "data-ocid": "resumes.create_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "w-4 h-4" }),
            "Create Resume"
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-8 py-6", children: [
      ((resumes == null ? void 0 : resumes.length) ?? 0) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-48", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              value: search,
              onChange: (e) => setSearch(e.target.value),
              placeholder: "Search resumes…",
              className: "w-full h-9 rounded-md border border-input bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth-fast",
              "data-ocid": "resumes.search_input"
            }
          ),
          search && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setSearch(""),
              className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpNarrowWide, { className: "w-4 h-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              value: sortKey,
              onChange: (e) => setSortKey(e.target.value),
              className: "h-9 rounded-md border border-input bg-background pl-2 pr-6 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth-fast appearance-none cursor-pointer",
              "data-ocid": "resumes.sort_select",
              children: SORT_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, o.value))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex rounded-md border border-border overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setViewMode("grid"),
              className: `flex items-center justify-center w-9 h-9 transition-smooth-fast ${viewMode === "grid" ? "bg-accent text-accent-foreground" : "bg-card text-muted-foreground hover:bg-muted"}`,
              "data-ocid": "resumes.grid_toggle",
              "aria-label": "Grid view",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "w-4 h-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setViewMode("list"),
              className: `flex items-center justify-center w-9 h-9 transition-smooth-fast ${viewMode === "list" ? "bg-accent text-accent-foreground" : "bg-card text-muted-foreground hover:bg-muted"}`,
              "data-ocid": "resumes.list_toggle",
              "aria-label": "List view",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(List, { className: "w-4 h-4" })
            }
          )
        ] })
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex justify-center py-20",
          "data-ocid": "resumes.loading_state",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "lg" })
        }
      ) : !resumes || resumes.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { variant: "flat", className: "border-dashed border-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        CardBody,
        {
          className: "flex flex-col items-center py-20 text-center",
          "data-ocid": "resumes.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-2xl bg-muted flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-8 h-8 text-muted-foreground/40" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-lg mb-2", children: "No resumes yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6 max-w-xs", children: "Create your first resume from one of our professionally designed templates." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "accent",
                size: "lg",
                onClick: () => setCreateOpen(true),
                "data-ocid": "resumes.empty_create_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "w-4 h-4" }),
                  "Create Your First Resume"
                ]
              }
            )
          ]
        }
      ) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center py-16 text-center",
          "data-ocid": "resumes.search_empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-8 h-8 text-muted-foreground/40 mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-semibold text-foreground", children: [
              'No results for "',
              search,
              '"'
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Try a different name or template" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                className: "mt-3",
                onClick: () => setSearch(""),
                children: "Clear search"
              }
            )
          ]
        }
      ) : viewMode === "grid" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: filtered.map((resume, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        ResumeCard,
        {
          resume,
          template: templates == null ? void 0 : templates.find(
            (t) => t.id === String(resume.templateId)
          ),
          index: i + 1,
          onDelete: (id, title) => setDeleteTarget({ id, title }),
          onDuplicate: handleDuplicate,
          isDuplicating: duplicatingId === resume.id,
          viewMode: "grid"
        },
        resume.id
      )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: filtered.map((resume, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        ResumeCard,
        {
          resume,
          template: templates == null ? void 0 : templates.find(
            (t) => t.id === String(resume.templateId)
          ),
          index: i + 1,
          onDelete: (id, title) => setDeleteTarget({ id, title }),
          onDuplicate: handleDuplicate,
          isDuplicating: duplicatingId === resume.id,
          viewMode: "list"
        },
        resume.id
      )) })
    ] }),
    deleteTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(
      DeleteConfirmDialog,
      {
        title: deleteTarget.title,
        onConfirm: handleDeleteConfirm,
        onCancel: () => setDeleteTarget(null),
        isDeleting: deleteResume.isPending
      }
    ),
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
  Resumes
};
