import { CreateResumeModal } from "@/components/CreateResumeModal";
import { ResumeCard } from "@/components/ResumeCard";
import { Button } from "@/components/shared/Button";
import { Card, CardBody } from "@/components/shared/Card";
import { Spinner } from "@/components/shared/Spinner";
import { useResumes } from "@/hooks/useResumes";
import { useTemplates } from "@/hooks/useTemplates";
import type { ResumeData } from "@/types/resume";
import {
  AlertTriangle,
  FileText,
  LayoutGrid,
  List,
  PlusCircle,
  Search,
  SortAsc,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

type SortKey = "updatedAt" | "title" | "templateId";
type ViewMode = "grid" | "list";

function DeleteConfirmDialog({
  title,
  onConfirm,
  onCancel,
  isDeleting,
}: {
  title: string;
  onConfirm: () => void;
  onCancel: () => void;
  isDeleting: boolean;
}) {
  return (
    <dialog
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent border-0 max-w-none max-h-none w-full h-full"
      data-ocid="delete_resume.dialog"
      open
    >
      <div
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
        onClick={onCancel}
        onKeyDown={(e) => e.key === "Escape" && onCancel()}
        role="presentation"
      />
      <div className="relative bg-card border border-border rounded-xl shadow-elevated w-full max-w-sm p-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-9 h-9 rounded-md bg-destructive/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            <AlertTriangle className="w-4 h-4 text-destructive" />
          </div>
          <div>
            <h3 className="font-display font-bold text-foreground">
              Delete resume?
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              <span className="font-medium text-foreground">"{title}"</span>{" "}
              will be permanently deleted. This action cannot be undone.
            </p>
          </div>
        </div>
        <div className="flex gap-2 justify-end">
          <Button
            variant="ghost"
            size="md"
            onClick={onCancel}
            data-ocid="delete_resume.cancel_button"
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            size="md"
            loading={isDeleting}
            onClick={onConfirm}
            data-ocid="delete_resume.confirm_button"
          >
            Delete
          </Button>
        </div>
      </div>
    </dialog>
  );
}

function sortResumes(resumes: ResumeData[], key: SortKey): ResumeData[] {
  return [...resumes].sort((a, b) => {
    if (key === "updatedAt") return Number(b.updatedAt - a.updatedAt);
    if (key === "title") return a.title.localeCompare(b.title);
    if (key === "templateId")
      return String(a.templateId).localeCompare(String(b.templateId));
    return 0;
  });
}

const SORT_OPTIONS: { label: string; value: SortKey }[] = [
  { label: "Last Modified", value: "updatedAt" },
  { label: "Name", value: "title" },
  { label: "Template", value: "templateId" },
];

export function Resumes() {
  const {
    data: resumes,
    isLoading,
    deleteResume,
    duplicateResume,
  } = useResumes();
  const { data: templates } = useTemplates();
  const [createOpen, setCreateOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [sortKey, setSortKey] = useState<SortKey>("updatedAt");
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<{
    id: string;
    title: string;
  } | null>(null);
  const [duplicatingId, setDuplicatingId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const base = sortResumes(resumes ?? [], sortKey);
    if (!search.trim()) return base;
    const q = search.toLowerCase();
    return base.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.targetRole.toLowerCase().includes(q) ||
        r.templateId.toString().toLowerCase().includes(q),
    );
  }, [resumes, sortKey, search]);

  const handleDuplicate = async (id: string) => {
    setDuplicatingId(id);
    try {
      await duplicateResume.mutateAsync(id);
      toast.success("Resume duplicated", {
        description: "A copy has been added to your list.",
      });
    } catch {
      toast.error("Failed to duplicate");
    } finally {
      setDuplicatingId(null);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await deleteResume.mutateAsync(deleteTarget.id);
      toast.success("Resume deleted");
    } catch {
      toast.error("Failed to delete");
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <div className="min-h-full bg-background">
      <div className="bg-card border-b border-border px-8 py-6 shadow-subtle">
        <div className="max-w-5xl mx-auto flex items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              My Resumes
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {resumes
                ? `${resumes.length} resume${resumes.length !== 1 ? "s" : ""} — keep them sharp.`
                : "Manage and edit all your resumes"}
            </p>
          </div>
          <Button
            variant="accent"
            size="md"
            onClick={() => setCreateOpen(true)}
            data-ocid="resumes.create_button"
          >
            <PlusCircle className="w-4 h-4" />
            Create Resume
          </Button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 py-6">
        {(resumes?.length ?? 0) > 0 && (
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className="relative flex-1 min-w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search resumes…"
                className="w-full h-9 rounded-md border border-input bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth-fast"
                data-ocid="resumes.search_input"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <SortAsc className="w-4 h-4 text-muted-foreground" />
              <select
                value={sortKey}
                onChange={(e) => setSortKey(e.target.value as SortKey)}
                className="h-9 rounded-md border border-input bg-background pl-2 pr-6 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth-fast appearance-none cursor-pointer"
                data-ocid="resumes.sort_select"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex rounded-md border border-border overflow-hidden">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`flex items-center justify-center w-9 h-9 transition-smooth-fast ${viewMode === "grid" ? "bg-accent text-accent-foreground" : "bg-card text-muted-foreground hover:bg-muted"}`}
                data-ocid="resumes.grid_toggle"
                aria-label="Grid view"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`flex items-center justify-center w-9 h-9 transition-smooth-fast ${viewMode === "list" ? "bg-accent text-accent-foreground" : "bg-card text-muted-foreground hover:bg-muted"}`}
                data-ocid="resumes.list_toggle"
                aria-label="List view"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {isLoading ? (
          <div
            className="flex justify-center py-20"
            data-ocid="resumes.loading_state"
          >
            <Spinner size="lg" />
          </div>
        ) : !resumes || resumes.length === 0 ? (
          <Card variant="flat" className="border-dashed border-2">
            <CardBody
              className="flex flex-col items-center py-20 text-center"
              data-ocid="resumes.empty_state"
            >
              <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center mb-5">
                <FileText className="w-8 h-8 text-muted-foreground/40" />
              </div>
              <p className="font-display font-bold text-foreground text-lg mb-2">
                No resumes yet
              </p>
              <p className="text-sm text-muted-foreground mb-6 max-w-xs">
                Create your first resume from one of our professionally designed
                templates.
              </p>
              <Button
                variant="accent"
                size="lg"
                onClick={() => setCreateOpen(true)}
                data-ocid="resumes.empty_create_button"
              >
                <PlusCircle className="w-4 h-4" />
                Create Your First Resume
              </Button>
            </CardBody>
          </Card>
        ) : filtered.length === 0 ? (
          <div
            className="flex flex-col items-center py-16 text-center"
            data-ocid="resumes.search_empty_state"
          >
            <Search className="w-8 h-8 text-muted-foreground/40 mb-3" />
            <p className="font-display font-semibold text-foreground">
              No results for "{search}"
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Try a different name or template
            </p>
            <Button
              variant="ghost"
              size="sm"
              className="mt-3"
              onClick={() => setSearch("")}
            >
              Clear search
            </Button>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((resume, i) => (
              <ResumeCard
                key={resume.id}
                resume={resume}
                template={templates?.find(
                  (t) => t.id === String(resume.templateId),
                )}
                index={i + 1}
                onDelete={(id, title) => setDeleteTarget({ id, title })}
                onDuplicate={handleDuplicate}
                isDuplicating={duplicatingId === resume.id}
                viewMode="grid"
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {filtered.map((resume, i) => (
              <ResumeCard
                key={resume.id}
                resume={resume}
                template={templates?.find(
                  (t) => t.id === String(resume.templateId),
                )}
                index={i + 1}
                onDelete={(id, title) => setDeleteTarget({ id, title })}
                onDuplicate={handleDuplicate}
                isDuplicating={duplicatingId === resume.id}
                viewMode="list"
              />
            ))}
          </div>
        )}
      </div>

      {deleteTarget && (
        <DeleteConfirmDialog
          title={deleteTarget.title}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
          isDeleting={deleteResume.isPending}
        />
      )}
      <CreateResumeModal
        open={createOpen}
        template={null}
        onClose={() => setCreateOpen(false)}
      />
    </div>
  );
}
