import { c as createLucideIcon, j as jsxRuntimeExports, r as reactExports, L as LayoutTemplate } from "./index-DS7juaKh.js";
import { u as useTemplates, C as CreateResumeModal } from "./CreateResumeModal-BGwTsj8y.js";
import { C as Check } from "./loader-circle-DEDQvTlJ.js";
import { S as Search } from "./search-b88nsXwl.js";
import { X } from "./useResumes-fl4bRHb-.js";
import "./Badge-Bd9oPiAp.js";
import "./Button-DNJqrXfQ.js";
import "./backend-BQJ1RzUG.js";
import "./useBackend-CrWrthAZ.js";
import "./chevron-right-DYxiPZ7Z.js";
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
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
const SAMPLE = {
  name: "Jessica Bann",
  title: "Senior Product Designer",
  email: "jessica@example.com",
  phone: "(415) 555-0192",
  location: "San Francisco, CA",
  experience: [
    {
      company: "Acme Corp",
      role: "Lead Product Designer",
      period: "2021 – Present",
      bullet: "Redesigned checkout flow, increasing conversion by 34%"
    },
    {
      company: "Nova Labs",
      role: "UX Designer",
      period: "2018 – 2021",
      bullet: "Built design system adopted across 6 product teams"
    }
  ],
  skills: ["Figma", "React", "User Research", "Prototyping", "Agile"],
  education: "B.S. Computer Science — Stanford University, 2017"
};
const sansSerif = "Arial, sans-serif";
const serif = "Georgia, serif";
const mono = "monospace";
const timesSerif = "Times New Roman, Times, serif";
const palatino = "Palatino Linotype, Palatino, serif";
function ModernProPreview() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        fontFamily: sansSerif,
        fontSize: 10,
        lineHeight: 1.3,
        color: "#1a1a2e"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              background: "linear-gradient(135deg,#2d3a8c,#4f5fc0)",
              padding: "14px 16px",
              color: "#fff"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 16, fontWeight: 800, letterSpacing: "-0.3px" }, children: SAMPLE.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 9, opacity: 0.85, marginTop: 2 }, children: SAMPLE.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    gap: 10,
                    marginTop: 6,
                    fontSize: 7,
                    opacity: 0.75
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: SAMPLE.email }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: SAMPLE.phone })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "10px 16px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                fontSize: 8,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: 1,
                color: "#2d3a8c",
                borderBottom: "1.5px solid #2d3a8c",
                paddingBottom: 2,
                marginBottom: 6
              },
              children: "Experience"
            }
          ),
          SAMPLE.experience.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: 6 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontWeight: 700, fontSize: 8.5 }, children: e.role }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7.5, color: "#555" }, children: [
              e.company,
              " · ",
              e.period
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7, color: "#333", marginTop: 2 }, children: [
              "• ",
              e.bullet
            ] })
          ] }, e.role)),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                fontSize: 8,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: 1,
                color: "#2d3a8c",
                borderBottom: "1.5px solid #2d3a8c",
                paddingBottom: 2,
                marginBottom: 6,
                marginTop: 8
              },
              children: "Skills"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexWrap: "wrap", gap: 3 }, children: SAMPLE.skills.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              style: {
                background: "#e8eaf6",
                color: "#2d3a8c",
                borderRadius: 3,
                padding: "1px 5px",
                fontSize: 7
              },
              children: s
            },
            s
          )) })
        ] })
      ]
    }
  );
}
function CleanMinimalPreview() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        fontFamily: serif,
        fontSize: 10,
        lineHeight: 1.4,
        color: "#222",
        padding: "14px 16px"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              borderBottom: "2px solid #222",
              paddingBottom: 8,
              marginBottom: 8
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 18, fontWeight: 700, letterSpacing: "-0.5px" }, children: SAMPLE.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 9, color: "#555", marginTop: 2 }, children: SAMPLE.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7.5, color: "#888", marginTop: 3 }, children: [
                SAMPLE.email,
                " · ",
                SAMPLE.phone,
                " · ",
                SAMPLE.location
              ] })
            ]
          }
        ),
        SAMPLE.experience.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: 7 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontWeight: 700, fontSize: 8.5 }, children: [
            e.role,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontWeight: 400, color: "#777" }, children: [
              "— ",
              e.company
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 7.5, color: "#aaa", fontStyle: "italic" }, children: e.period }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7, marginTop: 2, color: "#444" }, children: [
            "• ",
            e.bullet
          ] })
        ] }, e.role)),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              marginTop: 8,
              fontSize: 8.5,
              fontWeight: 700,
              borderTop: "1px solid #ddd",
              paddingTop: 6
            },
            children: "Education"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 7.5, color: "#555", marginTop: 2 }, children: SAMPLE.education })
      ]
    }
  );
}
function CreativeSidebarPreview() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        fontFamily: sansSerif,
        display: "flex",
        fontSize: 10,
        lineHeight: 1.3,
        color: "#1a1a1a",
        minHeight: 180
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              width: 70,
              background: "#1a4a3a",
              padding: "14px 8px",
              color: "#fff",
              flexShrink: 0
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: "#2d7d5e",
                    margin: "0 auto 8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 12,
                    fontWeight: 700
                  },
                  children: "JB"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    fontSize: 7.5,
                    fontWeight: 700,
                    textAlign: "center",
                    marginBottom: 8
                  },
                  children: SAMPLE.name
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    fontSize: 7,
                    borderBottom: "1px solid rgba(255,255,255,0.2)",
                    paddingBottom: 5,
                    marginBottom: 5,
                    opacity: 0.85
                  },
                  children: "CONTACT"
                }
              ),
              [SAMPLE.email, SAMPLE.phone, SAMPLE.location].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    fontSize: 6.5,
                    marginBottom: 2,
                    opacity: 0.75,
                    wordBreak: "break-all"
                  },
                  children: c
                },
                c
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    fontSize: 7,
                    borderBottom: "1px solid rgba(255,255,255,0.2)",
                    paddingBottom: 5,
                    marginBottom: 5,
                    marginTop: 8,
                    opacity: 0.85
                  },
                  children: "SKILLS"
                }
              ),
              SAMPLE.skills.slice(0, 4).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: { fontSize: 6.5, marginBottom: 3, opacity: 0.85 },
                  children: [
                    "• ",
                    s
                  ]
                },
                s
              ))
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, padding: "14px 12px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 14, fontWeight: 800 }, children: SAMPLE.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                fontSize: 8.5,
                color: "#2d7d5e",
                fontWeight: 600,
                marginBottom: 8
              },
              children: SAMPLE.title
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                fontSize: 7.5,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: 1,
                color: "#1a4a3a",
                marginBottom: 4
              },
              children: "Experience"
            }
          ),
          SAMPLE.experience.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: 6 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontWeight: 700, fontSize: 8 }, children: e.role }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7, color: "#777" }, children: [
              e.company,
              " · ",
              e.period
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 6.5, marginTop: 1, color: "#444" }, children: [
              "• ",
              e.bullet
            ] })
          ] }, e.role))
        ] })
      ]
    }
  );
}
function ATSOptimizedPreview() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        fontFamily: mono,
        fontSize: 9.5,
        lineHeight: 1.4,
        color: "#000",
        padding: "14px 16px"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              textAlign: "center",
              borderBottom: "1px solid #000",
              paddingBottom: 8,
              marginBottom: 8
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 14, fontWeight: 700 }, children: SAMPLE.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 8.5, marginTop: 2 }, children: SAMPLE.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7.5, marginTop: 3, color: "#333" }, children: [
                SAMPLE.email,
                " | ",
                SAMPLE.phone,
                " | ",
                SAMPLE.location
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              fontSize: 8,
              fontWeight: 700,
              textTransform: "uppercase",
              marginBottom: 4
            },
            children: "Professional Experience"
          }
        ),
        SAMPLE.experience.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: 7 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "space-between" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: 700, fontSize: 8.5 }, children: e.role }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 7.5, color: "#555" }, children: e.period })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 7.5, fontStyle: "italic" }, children: e.company }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7, marginTop: 2 }, children: [
            "• ",
            e.bullet
          ] })
        ] }, e.role)),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              fontSize: 8,
              fontWeight: 700,
              textTransform: "uppercase",
              marginTop: 6,
              marginBottom: 3
            },
            children: "Core Competencies"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 7.5 }, children: SAMPLE.skills.join(" • ") })
      ]
    }
  );
}
function ExecutiveDarkPreview() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        fontFamily: serif,
        fontSize: 10,
        lineHeight: 1.3,
        color: "#f0ede8",
        background: "#1a1a1a",
        minHeight: 180
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              background: "#111",
              padding: "14px 16px",
              borderBottom: "2px solid #c9a84c"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    fontSize: 16,
                    fontWeight: 700,
                    letterSpacing: 1,
                    color: "#c9a84c"
                  },
                  children: SAMPLE.name
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    fontSize: 9,
                    color: "#bbb",
                    marginTop: 2,
                    letterSpacing: 1.5,
                    textTransform: "uppercase"
                  },
                  children: SAMPLE.title
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "10px 16px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7.5, color: "#888", marginBottom: 8 }, children: [
            SAMPLE.email,
            " · ",
            SAMPLE.phone
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                fontSize: 8,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: 1.5,
                color: "#c9a84c",
                marginBottom: 5
              },
              children: "Career Highlights"
            }
          ),
          SAMPLE.experience.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                marginBottom: 7,
                paddingLeft: 8,
                borderLeft: "1.5px solid #c9a84c"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontWeight: 700, fontSize: 8.5, color: "#e8e0d5" }, children: e.role }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7.5, color: "#aaa" }, children: [
                  e.company,
                  " · ",
                  e.period
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7, marginTop: 2, color: "#bbb" }, children: [
                  "• ",
                  e.bullet
                ] })
              ]
            },
            e.role
          ))
        ] })
      ]
    }
  );
}
function TechEngineerPreview() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        fontFamily: mono,
        fontSize: 9,
        lineHeight: 1.4,
        color: "#e2e8f0",
        background: "#0f172a",
        minHeight: 180
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "12px 14px", borderBottom: "1px solid #1e40af" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 13, fontWeight: 700, color: "#7dd3fc" }, children: SAMPLE.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 8, color: "#64748b", marginTop: 2 }, children: [
            "// ",
            SAMPLE.title
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 8, marginTop: 5 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                style: {
                  background: "#1e3a5f",
                  color: "#7dd3fc",
                  borderRadius: 3,
                  padding: "1px 5px",
                  fontSize: 6.5
                },
                children: "TypeScript"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                style: {
                  background: "#1e3a5f",
                  color: "#7dd3fc",
                  borderRadius: 3,
                  padding: "1px 5px",
                  fontSize: 6.5
                },
                children: "React"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                style: {
                  background: "#1e3a5f",
                  color: "#7dd3fc",
                  borderRadius: 3,
                  padding: "1px 5px",
                  fontSize: 6.5
                },
                children: "Node.js"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "8px 14px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 7.5, color: "#38bdf8", marginBottom: 5 }, children: "const experience = [" }),
          SAMPLE.experience.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: 5, paddingLeft: 8 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7.5, color: "#a78bfa" }, children: [
              " ",
              "{"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7, paddingLeft: 8, color: "#e2e8f0" }, children: [
              "role: ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "#86efac" }, children: [
                "'",
                e.role,
                "'"
              ] }),
              ","
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7, paddingLeft: 8, color: "#e2e8f0" }, children: [
              "company: ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "#86efac" }, children: [
                "'",
                e.company,
                "'"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7.5, color: "#a78bfa" }, children: [
              " ",
              "}"
            ] })
          ] }, e.role)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 7.5, color: "#38bdf8" }, children: "];" })
        ] })
      ]
    }
  );
}
function AcademicScholarPreview() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        fontFamily: timesSerif,
        fontSize: 10,
        lineHeight: 1.5,
        color: "#1a1a1a",
        padding: "14px 16px"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { textAlign: "center", marginBottom: 10 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 16, fontWeight: 700, letterSpacing: 0.5 }, children: SAMPLE.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 9, color: "#555", marginTop: 2 }, children: SAMPLE.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "#333", margin: "6px 0" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7.5, color: "#444" }, children: [
            SAMPLE.email,
            " · ",
            SAMPLE.phone,
            " · ",
            SAMPLE.location
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "#333", margin: "6px 0" } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: 6 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 9, fontWeight: 700, letterSpacing: 1 }, children: "Education" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 7.5, marginTop: 2, paddingLeft: 8 }, children: SAMPLE.education })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 9, fontWeight: 700, letterSpacing: 1 }, children: "Selected Experience" }),
          SAMPLE.experience.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: 5, paddingLeft: 8 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "space-between" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("em", { style: { fontSize: 8.5 }, children: e.role }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 7.5, color: "#777" }, children: e.period })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 7.5, color: "#444" }, children: e.company })
          ] }, e.role))
        ] })
      ]
    }
  );
}
function StartupBoldPreview() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        fontFamily: sansSerif,
        fontSize: 10,
        lineHeight: 1.3,
        color: "#fff",
        background: "#ff4757",
        minHeight: 180
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "14px 16px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 18, fontWeight: 900, letterSpacing: "-0.5px" }, children: SAMPLE.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                fontSize: 9,
                opacity: 0.85,
                marginTop: 1,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: 1.5
              },
              children: SAMPLE.title
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              background: "#fff",
              color: "#1a1a1a",
              borderRadius: "8px 8px 0 0",
              padding: "12px 16px",
              flex: 1
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: { display: "flex", gap: 8, marginBottom: 8, flexWrap: "wrap" },
                  children: SAMPLE.skills.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        background: "#ff4757",
                        color: "#fff",
                        borderRadius: 12,
                        padding: "2px 7px",
                        fontSize: 7,
                        fontWeight: 700
                      },
                      children: s
                    },
                    s
                  ))
                }
              ),
              SAMPLE.experience.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: 6 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontWeight: 800, fontSize: 8.5 }, children: [
                  e.role,
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontSize: 7, color: "#ff4757", fontWeight: 700 }, children: [
                    "@ ",
                    e.company
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 6.5, color: "#888" }, children: e.period }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7, marginTop: 2, color: "#333" }, children: [
                  "• ",
                  e.bullet
                ] })
              ] }, e.role))
            ]
          }
        )
      ]
    }
  );
}
function ClassicProfessionalPreview() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        fontFamily: palatino,
        fontSize: 10,
        lineHeight: 1.4,
        color: "#2c2c2c",
        padding: "14px 16px"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              textAlign: "center",
              marginBottom: 10,
              borderBottom: "2px solid #2c2c2c",
              paddingBottom: 8
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    fontSize: 17,
                    fontWeight: 700,
                    letterSpacing: 2,
                    textTransform: "uppercase"
                  },
                  children: SAMPLE.name
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    fontSize: 8.5,
                    color: "#666",
                    marginTop: 2,
                    letterSpacing: 1
                  },
                  children: SAMPLE.title
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7.5, color: "#888", marginTop: 4 }, children: [
                SAMPLE.email,
                " · ",
                SAMPLE.phone,
                " · ",
                SAMPLE.location
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              fontSize: 8.5,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 1.5,
              marginBottom: 5
            },
            children: "Professional Experience"
          }
        ),
        SAMPLE.experience.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: 8 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: 700, fontSize: 8.5 }, children: e.role }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 7.5, color: "#888", fontStyle: "italic" }, children: e.period })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                fontSize: 7.5,
                fontStyle: "italic",
                color: "#555",
                marginBottom: 2
              },
              children: e.company
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7, color: "#333" }, children: [
            "• ",
            e.bullet
          ] })
        ] }, e.role))
      ]
    }
  );
}
function TwoColumnGridPreview() {
  const widths = [75, 90, 65, 80, 70];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        fontFamily: sansSerif,
        fontSize: 9.5,
        lineHeight: 1.4,
        color: "#1a1a1a",
        minHeight: 180
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              background: "#f0f4ff",
              padding: "12px 16px",
              borderBottom: "3px solid #4361ee"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 15, fontWeight: 800, color: "#4361ee" }, children: SAMPLE.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 8.5, color: "#666", marginTop: 1 }, children: SAMPLE.title })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", flex: 1 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "10px 12px", borderRight: "1px solid #e5e7eb" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  fontSize: 7.5,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  color: "#4361ee",
                  marginBottom: 5
                },
                children: "Experience"
              }
            ),
            SAMPLE.experience.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: 6 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontWeight: 700, fontSize: 8 }, children: e.role }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 7, color: "#777" }, children: e.company }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 6.5, color: "#999" }, children: e.period })
            ] }, e.role))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "10px 12px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  fontSize: 7.5,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  color: "#4361ee",
                  marginBottom: 5
                },
                children: "Skills"
              }
            ),
            SAMPLE.skills.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: 3 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 7 }, children: s }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    height: 3,
                    background: "#e5e7eb",
                    borderRadius: 2,
                    marginTop: 1
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: {
                        height: 3,
                        background: "#4361ee",
                        borderRadius: 2,
                        width: `${widths[i % widths.length]}%`
                      }
                    }
                  )
                }
              )
            ] }, s)),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  fontSize: 7.5,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  color: "#4361ee",
                  marginBottom: 4,
                  marginTop: 8
                },
                children: "Education"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 7, color: "#444" }, children: SAMPLE.education })
          ] })
        ] })
      ]
    }
  );
}
function CompactDensePreview() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        fontFamily: sansSerif,
        fontSize: 8.5,
        lineHeight: 1.25,
        color: "#1a1a1a",
        padding: "10px 14px"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              borderBottom: "1px solid #333",
              paddingBottom: 5,
              marginBottom: 5
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 14, fontWeight: 800 }, children: SAMPLE.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 8, color: "#555" }, children: SAMPLE.title })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { textAlign: "right", fontSize: 7, color: "#888" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: SAMPLE.email }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: SAMPLE.phone })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              fontSize: 7.5,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 0.8,
              color: "#333",
              marginBottom: 3
            },
            children: "EXPERIENCE"
          }
        ),
        SAMPLE.experience.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: { display: "flex", gap: 6, marginBottom: 4, fontSize: 7.5 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#888", flexShrink: 0, width: 55 }, children: e.period }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: 700 }, children: e.role }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "#555" }, children: [
                  ", ",
                  e.company
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 7, color: "#444", marginTop: 1 }, children: [
                  "• ",
                  e.bullet
                ] })
              ] })
            ]
          },
          e.role
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              fontSize: 7.5,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 0.8,
              color: "#333",
              marginBottom: 3,
              marginTop: 6
            },
            children: "SKILLS"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 7.5, color: "#444" }, children: SAMPLE.skills.join(" · ") })
      ]
    }
  );
}
function CreativeArtisanPreview() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        fontFamily: serif,
        fontSize: 10,
        lineHeight: 1.4,
        color: "#2c1810",
        minHeight: 180
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              background: "linear-gradient(135deg,#d4633a,#e8952e,#f5c842)",
              padding: "14px 16px"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    fontSize: 17,
                    fontWeight: 700,
                    color: "#fff",
                    letterSpacing: "-0.3px"
                  },
                  children: SAMPLE.name
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    fontSize: 9,
                    color: "rgba(255,255,255,0.85)",
                    marginTop: 2,
                    fontStyle: "italic"
                  },
                  children: SAMPLE.title
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", gap: 8, marginTop: 6 }, children: SAMPLE.skills.slice(0, 3).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  style: {
                    background: "rgba(255,255,255,0.25)",
                    color: "#fff",
                    borderRadius: 10,
                    padding: "1px 7px",
                    fontSize: 6.5
                  },
                  children: s
                },
                s
              )) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "10px 16px", background: "#fdf8f2" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                fontSize: 8,
                fontWeight: 700,
                color: "#d4633a",
                textTransform: "uppercase",
                letterSpacing: 1.5,
                marginBottom: 6
              },
              children: "Portfolio of Work"
            }
          ),
          SAMPLE.experience.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                marginBottom: 7,
                paddingLeft: 8,
                borderLeft: "2px solid #e8952e"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontWeight: 700, fontSize: 8.5, color: "#2c1810" }, children: e.role }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: { fontSize: 7.5, color: "#d4633a", fontStyle: "italic" },
                    children: [
                      e.company,
                      " · ",
                      e.period
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 7, marginTop: 1, color: "#555" }, children: e.bullet })
              ]
            },
            e.role
          ))
        ] })
      ]
    }
  );
}
const PREVIEW_MAP = {
  "modern-pro": ModernProPreview,
  "clean-minimal": CleanMinimalPreview,
  "creative-sidebar": CreativeSidebarPreview,
  "ats-optimized": ATSOptimizedPreview,
  "executive-dark": ExecutiveDarkPreview,
  "tech-engineer": TechEngineerPreview,
  "academic-scholar": AcademicScholarPreview,
  "startup-bold": StartupBoldPreview,
  "classic-professional": ClassicProfessionalPreview,
  "two-column-grid": TwoColumnGridPreview,
  "compact-dense": CompactDensePreview,
  "creative-artisan": CreativeArtisanPreview
};
function TemplatePreview({ templateId, className }) {
  const PreviewComponent = PREVIEW_MAP[templateId];
  if (!PreviewComponent) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className,
      style: {
        width: "100%",
        height: "100%",
        overflow: "hidden",
        position: "relative",
        background: "#fff"
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          style: {
            width: 200,
            height: 260,
            position: "absolute",
            top: 0,
            left: 0,
            transformOrigin: "top left",
            transform: "scale(0.5)",
            pointerEvents: "none"
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(PreviewComponent, {})
        }
      )
    }
  );
}
const CATEGORY_COLORS = {
  Modern: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800",
  Minimal: "bg-muted text-muted-foreground border-border",
  Creative: "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800",
  "ATS-Friendly": "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/60 dark:text-green-300 dark:border-green-800",
  Executive: "bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-950/60 dark:text-yellow-300 dark:border-yellow-800",
  Technical: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800",
  Academic: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800",
  Professional: "bg-muted text-muted-foreground border-border"
};
const COLOR_SCHEME_DOTS = {
  "modern-pro": ["#2d3a8c", "#4f5fc0", "#e8eaf6", "#1a1a2e"],
  "clean-minimal": ["#222", "#555", "#eee", "#888"],
  "creative-sidebar": ["#1a4a3a", "#2d7d5e", "#e8f5ef", "#333"],
  "ats-optimized": ["#000", "#333", "#f5f5f5", "#777"],
  "executive-dark": ["#1a1a1a", "#c9a84c", "#111", "#888"],
  "tech-engineer": ["#0f172a", "#7dd3fc", "#1e40af", "#a78bfa"],
  "academic-scholar": ["#1a1a1a", "#444", "#f9f9f9", "#666"],
  "startup-bold": ["#ff4757", "#fff", "#ff6b81", "#333"],
  "classic-professional": ["#2c2c2c", "#666", "#f8f7f4", "#aaa"],
  "two-column-grid": ["#4361ee", "#f0f4ff", "#e5e7eb", "#666"],
  "compact-dense": ["#333", "#555", "#fafafa", "#888"],
  "creative-artisan": ["#d4633a", "#e8952e", "#f5c842", "#fdf8f2"]
};
function TemplateCard({
  template,
  index,
  isSelected,
  onSelect,
  onUse
}) {
  const categoryClass = CATEGORY_COLORS[template.category] ?? "bg-muted text-muted-foreground border-border";
  const dots = COLOR_SCHEME_DOTS[template.id] ?? [
    "#888",
    "#aaa",
    "#ccc",
    "#eee"
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      tabIndex: 0,
      "data-ocid": `templates.item.${index}`,
      onClick: () => onSelect(template.id),
      onKeyDown: (e) => e.key === "Enter" && onSelect(template.id),
      className: `group relative rounded-xl border bg-card overflow-hidden cursor-pointer transition-all duration-200 hover:-translate-y-0.5 text-left w-full ${isSelected ? "ring-2 ring-primary border-primary shadow-elevated" : "border-border hover:border-primary/40 hover:shadow-[0_8px_24px_-6px_rgba(0,0,0,0.12)]"}`,
      children: [
        isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2.5 right-2.5 z-20 w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3.5 h-3.5 text-primary-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "aspect-[3/4] relative overflow-hidden bg-white", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TemplatePreview, { templateId: template.id }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-all duration-200 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": `templates.use_button.${index}`,
              onClick: (e) => {
                e.stopPropagation();
                onUse(template.id);
              },
              className: "opacity-0 group-hover:opacity-100 transition-all duration-200 translate-y-2 group-hover:translate-y-0 bg-primary text-primary-foreground text-xs font-display font-semibold px-4 py-2 rounded-lg shadow-elevated flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5" }),
                "Use Template"
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-[13px] text-foreground leading-tight truncate", children: template.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `flex-shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full border ${categoryClass}`,
                children: template.category
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground leading-snug line-clamp-2 mb-2.5", children: template.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            dots.map((color) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-3.5 h-3.5 rounded-full border border-border/50 shadow-sm flex-shrink-0",
                style: { background: color }
              },
              color
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground ml-auto", children: template.colorScheme })
          ] })
        ] })
      ]
    }
  );
}
const CATEGORIES = [
  "All",
  "Modern",
  "Minimal",
  "Creative",
  "ATS-Friendly",
  "Executive",
  "Technical",
  "Academic"
];
const TEMPLATE_DEFS = [
  {
    id: "modern-pro",
    name: "Modern Pro",
    category: "Modern",
    description: "Bold gradient header with clean typography. Great for tech and product roles.",
    colorScheme: "Indigo + White"
  },
  {
    id: "clean-minimal",
    name: "Clean Minimal",
    category: "Minimal",
    description: "Timeless serif design with generous whitespace. Universally accepted by all industries.",
    colorScheme: "Black + White"
  },
  {
    id: "creative-sidebar",
    name: "Creative Sidebar",
    category: "Creative",
    description: "Dark green sidebar with contact info and skills. Eye-catching and highly readable.",
    colorScheme: "Forest + White"
  },
  {
    id: "ats-optimized",
    name: "ATS Optimized",
    category: "ATS-Friendly",
    description: "Monospace layout structured for applicant tracking systems. Maximum parse accuracy.",
    colorScheme: "Pure Black"
  },
  {
    id: "executive-dark",
    name: "Executive Dark",
    category: "Executive",
    description: "Gold accents on charcoal. Commands attention for senior leadership positions.",
    colorScheme: "Charcoal + Gold"
  },
  {
    id: "tech-engineer",
    name: "Tech Engineer",
    category: "Technical",
    description: "Dark IDE-inspired theme with code-style formatting. Perfect for software engineers.",
    colorScheme: "Midnight + Cyan"
  },
  {
    id: "academic-scholar",
    name: "Academic Scholar",
    category: "Academic",
    description: "Double-rule dividers and small-caps headings. Suited for research and academia.",
    colorScheme: "Classic Ivory"
  },
  {
    id: "startup-bold",
    name: "Startup Bold",
    category: "Creative",
    description: "Red header with bold typography and pill-shaped skill badges. High energy and memorable.",
    colorScheme: "Red + White"
  },
  {
    id: "classic-professional",
    name: "Classic Professional",
    category: "Minimal",
    description: "Palatino serif with centered header and spaced caps. Traditional and authoritative.",
    colorScheme: "Charcoal + Ivory"
  },
  {
    id: "two-column-grid",
    name: "Two-Column Grid",
    category: "Modern",
    description: "Split layout with skill bars and experience. Efficient use of space for dense CVs.",
    colorScheme: "Blue + Light Gray"
  },
  {
    id: "compact-dense",
    name: "Compact Dense",
    category: "Minimal",
    description: "Maximum information density with tabular layout. Fits more in less space.",
    colorScheme: "Dark Gray + White"
  },
  {
    id: "creative-artisan",
    name: "Creative Artisan",
    category: "Creative",
    description: "Warm gradient header with orange-to-gold palette. Stands out in creative fields.",
    colorScheme: "Amber + Cream"
  }
];
function Templates() {
  var _a;
  const { data: backendTemplates, isLoading } = useTemplates();
  const [search, setSearch] = reactExports.useState("");
  const [activeCategory, setActiveCategory] = reactExports.useState("All");
  const [selectedId, setSelectedId] = reactExports.useState(null);
  const [modalTemplateId, setModalTemplateId] = reactExports.useState(null);
  const allTemplates = TEMPLATE_DEFS.map((def) => {
    const backendMatch = (backendTemplates ?? []).find((t) => t.id === def.id);
    return backendMatch ?? def;
  });
  const filtered = allTemplates.filter(
    (t) => (activeCategory === "All" || t.category === activeCategory) && t.name.toLowerCase().includes(search.toLowerCase())
  );
  const modalTemplate = modalTemplateId ? allTemplates.find((t) => t.id === modalTemplateId) ?? null : null;
  const handleUse = (id) => {
    setSelectedId(id);
    setModalTemplateId(id);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8 max-w-7xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground tracking-tight", children: "Resume Templates" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "12 professionally designed templates — click any to select, hover to preview" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 mb-7", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-shrink-0 w-56", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            "data-ocid": "templates.search_input",
            className: "h-9 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth-fast",
            placeholder: "Search templates…",
            value: search,
            onChange: (e) => setSearch(e.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5 flex-wrap", children: CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          "data-ocid": `templates.filter.${cat.toLowerCase().replace(/[^a-z0-9]/g, "_")}`,
          onClick: () => setActiveCategory(cat),
          className: `px-3.5 py-1.5 text-xs font-display font-medium rounded-md border transition-smooth-fast ${activeCategory === cat ? "bg-primary text-primary-foreground border-primary shadow-sm" : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"}`,
          children: cat
        },
        cat
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:ml-auto flex items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
        filtered.length,
        " template",
        filtered.length !== 1 ? "s" : ""
      ] }) })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5",
        "data-ocid": "templates.loading_state",
        children: Array.from({ length: 12 }, (_, idx) => idx).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-xl border border-border bg-card overflow-hidden animate-pulse",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[3/4] bg-muted" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted rounded w-3/4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 bg-muted rounded w-1/2" })
              ] })
            ]
          },
          i
        ))
      }
    ) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-20 text-muted-foreground flex flex-col items-center gap-3",
        "data-ocid": "templates.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutTemplate, { className: "w-10 h-10 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-medium", children: "No templates match your search." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setSearch("");
                setActiveCategory("All");
              },
              className: "text-sm text-primary hover:underline",
              children: "Clear filters"
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5", children: filtered.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      TemplateCard,
      {
        template: t,
        index: i + 1,
        isSelected: selectedId === t.id,
        onSelect: setSelectedId,
        onUse: handleUse
      },
      t.id
    )) }),
    selectedId && !modalTemplate && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border shadow-elevated rounded-xl px-5 py-3 flex items-center gap-4 pointer-events-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-display font-medium text-foreground", children: [
          ((_a = allTemplates.find((t) => t.id === selectedId)) == null ? void 0 : _a.name) ?? "Template",
          " ",
          "selected"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "data-ocid": "templates.use_button",
          onClick: () => setModalTemplateId(selectedId),
          className: "bg-primary text-primary-foreground text-sm font-display font-semibold px-4 py-2 rounded-lg hover:bg-primary/90 transition-smooth-fast flex items-center gap-1.5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5" }),
            "Use This Template"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setSelectedId(null),
          className: "p-1.5 rounded text-muted-foreground hover:text-foreground transition-smooth-fast",
          "aria-label": "Deselect",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CreateResumeModal,
      {
        template: modalTemplate,
        onClose: () => setModalTemplateId(null)
      }
    )
  ] });
}
export {
  Templates
};
