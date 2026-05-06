import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, F as FileText, a as Link, S as Sparkles } from "./index-DS7juaKh.js";
import { B as Badge } from "./Badge-Bd9oPiAp.js";
import { B as Button } from "./Button-DNJqrXfQ.js";
import { C as Card, a as CardBody } from "./Card-VeUROE83.js";
import { C as Calendar } from "./calendar-DTvN-Zcc.js";
import { P as Pencil, T as Trash2 } from "./trash-2-EPTaXana.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }],
  ["path", { d: "M12 8v8", key: "napkw2" }]
];
const CirclePlus = createLucideIcon("circle-plus", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
];
const Ellipsis = createLucideIcon("ellipsis", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
];
const Share2 = createLucideIcon("share-2", __iconNode);
const TEMPLATE_COLORS = {
  classic: "bg-primary/20 text-primary",
  modern: "bg-accent/20 text-accent",
  minimal: "bg-secondary text-secondary-foreground",
  creative: "bg-chart-4/20 text-chart-4",
  executive: "bg-chart-2/20 text-chart-2",
  tech: "bg-chart-1/20 text-chart-1",
  elegant: "bg-chart-3/20 text-chart-3",
  bold: "bg-destructive/15 text-destructive"
};
function getTemplateColor(templateId) {
  const key = String(templateId).toLowerCase();
  return TEMPLATE_COLORS[key] ?? "bg-primary/15 text-primary";
}
function formatRelativeDate(ts) {
  const ms = Number(ts) / 1e6;
  const diff = Date.now() - ms;
  const days = Math.floor(diff / 864e5);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric"
  });
}
function ResumeCard({
  resume,
  template,
  index,
  onDelete,
  onDuplicate,
  isDuplicating,
  viewMode = "grid"
}) {
  const [menuOpen, setMenuOpen] = reactExports.useState(false);
  const menuRef = reactExports.useRef(null);
  const colorClass = getTemplateColor(resume.templateId);
  const templateName = (template == null ? void 0 : template.name) ?? String(resume.templateId);
  if (viewMode === "list") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        className: "group hover:shadow-elevated transition-smooth",
        "data-ocid": `resumes.item.${index}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardBody, { className: "py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0 ${colorClass}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground truncate", children: resume.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "muted", children: templateName })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate mt-0.5", children: resume.targetRole || "No target role set" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3.5 h-3.5" }),
            formatRelativeDate(resume.updatedAt)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/editor/$resumeId", params: { resumeId: resume.id }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                "data-ocid": `resumes.edit_button.${index}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" }),
                  "Edit"
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/tailor/$resumeId", params: { resumeId: resume.id }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                title: "AI Tailor",
                "data-ocid": `resumes.tailor_button.${index}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3.5 h-3.5 text-accent" })
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                title: "Duplicate",
                loading: isDuplicating,
                onClick: () => onDuplicate(resume.id),
                "data-ocid": `resumes.duplicate_button.${index}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                title: "Delete",
                onClick: () => onDelete(resume.id, resume.title),
                className: "hover:text-destructive",
                "data-ocid": `resumes.delete_button.${index}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
              }
            )
          ] })
        ] }) })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: "group hover:shadow-elevated transition-smooth overflow-hidden",
      "data-ocid": `resumes.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `h-24 relative flex items-center justify-center ${colorClass.split(" ")[0]} overflow-hidden`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col gap-2 p-4 opacity-25", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 bg-current rounded w-2/3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-current rounded w-1/2" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-current rounded w-full mt-1" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-current rounded w-3/4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-current rounded w-1/2" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-current rounded w-4/5" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-10 h-10 rounded-full bg-card/80 flex items-center justify-center shadow-subtle z-10 ${colorClass.split(" ")[1]}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-2 right-2 z-20", ref: menuRef, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    onClick: () => setMenuOpen((p) => !p),
                    className: "w-7 h-7 p-0 bg-card/80 hover:bg-card opacity-0 group-hover:opacity-100 transition-smooth-fast",
                    "data-ocid": `resumes.menu_button.${index}`,
                    "aria-label": "More actions",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Ellipsis, { className: "w-4 h-4" })
                  }
                ),
                menuOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "absolute right-0 top-8 w-36 bg-card border border-border rounded-lg shadow-elevated py-1 z-30",
                    "data-ocid": `resumes.dropdown_menu.${index}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Link,
                        {
                          to: "/editor/$resumeId",
                          params: { resumeId: resume.id },
                          onClick: () => setMenuOpen(false),
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "button",
                            {
                              type: "button",
                              className: "w-full flex items-center gap-2.5 px-3 py-2 text-xs text-foreground hover:bg-muted transition-smooth-fast",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" }),
                                " Edit"
                              ]
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Link,
                        {
                          to: "/tailor/$resumeId",
                          params: { resumeId: resume.id },
                          onClick: () => setMenuOpen(false),
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "button",
                            {
                              type: "button",
                              className: "w-full flex items-center gap-2.5 px-3 py-2 text-xs text-accent hover:bg-muted transition-smooth-fast",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3.5 h-3.5" }),
                                " AI Tailor"
                              ]
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Link,
                        {
                          to: "/preview/$shareToken",
                          params: { shareToken: resume.shareToken ?? resume.id },
                          onClick: () => setMenuOpen(false),
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "button",
                            {
                              type: "button",
                              className: "w-full flex items-center gap-2.5 px-3 py-2 text-xs text-foreground hover:bg-muted transition-smooth-fast",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5" }),
                                " Preview"
                              ]
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            onDuplicate(resume.id);
                            setMenuOpen(false);
                          },
                          className: "w-full flex items-center gap-2.5 px-3 py-2 text-xs text-foreground hover:bg-muted transition-smooth-fast",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5" }),
                            " Duplicate"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            setMenuOpen(false);
                          },
                          className: "w-full flex items-center gap-2.5 px-3 py-2 text-xs text-foreground hover:bg-muted transition-smooth-fast",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-3.5 h-3.5" }),
                            " Share"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("hr", { className: "border-border my-1" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            onDelete(resume.id, resume.title);
                            setMenuOpen(false);
                          },
                          className: "w-full flex items-center gap-2.5 px-3 py-2 text-xs text-destructive hover:bg-destructive/10 transition-smooth-fast",
                          "data-ocid": `resumes.delete_button.${index}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" }),
                            " Delete"
                          ]
                        }
                      )
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardBody, { className: "pt-4 pb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-start justify-between gap-2 mb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground truncate leading-snug", children: resume.title }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: resume.targetRole || "No target role" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3 pt-3 border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "muted", children: templateName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3 h-3" }),
              formatRelativeDate(resume.updatedAt)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5 mt-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/editor/$resumeId",
                params: { resumeId: resume.id },
                className: "flex-1",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "primary",
                    size: "sm",
                    className: "w-full",
                    "data-ocid": `resumes.edit_button.${index}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" }),
                      "Edit"
                    ]
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/tailor/$resumeId", params: { resumeId: resume.id }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                title: "AI Tailor",
                className: "hover:text-accent",
                "data-ocid": `resumes.tailor_button.${index}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3.5 h-3.5" })
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                title: "Duplicate",
                loading: isDuplicating,
                onClick: () => onDuplicate(resume.id),
                "data-ocid": `resumes.duplicate_button.${index}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5" })
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  CirclePlus as C,
  ResumeCard as R
};
