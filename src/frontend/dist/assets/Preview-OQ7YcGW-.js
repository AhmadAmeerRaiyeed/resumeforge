import { e as useParams, j as jsxRuntimeExports, b as Spinner } from "./index-DS7juaKh.js";
import { g as getTemplate, R as ResumeContent } from "./TemplateStyles-C23aoNUk.js";
import { u as useBackend } from "./useBackend-CrWrthAZ.js";
import { u as useQuery } from "./backend-BQJ1RzUG.js";
function Preview() {
  var _a;
  const { shareToken } = useParams({ from: "/preview/$shareToken" });
  const { actor, isLoading: actorLoading } = useBackend();
  const { data: resume, isLoading } = useQuery({
    queryKey: ["public-resume", shareToken],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPublicResume(shareToken);
    },
    enabled: !!actor && !actorLoading && !!shareToken
  });
  const template = resume ? getTemplate(String(resume.templateId)) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border px-6 py-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-md bg-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground text-xs font-bold", children: "RF" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm text-foreground", children: "ResumeForge" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono", children: shareToken })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex items-center justify-center p-8", children: [
      (isLoading || actorLoading) && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex items-center justify-center py-20",
          "data-ocid": "preview.loading_state",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "lg" })
        }
      ),
      !isLoading && !actorLoading && !resume && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "max-w-md w-full bg-card border border-border shadow-elevated rounded-lg p-10 text-center",
          "data-ocid": "preview.error_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-lg mb-1", children: "Resume not found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "This resume may no longer be public or the link is invalid." })
          ]
        }
      ),
      resume && template && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl w-full", "data-ocid": "preview.resume_card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: resume.title }),
          resume.targetRole && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: resume.targetRole })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-lg shadow-elevated overflow-hidden",
            style: { minHeight: 480 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `${template.headerBg} ${template.headerText} px-6 py-5`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-base font-bold leading-tight", children: ((_a = resume.sections.contact) == null ? void 0 : _a.name) ?? resume.title }),
                    resume.sections.contact && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs mt-1 opacity-80 flex flex-wrap gap-x-3 gap-y-0.5", children: [
                      resume.sections.contact.email && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: resume.sections.contact.email }),
                      resume.sections.contact.phone && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: resume.sections.contact.phone }),
                      resume.sections.contact.location && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: resume.sections.contact.location })
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1", style: { minHeight: 360 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResumeContent, { sections: resume.sections, template }) })
            ]
          }
        )
      ] })
    ] })
  ] });
}
export {
  Preview
};
