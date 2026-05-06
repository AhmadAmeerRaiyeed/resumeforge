import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { type CreateResumeArgs, useResumes } from "@/hooks/useResumes";
import { useTemplates } from "@/hooks/useTemplates";
import type { TemplateDef } from "@/types/resume";
import { useNavigate } from "@tanstack/react-router";
import { Check, ChevronRight, FileText, Loader2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const TEMPLATE_COLORS: Record<string, string> = {
  "modern-pro": "bg-primary/20 text-primary border-primary/30",
  "clean-minimal": "bg-muted text-muted-foreground border-border",
  "creative-sidebar": "bg-accent/20 text-accent border-accent/30",
  "ats-optimized": "bg-chart-3/20 text-chart-3 border-chart-3/30",
  "executive-dark": "bg-chart-2/20 text-chart-2 border-chart-2/30",
  "tech-engineer": "bg-chart-1/20 text-chart-1 border-chart-1/30",
  "academic-scholar": "bg-secondary text-secondary-foreground border-border",
  "startup-bold": "bg-destructive/15 text-destructive border-destructive/30",
  "classic-professional": "bg-muted text-muted-foreground border-border",
  "two-column-grid": "bg-primary/15 text-primary border-primary/25",
  "compact-dense": "bg-chart-3/15 text-chart-3 border-chart-3/25",
  "creative-artisan": "bg-chart-4/20 text-chart-4 border-chart-4/30",
};

function TemplatePickerCard({
  template,
  selected,
  onSelect,
}: { template: TemplateDef; selected: boolean; onSelect: () => void }) {
  const colorClass =
    TEMPLATE_COLORS[template.id] ??
    "bg-primary/15 text-primary border-primary/30";
  const [bg, , border] = colorClass.split(" ");
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`relative rounded-lg border-2 overflow-hidden transition-smooth-fast cursor-pointer w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${selected ? `${border} shadow-elevated` : "border-border hover:border-muted-foreground/40"}`}
      data-ocid={`create_modal.template.${template.id}`}
    >
      <div
        className={`${bg} h-20 relative flex items-center justify-center overflow-hidden`}
      >
        <div className="absolute inset-0 flex flex-col gap-1.5 p-3 opacity-20">
          <div className="h-2 bg-current rounded w-2/3" />
          <div className="h-1.5 bg-current rounded w-1/2" />
          <div className="h-px bg-current rounded w-full mt-0.5" />
          <div className="h-1.5 bg-current rounded w-3/4" />
          <div className="h-1.5 bg-current rounded w-2/3" />
          <div className="h-1.5 bg-current rounded w-4/5" />
        </div>
        <FileText className={`w-6 h-6 z-10 ${colorClass.split(" ")[1]}`} />
        {selected && (
          <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-accent flex items-center justify-center z-10">
            <Check className="w-3 h-3 text-accent-foreground" />
          </div>
        )}
      </div>
      <div className="p-2.5">
        <p className="font-display font-semibold text-xs text-foreground leading-tight">
          {template.name}
        </p>
        <p className="text-[10px] text-muted-foreground mt-0.5 leading-snug line-clamp-2">
          {template.description}
        </p>
      </div>
    </button>
  );
}

interface CreateResumeModalProps {
  /** Control visibility via boolean */
  open?: boolean;
  /** Pre-select a template and skip to details step */
  template?: TemplateDef | null;
  onClose: () => void;
}

export function CreateResumeModal({
  open,
  template: initialTemplate,
  onClose,
}: CreateResumeModalProps) {
  const navigate = useNavigate();
  const { data: templates, isLoading: loadingTemplates } = useTemplates();
  const { createResume } = useResumes();

  const isVisible = open === true || initialTemplate != null;

  const [step, setStep] = useState<"template" | "details">("template");
  const [selectedTemplateId, setSelectedTemplateId] = useState("");
  const [title, setTitle] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [errors, setErrors] = useState<{ title?: string; template?: string }>(
    {},
  );
  const titleRef = useRef<HTMLInputElement>(null);

  const selectedTemplate = templates?.find((t) => t.id === selectedTemplateId);

  useEffect(() => {
    if (isVisible) {
      setTitle("");
      setTargetRole("");
      setErrors({});
      if (initialTemplate) {
        setSelectedTemplateId(initialTemplate.id);
        setStep("details");
      } else {
        setSelectedTemplateId("");
        setStep("template");
      }
    }
  }, [isVisible, initialTemplate, initialTemplate?.id]);

  useEffect(() => {
    if (step === "details") setTimeout(() => titleRef.current?.focus(), 50);
  }, [step]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isVisible) onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isVisible, onClose]);

  const handleNext = () => {
    if (!selectedTemplateId) {
      setErrors({ template: "Please select a template to continue" });
      return;
    }
    setErrors({});
    setStep("details");
  };

  const handleCreate = async () => {
    if (!title.trim()) {
      setErrors({ title: "Resume title is required" });
      return;
    }
    if (!selectedTemplateId) {
      setErrors({ template: "Please select a template to continue" });
      return;
    }
    setErrors({});
    const args: CreateResumeArgs = {
      title: title.trim(),
      targetRole: targetRole.trim(),
      templateId: Number(selectedTemplateId),
    };
    try {
      const resume = await createResume.mutateAsync(args);
      toast.success("Resume created!", {
        description: `"${args.title}" is ready to edit.`,
      });
      onClose();
      navigate({ to: "/editor/$resumeId", params: { resumeId: resume.id } });
    } catch {
      toast.error("Failed to create resume", {
        description: "Please try again.",
      });
    }
  };

  if (!isVisible) return null;

  const displayTemplate = selectedTemplate ?? initialTemplate;

  return (
    <dialog
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent border-0 max-w-none max-h-none w-full h-full"
      aria-label="Create new resume"
      data-ocid="create_resume.dialog"
      open
    >
      <div
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        role="presentation"
      />
      <div className="relative bg-card border border-border rounded-xl shadow-elevated w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <div>
            <h2 className="font-display font-bold text-lg text-foreground">
              {step === "template" ? "Choose a Template" : "Resume Details"}
            </h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              {step === "template"
                ? "Pick a design that fits your style"
                : "Give your resume a name and target role"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-md flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth-fast"
            data-ocid="create_resume.close_button"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2 px-6 py-3 bg-muted/30 border-b border-border">
          <button
            type="button"
            onClick={() => !initialTemplate && setStep("template")}
            className={`flex items-center gap-1.5 text-xs font-display font-medium transition-smooth-fast ${step === "template" ? "text-accent" : "text-muted-foreground hover:text-foreground"}`}
          >
            <span
              className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border ${step === "template" ? "bg-accent text-accent-foreground border-accent" : "bg-accent/20 text-accent border-accent/30"}`}
            >
              {step === "details" ? <Check className="w-3 h-3" /> : "1"}
            </span>
            Template
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
          <span
            className={`flex items-center gap-1.5 text-xs font-display font-medium ${step === "details" ? "text-accent" : "text-muted-foreground"}`}
          >
            <span
              className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border ${step === "details" ? "bg-accent text-accent-foreground border-accent" : "bg-muted text-muted-foreground border-border"}`}
            >
              2
            </span>
            Details
          </span>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === "template" ? (
            <div>
              {errors.template && (
                <p className="text-xs text-destructive mb-3">
                  {errors.template}
                </p>
              )}
              {loadingTemplates ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {(templates ?? []).map((t) => (
                    <TemplatePickerCard
                      key={t.id}
                      template={t}
                      selected={selectedTemplateId === t.id}
                      onSelect={() => {
                        setSelectedTemplateId(t.id);
                        setErrors({});
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-5">
              {displayTemplate && (
                <div className="flex items-center gap-3 p-3 bg-accent/8 border border-accent/20 rounded-lg">
                  <FileText className="w-4 h-4 text-accent flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground">
                      Selected template
                    </p>
                    <p className="text-sm font-display font-semibold text-foreground">
                      {displayTemplate.name}
                    </p>
                  </div>
                  <Badge variant="accent">{displayTemplate.category}</Badge>
                  {!initialTemplate && (
                    <button
                      type="button"
                      onClick={() => setStep("template")}
                      className="text-xs text-accent hover:underline font-display"
                    >
                      Change
                    </button>
                  )}
                </div>
              )}
              <div>
                <label
                  htmlFor="resume-title"
                  className="block text-sm font-display font-medium text-foreground mb-1.5"
                >
                  Resume Title <span className="text-destructive">*</span>
                </label>
                <input
                  id="resume-title"
                  ref={titleRef}
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Senior Engineer Resume"
                  className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth-fast"
                  data-ocid="create_resume.title_input"
                />
                {errors.title && (
                  <p
                    className="text-xs text-destructive mt-1"
                    data-ocid="create_resume.title.field_error"
                  >
                    {errors.title}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="resume-role"
                  className="block text-sm font-display font-medium text-foreground mb-1.5"
                >
                  Target Role{" "}
                  <span className="text-muted-foreground font-normal ml-1">
                    (optional)
                  </span>
                </label>
                <input
                  id="resume-role"
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g. Software Engineer, Product Designer…"
                  className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth-fast"
                  data-ocid="create_resume.role_input"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-border bg-muted/20">
          <Button
            variant="ghost"
            size="md"
            onClick={step === "template" ? onClose : () => setStep("template")}
            data-ocid="create_resume.cancel_button"
          >
            {step === "template" ? "Cancel" : "Back"}
          </Button>
          {step === "template" ? (
            <Button
              variant="accent"
              size="md"
              onClick={handleNext}
              data-ocid="create_resume.next_button"
            >
              Continue <ChevronRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              variant="accent"
              size="md"
              onClick={handleCreate}
              loading={createResume.isPending}
              data-ocid="create_resume.submit_button"
            >
              Create Resume
            </Button>
          )}
        </div>
      </div>
    </dialog>
  );
}
