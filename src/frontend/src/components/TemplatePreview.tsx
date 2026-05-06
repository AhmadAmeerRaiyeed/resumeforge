import type React from "react";
/**
 * TemplatePreview — renders a miniature resume mockup in the template's unique style.
 * Uses CSS transform scale to fit a full-size resume design into a small card.
 */

interface PreviewProps {
  templateId: string;
  className?: string;
}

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
      bullet: "Redesigned checkout flow, increasing conversion by 34%",
    },
    {
      company: "Nova Labs",
      role: "UX Designer",
      period: "2018 – 2021",
      bullet: "Built design system adopted across 6 product teams",
    },
  ],
  skills: ["Figma", "React", "User Research", "Prototyping", "Agile"],
  education: "B.S. Computer Science — Stanford University, 2017",
};

const sansSerif = "Arial, sans-serif";
const serif = "Georgia, serif";
const mono = "monospace";
const timesSerif = "Times New Roman, Times, serif";
const palatino = "Palatino Linotype, Palatino, serif";

function ModernProPreview() {
  return (
    <div
      style={{
        fontFamily: sansSerif,
        fontSize: 10,
        lineHeight: 1.3,
        color: "#1a1a2e",
      }}
    >
      <div
        style={{
          background: "linear-gradient(135deg,#2d3a8c,#4f5fc0)",
          padding: "14px 16px",
          color: "#fff",
        }}
      >
        <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: "-0.3px" }}>
          {SAMPLE.name}
        </div>
        <div style={{ fontSize: 9, opacity: 0.85, marginTop: 2 }}>
          {SAMPLE.title}
        </div>
        <div
          style={{
            display: "flex",
            gap: 10,
            marginTop: 6,
            fontSize: 7,
            opacity: 0.75,
          }}
        >
          <span>{SAMPLE.email}</span>
          <span>{SAMPLE.phone}</span>
        </div>
      </div>
      <div style={{ padding: "10px 16px" }}>
        <div
          style={{
            fontSize: 8,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: 1,
            color: "#2d3a8c",
            borderBottom: "1.5px solid #2d3a8c",
            paddingBottom: 2,
            marginBottom: 6,
          }}
        >
          Experience
        </div>
        {SAMPLE.experience.map((e) => (
          <div key={e.role} style={{ marginBottom: 6 }}>
            <div style={{ fontWeight: 700, fontSize: 8.5 }}>{e.role}</div>
            <div style={{ fontSize: 7.5, color: "#555" }}>
              {e.company} · {e.period}
            </div>
            <div style={{ fontSize: 7, color: "#333", marginTop: 2 }}>
              • {e.bullet}
            </div>
          </div>
        ))}
        <div
          style={{
            fontSize: 8,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: 1,
            color: "#2d3a8c",
            borderBottom: "1.5px solid #2d3a8c",
            paddingBottom: 2,
            marginBottom: 6,
            marginTop: 8,
          }}
        >
          Skills
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
          {SAMPLE.skills.map((s) => (
            <span
              key={s}
              style={{
                background: "#e8eaf6",
                color: "#2d3a8c",
                borderRadius: 3,
                padding: "1px 5px",
                fontSize: 7,
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function CleanMinimalPreview() {
  return (
    <div
      style={{
        fontFamily: serif,
        fontSize: 10,
        lineHeight: 1.4,
        color: "#222",
        padding: "14px 16px",
      }}
    >
      <div
        style={{
          borderBottom: "2px solid #222",
          paddingBottom: 8,
          marginBottom: 8,
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.5px" }}>
          {SAMPLE.name}
        </div>
        <div style={{ fontSize: 9, color: "#555", marginTop: 2 }}>
          {SAMPLE.title}
        </div>
        <div style={{ fontSize: 7.5, color: "#888", marginTop: 3 }}>
          {SAMPLE.email} · {SAMPLE.phone} · {SAMPLE.location}
        </div>
      </div>
      {SAMPLE.experience.map((e) => (
        <div key={e.role} style={{ marginBottom: 7 }}>
          <div style={{ fontWeight: 700, fontSize: 8.5 }}>
            {e.role}{" "}
            <span style={{ fontWeight: 400, color: "#777" }}>
              — {e.company}
            </span>
          </div>
          <div style={{ fontSize: 7.5, color: "#aaa", fontStyle: "italic" }}>
            {e.period}
          </div>
          <div style={{ fontSize: 7, marginTop: 2, color: "#444" }}>
            • {e.bullet}
          </div>
        </div>
      ))}
      <div
        style={{
          marginTop: 8,
          fontSize: 8.5,
          fontWeight: 700,
          borderTop: "1px solid #ddd",
          paddingTop: 6,
        }}
      >
        Education
      </div>
      <div style={{ fontSize: 7.5, color: "#555", marginTop: 2 }}>
        {SAMPLE.education}
      </div>
    </div>
  );
}

function CreativeSidebarPreview() {
  return (
    <div
      style={{
        fontFamily: sansSerif,
        display: "flex",
        fontSize: 10,
        lineHeight: 1.3,
        color: "#1a1a1a",
        minHeight: 180,
      }}
    >
      <div
        style={{
          width: 70,
          background: "#1a4a3a",
          padding: "14px 8px",
          color: "#fff",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "#2d7d5e",
            margin: "0 auto 8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          JB
        </div>
        <div
          style={{
            fontSize: 7.5,
            fontWeight: 700,
            textAlign: "center",
            marginBottom: 8,
          }}
        >
          {SAMPLE.name}
        </div>
        <div
          style={{
            fontSize: 7,
            borderBottom: "1px solid rgba(255,255,255,0.2)",
            paddingBottom: 5,
            marginBottom: 5,
            opacity: 0.85,
          }}
        >
          CONTACT
        </div>
        {[SAMPLE.email, SAMPLE.phone, SAMPLE.location].map((c) => (
          <div
            key={c}
            style={{
              fontSize: 6.5,
              marginBottom: 2,
              opacity: 0.75,
              wordBreak: "break-all",
            }}
          >
            {c}
          </div>
        ))}
        <div
          style={{
            fontSize: 7,
            borderBottom: "1px solid rgba(255,255,255,0.2)",
            paddingBottom: 5,
            marginBottom: 5,
            marginTop: 8,
            opacity: 0.85,
          }}
        >
          SKILLS
        </div>
        {SAMPLE.skills.slice(0, 4).map((s) => (
          <div
            key={s}
            style={{ fontSize: 6.5, marginBottom: 3, opacity: 0.85 }}
          >
            • {s}
          </div>
        ))}
      </div>
      <div style={{ flex: 1, padding: "14px 12px" }}>
        <div style={{ fontSize: 14, fontWeight: 800 }}>{SAMPLE.name}</div>
        <div
          style={{
            fontSize: 8.5,
            color: "#2d7d5e",
            fontWeight: 600,
            marginBottom: 8,
          }}
        >
          {SAMPLE.title}
        </div>
        <div
          style={{
            fontSize: 7.5,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: 1,
            color: "#1a4a3a",
            marginBottom: 4,
          }}
        >
          Experience
        </div>
        {SAMPLE.experience.map((e) => (
          <div key={e.role} style={{ marginBottom: 6 }}>
            <div style={{ fontWeight: 700, fontSize: 8 }}>{e.role}</div>
            <div style={{ fontSize: 7, color: "#777" }}>
              {e.company} · {e.period}
            </div>
            <div style={{ fontSize: 6.5, marginTop: 1, color: "#444" }}>
              • {e.bullet}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ATSOptimizedPreview() {
  return (
    <div
      style={{
        fontFamily: mono,
        fontSize: 9.5,
        lineHeight: 1.4,
        color: "#000",
        padding: "14px 16px",
      }}
    >
      <div
        style={{
          textAlign: "center",
          borderBottom: "1px solid #000",
          paddingBottom: 8,
          marginBottom: 8,
        }}
      >
        <div style={{ fontSize: 14, fontWeight: 700 }}>{SAMPLE.name}</div>
        <div style={{ fontSize: 8.5, marginTop: 2 }}>{SAMPLE.title}</div>
        <div style={{ fontSize: 7.5, marginTop: 3, color: "#333" }}>
          {SAMPLE.email} | {SAMPLE.phone} | {SAMPLE.location}
        </div>
      </div>
      <div
        style={{
          fontSize: 8,
          fontWeight: 700,
          textTransform: "uppercase",
          marginBottom: 4,
        }}
      >
        Professional Experience
      </div>
      {SAMPLE.experience.map((e) => (
        <div key={e.role} style={{ marginBottom: 7 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontWeight: 700, fontSize: 8.5 }}>{e.role}</span>
            <span style={{ fontSize: 7.5, color: "#555" }}>{e.period}</span>
          </div>
          <div style={{ fontSize: 7.5, fontStyle: "italic" }}>{e.company}</div>
          <div style={{ fontSize: 7, marginTop: 2 }}>• {e.bullet}</div>
        </div>
      ))}
      <div
        style={{
          fontSize: 8,
          fontWeight: 700,
          textTransform: "uppercase",
          marginTop: 6,
          marginBottom: 3,
        }}
      >
        Core Competencies
      </div>
      <div style={{ fontSize: 7.5 }}>{SAMPLE.skills.join(" • ")}</div>
    </div>
  );
}

function ExecutiveDarkPreview() {
  return (
    <div
      style={{
        fontFamily: serif,
        fontSize: 10,
        lineHeight: 1.3,
        color: "#f0ede8",
        background: "#1a1a1a",
        minHeight: 180,
      }}
    >
      <div
        style={{
          background: "#111",
          padding: "14px 16px",
          borderBottom: "2px solid #c9a84c",
        }}
      >
        <div
          style={{
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: 1,
            color: "#c9a84c",
          }}
        >
          {SAMPLE.name}
        </div>
        <div
          style={{
            fontSize: 9,
            color: "#bbb",
            marginTop: 2,
            letterSpacing: 1.5,
            textTransform: "uppercase",
          }}
        >
          {SAMPLE.title}
        </div>
      </div>
      <div style={{ padding: "10px 16px" }}>
        <div style={{ fontSize: 7.5, color: "#888", marginBottom: 8 }}>
          {SAMPLE.email} · {SAMPLE.phone}
        </div>
        <div
          style={{
            fontSize: 8,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: 1.5,
            color: "#c9a84c",
            marginBottom: 5,
          }}
        >
          Career Highlights
        </div>
        {SAMPLE.experience.map((e) => (
          <div
            key={e.role}
            style={{
              marginBottom: 7,
              paddingLeft: 8,
              borderLeft: "1.5px solid #c9a84c",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: 8.5, color: "#e8e0d5" }}>
              {e.role}
            </div>
            <div style={{ fontSize: 7.5, color: "#aaa" }}>
              {e.company} · {e.period}
            </div>
            <div style={{ fontSize: 7, marginTop: 2, color: "#bbb" }}>
              • {e.bullet}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TechEngineerPreview() {
  return (
    <div
      style={{
        fontFamily: mono,
        fontSize: 9,
        lineHeight: 1.4,
        color: "#e2e8f0",
        background: "#0f172a",
        minHeight: 180,
      }}
    >
      <div style={{ padding: "12px 14px", borderBottom: "1px solid #1e40af" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#7dd3fc" }}>
          {SAMPLE.name}
        </div>
        <div style={{ fontSize: 8, color: "#64748b", marginTop: 2 }}>
          {"// "}
          {SAMPLE.title}
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 5 }}>
          <span
            style={{
              background: "#1e3a5f",
              color: "#7dd3fc",
              borderRadius: 3,
              padding: "1px 5px",
              fontSize: 6.5,
            }}
          >
            TypeScript
          </span>
          <span
            style={{
              background: "#1e3a5f",
              color: "#7dd3fc",
              borderRadius: 3,
              padding: "1px 5px",
              fontSize: 6.5,
            }}
          >
            React
          </span>
          <span
            style={{
              background: "#1e3a5f",
              color: "#7dd3fc",
              borderRadius: 3,
              padding: "1px 5px",
              fontSize: 6.5,
            }}
          >
            Node.js
          </span>
        </div>
      </div>
      <div style={{ padding: "8px 14px" }}>
        <div style={{ fontSize: 7.5, color: "#38bdf8", marginBottom: 5 }}>
          const experience = [
        </div>
        {SAMPLE.experience.map((e) => (
          <div key={e.role} style={{ marginBottom: 5, paddingLeft: 8 }}>
            <div style={{ fontSize: 7.5, color: "#a78bfa" }}> {"{"}</div>
            <div style={{ fontSize: 7, paddingLeft: 8, color: "#e2e8f0" }}>
              role: <span style={{ color: "#86efac" }}>'{e.role}'</span>,
            </div>
            <div style={{ fontSize: 7, paddingLeft: 8, color: "#e2e8f0" }}>
              company: <span style={{ color: "#86efac" }}>'{e.company}'</span>
            </div>
            <div style={{ fontSize: 7.5, color: "#a78bfa" }}> {"}"}</div>
          </div>
        ))}
        <div style={{ fontSize: 7.5, color: "#38bdf8" }}>];</div>
      </div>
    </div>
  );
}

function AcademicScholarPreview() {
  return (
    <div
      style={{
        fontFamily: timesSerif,
        fontSize: 10,
        lineHeight: 1.5,
        color: "#1a1a1a",
        padding: "14px 16px",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: 10 }}>
        <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: 0.5 }}>
          {SAMPLE.name}
        </div>
        <div style={{ fontSize: 9, color: "#555", marginTop: 2 }}>
          {SAMPLE.title}
        </div>
        <div style={{ height: 1, background: "#333", margin: "6px 0" }} />
        <div style={{ fontSize: 7.5, color: "#444" }}>
          {SAMPLE.email} · {SAMPLE.phone} · {SAMPLE.location}
        </div>
        <div style={{ height: 1, background: "#333", margin: "6px 0" }} />
      </div>
      <div style={{ marginBottom: 6 }}>
        <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 1 }}>
          Education
        </div>
        <div style={{ fontSize: 7.5, marginTop: 2, paddingLeft: 8 }}>
          {SAMPLE.education}
        </div>
      </div>
      <div>
        <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 1 }}>
          Selected Experience
        </div>
        {SAMPLE.experience.map((e) => (
          <div key={e.role} style={{ marginTop: 5, paddingLeft: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <em style={{ fontSize: 8.5 }}>{e.role}</em>
              <span style={{ fontSize: 7.5, color: "#777" }}>{e.period}</span>
            </div>
            <div style={{ fontSize: 7.5, color: "#444" }}>{e.company}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StartupBoldPreview() {
  return (
    <div
      style={{
        fontFamily: sansSerif,
        fontSize: 10,
        lineHeight: 1.3,
        color: "#fff",
        background: "#ff4757",
        minHeight: 180,
      }}
    >
      <div style={{ padding: "14px 16px" }}>
        <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: "-0.5px" }}>
          {SAMPLE.name}
        </div>
        <div
          style={{
            fontSize: 9,
            opacity: 0.85,
            marginTop: 1,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: 1.5,
          }}
        >
          {SAMPLE.title}
        </div>
      </div>
      <div
        style={{
          background: "#fff",
          color: "#1a1a1a",
          borderRadius: "8px 8px 0 0",
          padding: "12px 16px",
          flex: 1,
        }}
      >
        <div
          style={{ display: "flex", gap: 8, marginBottom: 8, flexWrap: "wrap" }}
        >
          {SAMPLE.skills.map((s) => (
            <span
              key={s}
              style={{
                background: "#ff4757",
                color: "#fff",
                borderRadius: 12,
                padding: "2px 7px",
                fontSize: 7,
                fontWeight: 700,
              }}
            >
              {s}
            </span>
          ))}
        </div>
        {SAMPLE.experience.map((e) => (
          <div key={e.role} style={{ marginBottom: 6 }}>
            <div style={{ fontWeight: 800, fontSize: 8.5 }}>
              {e.role}{" "}
              <span style={{ fontSize: 7, color: "#ff4757", fontWeight: 700 }}>
                @ {e.company}
              </span>
            </div>
            <div style={{ fontSize: 6.5, color: "#888" }}>{e.period}</div>
            <div style={{ fontSize: 7, marginTop: 2, color: "#333" }}>
              • {e.bullet}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ClassicProfessionalPreview() {
  return (
    <div
      style={{
        fontFamily: palatino,
        fontSize: 10,
        lineHeight: 1.4,
        color: "#2c2c2c",
        padding: "14px 16px",
      }}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: 10,
          borderBottom: "2px solid #2c2c2c",
          paddingBottom: 8,
        }}
      >
        <div
          style={{
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          {SAMPLE.name}
        </div>
        <div
          style={{
            fontSize: 8.5,
            color: "#666",
            marginTop: 2,
            letterSpacing: 1,
          }}
        >
          {SAMPLE.title}
        </div>
        <div style={{ fontSize: 7.5, color: "#888", marginTop: 4 }}>
          {SAMPLE.email} · {SAMPLE.phone} · {SAMPLE.location}
        </div>
      </div>
      <div
        style={{
          fontSize: 8.5,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: 1.5,
          marginBottom: 5,
        }}
      >
        Professional Experience
      </div>
      {SAMPLE.experience.map((e) => (
        <div key={e.role} style={{ marginBottom: 8 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
            }}
          >
            <span style={{ fontWeight: 700, fontSize: 8.5 }}>{e.role}</span>
            <span style={{ fontSize: 7.5, color: "#888", fontStyle: "italic" }}>
              {e.period}
            </span>
          </div>
          <div
            style={{
              fontSize: 7.5,
              fontStyle: "italic",
              color: "#555",
              marginBottom: 2,
            }}
          >
            {e.company}
          </div>
          <div style={{ fontSize: 7, color: "#333" }}>• {e.bullet}</div>
        </div>
      ))}
    </div>
  );
}

function TwoColumnGridPreview() {
  const widths = [75, 90, 65, 80, 70];
  return (
    <div
      style={{
        fontFamily: sansSerif,
        fontSize: 9.5,
        lineHeight: 1.4,
        color: "#1a1a1a",
        minHeight: 180,
      }}
    >
      <div
        style={{
          background: "#f0f4ff",
          padding: "12px 16px",
          borderBottom: "3px solid #4361ee",
        }}
      >
        <div style={{ fontSize: 15, fontWeight: 800, color: "#4361ee" }}>
          {SAMPLE.name}
        </div>
        <div style={{ fontSize: 8.5, color: "#666", marginTop: 1 }}>
          {SAMPLE.title}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", flex: 1 }}>
        <div style={{ padding: "10px 12px", borderRight: "1px solid #e5e7eb" }}>
          <div
            style={{
              fontSize: 7.5,
              fontWeight: 700,
              textTransform: "uppercase",
              color: "#4361ee",
              marginBottom: 5,
            }}
          >
            Experience
          </div>
          {SAMPLE.experience.map((e) => (
            <div key={e.role} style={{ marginBottom: 6 }}>
              <div style={{ fontWeight: 700, fontSize: 8 }}>{e.role}</div>
              <div style={{ fontSize: 7, color: "#777" }}>{e.company}</div>
              <div style={{ fontSize: 6.5, color: "#999" }}>{e.period}</div>
            </div>
          ))}
        </div>
        <div style={{ padding: "10px 12px" }}>
          <div
            style={{
              fontSize: 7.5,
              fontWeight: 700,
              textTransform: "uppercase",
              color: "#4361ee",
              marginBottom: 5,
            }}
          >
            Skills
          </div>
          {SAMPLE.skills.map((s, i) => (
            <div key={s} style={{ marginBottom: 3 }}>
              <div style={{ fontSize: 7 }}>{s}</div>
              <div
                style={{
                  height: 3,
                  background: "#e5e7eb",
                  borderRadius: 2,
                  marginTop: 1,
                }}
              >
                <div
                  style={{
                    height: 3,
                    background: "#4361ee",
                    borderRadius: 2,
                    width: `${widths[i % widths.length]}%`,
                  }}
                />
              </div>
            </div>
          ))}
          <div
            style={{
              fontSize: 7.5,
              fontWeight: 700,
              textTransform: "uppercase",
              color: "#4361ee",
              marginBottom: 4,
              marginTop: 8,
            }}
          >
            Education
          </div>
          <div style={{ fontSize: 7, color: "#444" }}>{SAMPLE.education}</div>
        </div>
      </div>
    </div>
  );
}

function CompactDensePreview() {
  return (
    <div
      style={{
        fontFamily: sansSerif,
        fontSize: 8.5,
        lineHeight: 1.25,
        color: "#1a1a1a",
        padding: "10px 14px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          borderBottom: "1px solid #333",
          paddingBottom: 5,
          marginBottom: 5,
        }}
      >
        <div>
          <div style={{ fontSize: 14, fontWeight: 800 }}>{SAMPLE.name}</div>
          <div style={{ fontSize: 8, color: "#555" }}>{SAMPLE.title}</div>
        </div>
        <div style={{ textAlign: "right", fontSize: 7, color: "#888" }}>
          <div>{SAMPLE.email}</div>
          <div>{SAMPLE.phone}</div>
        </div>
      </div>
      <div
        style={{
          fontSize: 7.5,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: 0.8,
          color: "#333",
          marginBottom: 3,
        }}
      >
        EXPERIENCE
      </div>
      {SAMPLE.experience.map((e) => (
        <div
          key={e.role}
          style={{ display: "flex", gap: 6, marginBottom: 4, fontSize: 7.5 }}
        >
          <span style={{ color: "#888", flexShrink: 0, width: 55 }}>
            {e.period}
          </span>
          <div>
            <span style={{ fontWeight: 700 }}>{e.role}</span>
            <span style={{ color: "#555" }}>, {e.company}</span>
            <div style={{ fontSize: 7, color: "#444", marginTop: 1 }}>
              • {e.bullet}
            </div>
          </div>
        </div>
      ))}
      <div
        style={{
          fontSize: 7.5,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: 0.8,
          color: "#333",
          marginBottom: 3,
          marginTop: 6,
        }}
      >
        SKILLS
      </div>
      <div style={{ fontSize: 7.5, color: "#444" }}>
        {SAMPLE.skills.join(" · ")}
      </div>
    </div>
  );
}

function CreativeArtisanPreview() {
  return (
    <div
      style={{
        fontFamily: serif,
        fontSize: 10,
        lineHeight: 1.4,
        color: "#2c1810",
        minHeight: 180,
      }}
    >
      <div
        style={{
          background: "linear-gradient(135deg,#d4633a,#e8952e,#f5c842)",
          padding: "14px 16px",
        }}
      >
        <div
          style={{
            fontSize: 17,
            fontWeight: 700,
            color: "#fff",
            letterSpacing: "-0.3px",
          }}
        >
          {SAMPLE.name}
        </div>
        <div
          style={{
            fontSize: 9,
            color: "rgba(255,255,255,0.85)",
            marginTop: 2,
            fontStyle: "italic",
          }}
        >
          {SAMPLE.title}
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
          {SAMPLE.skills.slice(0, 3).map((s) => (
            <span
              key={s}
              style={{
                background: "rgba(255,255,255,0.25)",
                color: "#fff",
                borderRadius: 10,
                padding: "1px 7px",
                fontSize: 6.5,
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
      <div style={{ padding: "10px 16px", background: "#fdf8f2" }}>
        <div
          style={{
            fontSize: 8,
            fontWeight: 700,
            color: "#d4633a",
            textTransform: "uppercase",
            letterSpacing: 1.5,
            marginBottom: 6,
          }}
        >
          Portfolio of Work
        </div>
        {SAMPLE.experience.map((e) => (
          <div
            key={e.role}
            style={{
              marginBottom: 7,
              paddingLeft: 8,
              borderLeft: "2px solid #e8952e",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: 8.5, color: "#2c1810" }}>
              {e.role}
            </div>
            <div
              style={{ fontSize: 7.5, color: "#d4633a", fontStyle: "italic" }}
            >
              {e.company} · {e.period}
            </div>
            <div style={{ fontSize: 7, marginTop: 1, color: "#555" }}>
              {e.bullet}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const PREVIEW_MAP: Record<string, () => React.JSX.Element> = {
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
  "creative-artisan": CreativeArtisanPreview,
};

export function TemplatePreview({ templateId, className }: PreviewProps) {
  const PreviewComponent = PREVIEW_MAP[templateId];
  if (!PreviewComponent) return null;

  return (
    <div
      className={className}
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        position: "relative",
        background: "#fff",
      }}
    >
      {/* Render at 200% width then scale down 50% so text stays crisp */}
      <div
        style={{
          width: 200,
          height: 260,
          position: "absolute",
          top: 0,
          left: 0,
          transformOrigin: "top left",
          transform: "scale(0.5)",
          pointerEvents: "none",
        }}
      >
        <PreviewComponent />
      </div>
    </div>
  );
}
