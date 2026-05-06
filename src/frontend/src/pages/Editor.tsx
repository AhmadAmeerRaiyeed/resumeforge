import { ResumePreview } from "@/components/editor/ResumePreview";
import { SectionEditor } from "@/components/editor/SectionEditor";
import { TEMPLATES } from "@/components/editor/TemplateStyles";
import { Button } from "@/components/shared/Button";
import { Spinner } from "@/components/shared/Spinner";
import { useResume } from "@/hooks/useResumes";
import type { ResumeData, ResumeSections } from "@/types/resume";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  Bot,
  Check,
  ChevronDown,
  Download,
  Loader2,
  Pencil,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

// ---- Autosave status indicator
type SaveStatus = "idle" | "saving" | "saved";

export function Editor() {
  const { resumeId } = useParams({ from: "/app/editor/$resumeId" });
  const navigate = useNavigate();
  const { data: resume, isLoading, updateResume } = useResume(resumeId);

  // Local draft
  const [draft, setDraft] = useState<ResumeData | null>(null);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleInput, setTitleInput] = useState("");
  const [showTemplates, setShowTemplates] = useState(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync server → draft on first load
  useEffect(() => {
    if (resume && !draft) {
      setDraft(resume);
      setTitleInput(resume.title);
    }
  }, [resume, draft]);

  // Autosave: debounced 30s after last change
  const scheduleSave = useCallback(
    (data: ResumeData) => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      setSaveStatus("saving");
      saveTimerRef.current = setTimeout(async () => {
        try {
          await updateResume.mutateAsync(data);
          setSaveStatus("saved");
          setTimeout(() => setSaveStatus("idle"), 3000);
        } catch {
          setSaveStatus("idle");
        }
      }, 30_000);
    },
    [updateResume],
  );

  // Manual save
  const handleSave = useCallback(async () => {
    if (!draft) return;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    setSaveStatus("saving");
    try {
      await updateResume.mutateAsync(draft);
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus("idle"), 3000);
    } catch {
      setSaveStatus("idle");
    }
  }, [draft, updateResume]);

  const updateDraft = (patch: Partial<ResumeData>) => {
    setDraft((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...patch };
      scheduleSave(next);
      return next;
    });
  };

  const updateSections = (sections: ResumeSections) =>
    updateDraft({ sections });

  const handleTemplateSelect = (id: string) => {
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
    return (
      <div
        className="flex items-center justify-center h-full"
        data-ocid="editor.loading_state"
      >
        <Spinner size="lg" />
      </div>
    );

  const currentTemplate =
    TEMPLATES.find((t) => t.id === String(draft.templateId)) ?? TEMPLATES[0];

  return (
    <div className="flex h-full overflow-hidden" data-ocid="editor.page">
      {/* ====== LEFT: Editor Form ====== */}
      <div className="flex flex-col w-[50%] min-w-0 border-r border-border bg-background">
        {/* Editor header */}
        <div className="sticky top-0 z-20 bg-card border-b border-border px-4 py-3 flex items-center gap-3 shadow-subtle">
          {/* Editable title */}
          <div className="flex-1 min-w-0">
            {editingTitle ? (
              <div className="flex items-center gap-1">
                <input
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleTitleSave();
                    if (e.key === "Escape") setEditingTitle(false);
                  }}
                  className="flex-1 text-sm font-display font-semibold bg-background border border-ring rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-ring"
                  data-ocid="editor.title_input"
                />
                <button
                  type="button"
                  onClick={handleTitleSave}
                  className="p-1 text-accent"
                  aria-label="Save title"
                  data-ocid="editor.title_save_button"
                >
                  <Check className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setEditingTitle(false)}
                  className="p-1 text-muted-foreground"
                  aria-label="Cancel title edit"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setEditingTitle(true)}
                className="flex items-center gap-1.5 text-sm font-display font-semibold text-foreground hover:text-accent transition-colors truncate max-w-full"
                data-ocid="editor.title_edit_button"
              >
                <span className="truncate">
                  {draft.title || "Untitled Resume"}
                </span>
                <Pencil className="w-3 h-3 shrink-0 opacity-50" />
              </button>
            )}
          </div>

          {/* Save status */}
          <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
            {saveStatus === "saving" && (
              <>
                <Loader2 className="w-3 h-3 animate-spin" />
                <span data-ocid="editor.saving_state">Saving...</span>
              </>
            )}
            {saveStatus === "saved" && (
              <>
                <Check className="w-3 h-3 text-accent" />
                <span className="text-accent" data-ocid="editor.success_state">
                  Saved
                </span>
              </>
            )}
          </div>

          <Button
            variant="accent"
            size="sm"
            onClick={handleSave}
            loading={updateResume.isPending}
            data-ocid="editor.save_button"
          >
            Save
          </Button>
        </div>

        {/* Section editor body */}
        <div className="flex-1 overflow-y-auto px-4 py-5">
          <SectionEditor sections={draft.sections} onChange={updateSections} />
        </div>
      </div>

      {/* ====== RIGHT: Live Preview ====== */}
      <div
        className="flex flex-col w-[50%] min-w-0 bg-muted/30"
        data-ocid="preview.panel"
      >
        {/* Preview header */}
        <div className="sticky top-0 z-20 bg-card border-b border-border px-4 py-3 flex items-center gap-2 shadow-subtle">
          <span className="text-sm font-display font-semibold text-foreground flex-1">
            Live Preview
          </span>

          {/* Template selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowTemplates((p) => !p)}
              className="flex items-center gap-1.5 h-8 px-3 rounded-md border border-border bg-card text-xs font-display text-foreground hover:bg-muted transition-smooth-fast"
              data-ocid="editor.template_select"
            >
              <span
                className={`w-2.5 h-2.5 rounded-sm ${currentTemplate.headerBg}`}
              />
              {currentTemplate.name}
              <ChevronDown className="w-3 h-3 text-muted-foreground" />
            </button>

            {showTemplates && (
              <div
                className="absolute right-0 top-full mt-1 z-50 bg-card border border-border rounded-lg shadow-elevated p-2 w-[320px] grid grid-cols-4 gap-1.5"
                data-ocid="editor.template_dropdown"
              >
                {TEMPLATES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleTemplateSelect(t.id)}
                    className={`flex flex-col items-center gap-1 p-1.5 rounded-md border transition-smooth-fast hover:bg-muted/50 ${
                      draft.templateId === Number(t.id)
                        ? "border-accent ring-1 ring-accent"
                        : "border-border"
                    }`}
                    data-ocid={`editor.template.${t.id}`}
                  >
                    <div className={`w-full h-6 rounded ${t.headerBg}`} />
                    <span className="text-[9px] font-display text-center leading-tight text-foreground">
                      {t.name}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleDownloadPDF}
            data-ocid="editor.download_button"
          >
            <Download className="w-3.5 h-3.5" />
            PDF
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() =>
              navigate({ to: "/tailor/$resumeId", params: { resumeId } })
            }
            data-ocid="editor.tailor_button"
          >
            <Bot className="w-3.5 h-3.5" />
            Tailor with AI
          </Button>
        </div>

        {/* Scrollable preview */}
        <div
          className="flex-1 overflow-y-auto p-5 flex flex-col items-center"
          id="print-area"
        >
          <ResumePreview resume={draft} />
        </div>
      </div>

      {/* Print styles */}
      <style>{`
        @media print {
          body > * { display: none !important; }
          #print-area { display: block !important; position: fixed; inset: 0; }
          #resume-preview-print { box-shadow: none !important; border-radius: 0 !important; width: 100%; height: 100%; aspect-ratio: auto !important; }
        }
      `}</style>
    </div>
  );
}
