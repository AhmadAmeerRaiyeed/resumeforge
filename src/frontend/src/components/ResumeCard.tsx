import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { Card, CardBody } from "@/components/shared/Card";
import type { ResumeData, TemplateDef } from "@/types/resume";
import { Link } from "@tanstack/react-router";
import {
  Calendar,
  Copy,
  Eye,
  FileText,
  MoreHorizontal,
  Pencil,
  Share2,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useRef, useState } from "react";

const TEMPLATE_COLORS: Record<string, string> = {
  classic: "bg-primary/20 text-primary",
  modern: "bg-accent/20 text-accent",
  minimal: "bg-secondary text-secondary-foreground",
  creative: "bg-chart-4/20 text-chart-4",
  executive: "bg-chart-2/20 text-chart-2",
  tech: "bg-chart-1/20 text-chart-1",
  elegant: "bg-chart-3/20 text-chart-3",
  bold: "bg-destructive/15 text-destructive",
};

function getTemplateColor(templateId: number | string) {
  const key = String(templateId).toLowerCase();
  return TEMPLATE_COLORS[key] ?? "bg-primary/15 text-primary";
}

function formatRelativeDate(ts: bigint): string {
  const ms = Number(ts) / 1_000_000;
  const diff = Date.now() - ms;
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

interface ResumeCardProps {
  resume: ResumeData;
  template?: TemplateDef;
  index: number;
  onDelete: (id: string, title: string) => void;
  onDuplicate: (id: string) => void;
  isDuplicating?: boolean;
  viewMode?: "grid" | "list";
}

export function ResumeCard({
  resume,
  template,
  index,
  onDelete,
  onDuplicate,
  isDuplicating,
  viewMode = "grid",
}: ResumeCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const colorClass = getTemplateColor(resume.templateId);
  const templateName = template?.name ?? String(resume.templateId);

  if (viewMode === "list") {
    return (
      <Card
        className="group hover:shadow-elevated transition-smooth"
        data-ocid={`resumes.item.${index}`}
      >
        <CardBody className="py-4">
          <div className="flex items-center gap-4">
            {/* Color swatch */}
            <div
              className={`w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0 ${colorClass}`}
            >
              <FileText className="w-5 h-5" />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-display font-semibold text-foreground truncate">
                  {resume.title}
                </h3>
                <Badge variant="muted">{templateName}</Badge>
              </div>
              <p className="text-xs text-muted-foreground truncate mt-0.5">
                {resume.targetRole || "No target role set"}
              </p>
            </div>

            {/* Date */}
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground flex-shrink-0">
              <Calendar className="w-3.5 h-3.5" />
              {formatRelativeDate(resume.updatedAt)}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <Link to="/editor/$resumeId" params={{ resumeId: resume.id }}>
                <Button
                  variant="outline"
                  size="sm"
                  data-ocid={`resumes.edit_button.${index}`}
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit
                </Button>
              </Link>
              <Link to="/tailor/$resumeId" params={{ resumeId: resume.id }}>
                <Button
                  variant="ghost"
                  size="sm"
                  title="AI Tailor"
                  data-ocid={`resumes.tailor_button.${index}`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-accent" />
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                title="Duplicate"
                loading={isDuplicating}
                onClick={() => onDuplicate(resume.id)}
                data-ocid={`resumes.duplicate_button.${index}`}
              >
                <Copy className="w-3.5 h-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                title="Delete"
                onClick={() => onDelete(resume.id, resume.title)}
                className="hover:text-destructive"
                data-ocid={`resumes.delete_button.${index}`}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>
    );
  }

  return (
    <Card
      className="group hover:shadow-elevated transition-smooth overflow-hidden"
      data-ocid={`resumes.item.${index}`}
    >
      {/* Template color bar + mini preview */}
      <div
        className={`h-24 relative flex items-center justify-center ${colorClass.split(" ")[0]} overflow-hidden`}
      >
        {/* Decorative resume lines */}
        <div className="absolute inset-0 flex flex-col gap-2 p-4 opacity-25">
          <div className="h-2.5 bg-current rounded w-2/3" />
          <div className="h-1.5 bg-current rounded w-1/2" />
          <div className="h-px bg-current rounded w-full mt-1" />
          <div className="h-1.5 bg-current rounded w-3/4" />
          <div className="h-1.5 bg-current rounded w-1/2" />
          <div className="h-1.5 bg-current rounded w-4/5" />
        </div>
        <div
          className={`w-10 h-10 rounded-full bg-card/80 flex items-center justify-center shadow-subtle z-10 ${colorClass.split(" ")[1]}`}
        >
          <FileText className="w-5 h-5" />
        </div>
        {/* Overflow menu */}
        <div className="absolute top-2 right-2 z-20" ref={menuRef}>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setMenuOpen((p) => !p)}
            className="w-7 h-7 p-0 bg-card/80 hover:bg-card opacity-0 group-hover:opacity-100 transition-smooth-fast"
            data-ocid={`resumes.menu_button.${index}`}
            aria-label="More actions"
          >
            <MoreHorizontal className="w-4 h-4" />
          </Button>
          {menuOpen && (
            <div
              className="absolute right-0 top-8 w-36 bg-card border border-border rounded-lg shadow-elevated py-1 z-30"
              data-ocid={`resumes.dropdown_menu.${index}`}
            >
              <Link
                to="/editor/$resumeId"
                params={{ resumeId: resume.id }}
                onClick={() => setMenuOpen(false)}
              >
                <button
                  type="button"
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-foreground hover:bg-muted transition-smooth-fast"
                >
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
              </Link>
              <Link
                to="/tailor/$resumeId"
                params={{ resumeId: resume.id }}
                onClick={() => setMenuOpen(false)}
              >
                <button
                  type="button"
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-accent hover:bg-muted transition-smooth-fast"
                >
                  <Sparkles className="w-3.5 h-3.5" /> AI Tailor
                </button>
              </Link>
              <Link
                to="/preview/$shareToken"
                params={{ shareToken: resume.shareToken ?? resume.id }}
                onClick={() => setMenuOpen(false)}
              >
                <button
                  type="button"
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-foreground hover:bg-muted transition-smooth-fast"
                >
                  <Eye className="w-3.5 h-3.5" /> Preview
                </button>
              </Link>
              <button
                type="button"
                onClick={() => {
                  onDuplicate(resume.id);
                  setMenuOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-foreground hover:bg-muted transition-smooth-fast"
              >
                <Copy className="w-3.5 h-3.5" /> Duplicate
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-foreground hover:bg-muted transition-smooth-fast"
              >
                <Share2 className="w-3.5 h-3.5" /> Share
              </button>
              <hr className="border-border my-1" />
              <button
                type="button"
                onClick={() => {
                  onDelete(resume.id, resume.title);
                  setMenuOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-destructive hover:bg-destructive/10 transition-smooth-fast"
                data-ocid={`resumes.delete_button.${index}`}
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <CardBody className="pt-4 pb-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-display font-semibold text-foreground truncate leading-snug">
            {resume.title}
          </h3>
        </div>
        <p className="text-xs text-muted-foreground truncate">
          {resume.targetRole || "No target role"}
        </p>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
          <Badge variant="muted">{templateName}</Badge>
          <span className="text-[11px] text-muted-foreground flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {formatRelativeDate(resume.updatedAt)}
          </span>
        </div>

        {/* Quick action row */}
        <div className="flex gap-1.5 mt-3">
          <Link
            to="/editor/$resumeId"
            params={{ resumeId: resume.id }}
            className="flex-1"
          >
            <Button
              variant="primary"
              size="sm"
              className="w-full"
              data-ocid={`resumes.edit_button.${index}`}
            >
              <Pencil className="w-3.5 h-3.5" />
              Edit
            </Button>
          </Link>
          <Link to="/tailor/$resumeId" params={{ resumeId: resume.id }}>
            <Button
              variant="ghost"
              size="sm"
              title="AI Tailor"
              className="hover:text-accent"
              data-ocid={`resumes.tailor_button.${index}`}
            >
              <Sparkles className="w-3.5 h-3.5" />
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="sm"
            title="Duplicate"
            loading={isDuplicating}
            onClick={() => onDuplicate(resume.id)}
            data-ocid={`resumes.duplicate_button.${index}`}
          >
            <Copy className="w-3.5 h-3.5" />
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
