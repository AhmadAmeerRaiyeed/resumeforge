import { CreateResumeModal } from "@/components/CreateResumeModal";
import { ResumeCard } from "@/components/ResumeCard";
import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { Card, CardBody } from "@/components/shared/Card";
import { Spinner } from "@/components/shared/Spinner";
import { useResumes } from "@/hooks/useResumes";
import { useTemplates } from "@/hooks/useTemplates";
import { Link } from "@tanstack/react-router";
import {
  BarChart3,
  Clock,
  FileText,
  LayoutTemplate,
  PlusCircle,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function formatDate(ts: bigint): string {
  const ms = Number(ts) / 1_000_000;
  if (ms === 0) return "—";
  const diff = Date.now() - ms;
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function Dashboard() {
  const {
    data: resumes,
    isLoading,
    duplicateResume,
    deleteResume,
  } = useResumes();
  const { data: templates } = useTemplates();
  const [createOpen, setCreateOpen] = useState(false);
  const [duplicatingId, setDuplicatingId] = useState<string | null>(null);

  const recent = (resumes ?? []).slice(0, 4);
  const totalResumes = resumes?.length ?? 0;
  const templatesUsed = new Set((resumes ?? []).map((r) => r.templateId)).size;
  const lastUpdated =
    resumes && resumes.length > 0
      ? formatDate(
          resumes.reduce((a, b) => (a.updatedAt > b.updatedAt ? a : b))
            .updatedAt,
        )
      : "—";
  const totalTemplates = templates?.length ?? 0;

  const stats = [
    {
      label: "Total Resumes",
      value: isLoading ? "…" : String(totalResumes),
      icon: FileText,
      color: "bg-primary/10 text-primary",
    },
    {
      label: "Templates Used",
      value: isLoading ? "…" : String(templatesUsed),
      icon: LayoutTemplate,
      color: "bg-accent/10 text-accent",
    },
    {
      label: "AI Sessions",
      value: "—",
      icon: Sparkles,
      color: "bg-chart-4/15 text-chart-4",
    },
    {
      label: "Last Edited",
      value: isLoading ? "…" : lastUpdated,
      icon: Clock,
      color: "bg-chart-2/15 text-chart-2",
    },
  ];

  const handleDuplicate = async (id: string) => {
    setDuplicatingId(id);
    try {
      await duplicateResume.mutateAsync(id);
      toast.success("Resume duplicated", {
        description: "A copy has been added to your list.",
      });
    } catch {
      toast.error("Failed to duplicate resume");
    } finally {
      setDuplicatingId(null);
    }
  };

  const handleDelete = (id: string, title: string) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    deleteResume.mutate(id, {
      onSuccess: () => toast.success("Resume deleted"),
      onError: () => toast.error("Failed to delete resume"),
    });
  };

  return (
    <div className="min-h-full bg-background">
      <div className="bg-card border-b border-border px-8 py-6 shadow-subtle">
        <div className="max-w-5xl mx-auto flex items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Dashboard
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Your resume workspace — build, tailor, and impress.
            </p>
          </div>
          <Button
            variant="accent"
            size="md"
            onClick={() => setCreateOpen(true)}
            data-ocid="dashboard.create_button"
          >
            <PlusCircle className="w-4 h-4" />
            New Resume
          </Button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 py-8 space-y-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(({ label, value, icon: Icon, color }) => (
            <Card
              key={label}
              variant="default"
              className="hover:shadow-elevated transition-smooth"
            >
              <CardBody className="py-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground font-display mb-1">
                      {label}
                    </p>
                    <p className="text-2xl font-bold font-display text-foreground">
                      {value}
                    </p>
                  </div>
                  <div
                    className={`w-9 h-9 rounded-md flex items-center justify-center ${color}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>

        {!isLoading && totalResumes === 0 && (
          <div className="rounded-xl overflow-hidden bg-gradient-to-br from-accent/10 via-primary/5 to-background border border-accent/20 p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 rounded-xl bg-accent/15 flex items-center justify-center flex-shrink-0">
                <BarChart3 className="w-8 h-8 text-accent" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="font-display text-xl font-bold text-foreground">
                  Build your first resume in minutes
                </h2>
                <p className="text-sm text-muted-foreground mt-1 max-w-md">
                  Choose from {totalTemplates} professional templates, then let
                  our AI tailor it to any job description.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
                <Button
                  variant="accent"
                  size="md"
                  onClick={() => setCreateOpen(true)}
                  data-ocid="dashboard.hero_create_button"
                >
                  <PlusCircle className="w-4 h-4" />
                  Create Resume
                </Button>
                <Link to="/templates">
                  <Button
                    variant="outline"
                    size="md"
                    data-ocid="dashboard.hero_templates_button"
                  >
                    Browse Templates
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}

        <section>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-display font-bold text-lg text-foreground">
                Recent Resumes
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                {totalResumes > 0 ? `${totalResumes} total` : "Nothing yet"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {totalResumes > 4 && (
                <Link to="/resumes">
                  <Button
                    variant="ghost"
                    size="sm"
                    data-ocid="dashboard.view_all_link"
                  >
                    View all
                  </Button>
                </Link>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCreateOpen(true)}
                data-ocid="dashboard.create_secondary_button"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                New
              </Button>
            </div>
          </div>

          {isLoading ? (
            <div
              className="flex justify-center py-16"
              data-ocid="dashboard.loading_state"
            >
              <Spinner size="lg" />
            </div>
          ) : !resumes || resumes.length === 0 ? (
            <Card variant="flat" className="border-dashed border-2">
              <CardBody
                className="flex flex-col items-center py-14 text-center"
                data-ocid="dashboard.empty_state"
              >
                <div className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center mb-4">
                  <FileText className="w-7 h-7 text-muted-foreground/50" />
                </div>
                <p className="font-display font-bold text-foreground text-base mb-1">
                  No resumes yet
                </p>
                <p className="text-sm text-muted-foreground mb-5 max-w-xs">
                  Create your first resume to get started. Pick a template and
                  go!
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="accent"
                    size="md"
                    onClick={() => setCreateOpen(true)}
                    data-ocid="dashboard.empty_create_button"
                  >
                    <PlusCircle className="w-4 h-4" />
                    Create Resume
                  </Button>
                  <Link to="/templates">
                    <Button variant="outline" size="md">
                      Browse Templates
                    </Button>
                  </Link>
                </div>
              </CardBody>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {recent.map((resume, i) => (
                <ResumeCard
                  key={resume.id}
                  resume={resume}
                  template={templates?.find(
                    (t) => t.id === String(resume.templateId),
                  )}
                  index={i + 1}
                  onDelete={handleDelete}
                  onDuplicate={handleDuplicate}
                  isDuplicating={duplicatingId === resume.id}
                  viewMode="grid"
                />
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="font-display font-bold text-lg text-foreground mb-5">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card
              className="hover:shadow-elevated transition-smooth cursor-pointer group"
              onClick={() => setCreateOpen(true)}
              data-ocid="dashboard.quick_create_card"
            >
              <CardBody className="flex items-center gap-4 py-5">
                <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/25 transition-smooth-fast">
                  <PlusCircle className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-display font-semibold text-foreground text-sm">
                    New Resume
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Start from a template
                  </p>
                </div>
              </CardBody>
            </Card>
            <Link to="/templates" className="block">
              <Card
                className="hover:shadow-elevated transition-smooth cursor-pointer group h-full"
                data-ocid="dashboard.quick_templates_card"
              >
                <CardBody className="flex items-center gap-4 py-5">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-smooth-fast">
                    <LayoutTemplate className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground text-sm">
                      Templates
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {totalTemplates
                        ? `${totalTemplates} designs`
                        : "Browse designs"}
                    </p>
                  </div>
                </CardBody>
              </Card>
            </Link>
            {resumes && resumes.length > 0 ? (
              <Link
                to="/tailor/$resumeId"
                params={{ resumeId: resumes[0].id }}
                className="block"
              >
                <Card
                  className="hover:shadow-elevated transition-smooth cursor-pointer group h-full"
                  data-ocid="dashboard.quick_tailor_card"
                >
                  <CardBody className="flex items-center gap-4 py-5">
                    <div className="w-10 h-10 rounded-lg bg-chart-4/15 flex items-center justify-center flex-shrink-0 group-hover:bg-chart-4/25 transition-smooth-fast">
                      <Sparkles className="w-5 h-5 text-chart-4" />
                    </div>
                    <div>
                      <p className="font-display font-semibold text-foreground text-sm">
                        AI Tailor
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Match a job posting
                      </p>
                    </div>
                  </CardBody>
                </Card>
              </Link>
            ) : (
              <Card
                className="opacity-50"
                data-ocid="dashboard.quick_tailor_disabled_card"
              >
                <CardBody className="flex items-center gap-4 py-5">
                  <div className="w-10 h-10 rounded-lg bg-chart-4/15 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-chart-4" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground text-sm">
                      AI Tailor
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Create a resume first
                    </p>
                  </div>
                </CardBody>
              </Card>
            )}
          </div>
        </section>

        <section>
          <Card
            variant="flat"
            className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/15"
          >
            <CardBody className="flex flex-col sm:flex-row items-center gap-4 py-5">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <p className="font-display font-semibold text-foreground text-sm">
                  Stand out with creative sections
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Add Open Source Contributions, Tech Skills Proficiency,
                  Publications, and more — sections most resumes don't have.
                </p>
              </div>
              <Badge variant="accent" className="flex-shrink-0">
                New
              </Badge>
            </CardBody>
          </Card>
        </section>
      </div>

      <CreateResumeModal
        open={createOpen}
        template={null}
        onClose={() => setCreateOpen(false)}
      />
    </div>
  );
}
