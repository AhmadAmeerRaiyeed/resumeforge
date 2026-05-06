import { ResumeContent, getTemplate } from "@/components/editor/TemplateStyles";
import type { ResumeData } from "@/types/resume";

interface Props {
  resume: ResumeData;
}

export function ResumePreview({ resume }: Props) {
  const template = getTemplate(String(resume.templateId));
  const contact = resume.sections.contact;

  return (
    <div
      id="resume-preview-print"
      className={`w-full bg-white text-[#1a1a1a] rounded shadow-elevated overflow-hidden flex flex-col ${template.fontStyle}`}
      style={{ aspectRatio: "8.5 / 11", fontSize: "8px" }}
      data-ocid="preview.canvas_target"
    >
      {/* Header */}
      <div
        className={`${template.headerBg} ${template.headerText} px-4 py-3 shrink-0`}
      >
        <h1 className="text-[14px] font-bold leading-tight">
          {contact?.name || "Your Name"}
        </h1>
        {resume.targetRole && (
          <p className="text-[8px] opacity-80 mt-0.5">{resume.targetRole}</p>
        )}
        {contact && (
          <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1">
            {contact.email && (
              <span className="text-[7px] opacity-80">{contact.email}</span>
            )}
            {contact.phone && (
              <span className="text-[7px] opacity-80">{contact.phone}</span>
            )}
            {contact.location && (
              <span className="text-[7px] opacity-80">{contact.location}</span>
            )}
            {contact.linkedin && (
              <span className="text-[7px] opacity-80">{contact.linkedin}</span>
            )}
            {contact.github && (
              <span className="text-[7px] opacity-80">{contact.github}</span>
            )}
          </div>
        )}
      </div>

      {/* Body */}
      <ResumeContent
        sections={resume.sections}
        template={template}
        targetRole={resume.targetRole}
      />
    </div>
  );
}
