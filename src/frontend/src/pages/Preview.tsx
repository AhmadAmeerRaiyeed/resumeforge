import { ResumeContent, getTemplate } from "@/components/editor/TemplateStyles";
import { Spinner } from "@/components/shared/Spinner";
import { useBackend } from "@/hooks/useBackend";
import type { ResumeData } from "@/types/resume";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "@tanstack/react-router";

export function Preview() {
  const { shareToken } = useParams({ from: "/preview/$shareToken" });
  const { actor, isLoading: actorLoading } = useBackend();

  const { data: resume, isLoading } = useQuery<ResumeData | null>({
    queryKey: ["public-resume", shareToken],
    queryFn: async () => {
      if (!actor) return null;
      return (
        actor as unknown as {
          getPublicResume: (token: string) => Promise<ResumeData | null>;
        }
      ).getPublicResume(shareToken);
    },
    enabled: !!actor && !actorLoading && !!shareToken,
  });

  const template = resume ? getTemplate(String(resume.templateId)) : null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
            <span className="text-primary-foreground text-xs font-bold">
              RF
            </span>
          </div>
          <span className="font-display font-bold text-sm text-foreground">
            ResumeForge
          </span>
        </div>
        <p className="text-xs text-muted-foreground font-mono">{shareToken}</p>
      </div>
      <div className="flex-1 flex items-center justify-center p-8">
        {(isLoading || actorLoading) && (
          <div
            className="flex items-center justify-center py-20"
            data-ocid="preview.loading_state"
          >
            <Spinner size="lg" />
          </div>
        )}
        {!isLoading && !actorLoading && !resume && (
          <div
            className="max-w-md w-full bg-card border border-border shadow-elevated rounded-lg p-10 text-center"
            data-ocid="preview.error_state"
          >
            <p className="font-display font-bold text-foreground text-lg mb-1">
              Resume not found
            </p>
            <p className="text-sm text-muted-foreground">
              This resume may no longer be public or the link is invalid.
            </p>
          </div>
        )}
        {resume && template && (
          <div className="max-w-2xl w-full" data-ocid="preview.resume_card">
            <div className="mb-4">
              <h1 className="font-display text-xl font-bold text-foreground">
                {resume.title}
              </h1>
              {resume.targetRole && (
                <p className="text-sm text-muted-foreground mt-0.5">
                  {resume.targetRole}
                </p>
              )}
            </div>
            <div
              className="bg-card border border-border rounded-lg shadow-elevated overflow-hidden"
              style={{ minHeight: 480 }}
            >
              <div
                className={`${template.headerBg} ${template.headerText} px-6 py-5`}
              >
                <div className="text-base font-bold leading-tight">
                  {resume.sections.contact?.name ?? resume.title}
                </div>
                {resume.sections.contact && (
                  <div className="text-xs mt-1 opacity-80 flex flex-wrap gap-x-3 gap-y-0.5">
                    {resume.sections.contact.email && (
                      <span>{resume.sections.contact.email}</span>
                    )}
                    {resume.sections.contact.phone && (
                      <span>{resume.sections.contact.phone}</span>
                    )}
                    {resume.sections.contact.location && (
                      <span>{resume.sections.contact.location}</span>
                    )}
                  </div>
                )}
              </div>
              <div className="flex-1" style={{ minHeight: 360 }}>
                <ResumeContent sections={resume.sections} template={template} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
