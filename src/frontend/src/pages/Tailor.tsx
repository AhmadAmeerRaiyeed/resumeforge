import { Spinner } from "@/components/shared/Spinner";
import { JobDescriptionInput } from "@/components/tailoring/JobDescriptionInput";
import { MatchScoreGauge } from "@/components/tailoring/MatchScoreGauge";
import { PreviousSessions } from "@/components/tailoring/PreviousSessions";
import { SuggestionsPanel } from "@/components/tailoring/SuggestionsPanel";
import { useResume } from "@/hooks/useResumes";
import {
  useTailoringSession,
  useTailoringSessions,
} from "@/hooks/useTailoring";
import type {
  ResumeSections,
  TailoredSuggestion,
  TailoringSession,
} from "@/types/resume";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useState } from "react";

export function Tailor() {
  const { resumeId } = useParams({ from: "/app/tailor/$resumeId" });
  const {
    data: resume,
    isLoading: resumeLoading,
    updateResume,
  } = useResume(resumeId);
  const { storeTailoring, isReady } = useTailoringSession(resumeId);
  const { data: sessions = [], isLoading: sessionsLoading } =
    useTailoringSessions(resumeId);

  const [jobDescription, setJobDescription] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [matchScore, setMatchScore] = useState<number | null>(null);
  const [suggestions, setSuggestions] = useState<TailoredSuggestion[]>([]);

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) return;
    setAnalyzing(true);
    setMatchScore(null);
    setSuggestions([]);

    // Simulate AI analysis with realistic demo suggestions
    await new Promise((resolve) => setTimeout(resolve, 1800));

    const mockScore = Math.floor(Math.random() * 35) + 48; // 48–82
    const mockSuggestions: TailoredSuggestion[] = [
      {
        section: "skills",
        suggested: "TypeScript",
        reason: "Mentioned 4 times in job description",
        score: 95,
      },
      {
        section: "skills",
        suggested: "React Query",
        reason: "Required: state management library",
        score: 88,
      },
      {
        section: "skills",
        suggested: "REST APIs",
        reason: "Core technical requirement",
        score: 82,
      },
      {
        section: "skills",
        suggested: "CI/CD",
        reason: "Listed under DevOps requirements",
        score: 76,
      },
      {
        section: "experience",
        suggested:
          "Increased team velocity by 30% by introducing automated testing pipelines and code review processes.",
        reason: "Add quantified achievement for engineering leadership",
        score: 90,
      },
      {
        section: "experience",
        suggested:
          "Architected and deployed microservices handling 50K+ daily active users with 99.9% uptime.",
        reason: "Demonstrate scale & reliability experience",
        score: 85,
      },
      {
        section: "summary",
        original:
          resume?.sections?.summary?.content ??
          "Experienced software engineer with a passion for building great products.",
        suggested:
          "Results-driven software engineer with 5+ years building scalable React and TypeScript applications. Proven track record of delivering high-quality features in fast-paced, collaborative environments while improving developer experience and system reliability.",
        reason: "Align tone and keywords with job description",
        score: 88,
      },
    ];

    try {
      await storeTailoring.mutateAsync({
        jobDescription,
        suggestions: mockSuggestions.map((s) => ({
          sectionName: s.section,
          suggested: s.suggested,
          original: s.original ?? "",
          reason: s.reason,
        })),
        matchScore: mockScore,
      });
    } catch {
      // continue showing results even if save fails
    }

    setMatchScore(mockScore);
    setSuggestions(mockSuggestions);
    setAnalyzing(false);
  };

  const handleApply = (suggestion: TailoredSuggestion) => {
    if (!resume) return;
    const updatedSections = { ...resume.sections };
    if (suggestion.section === "skills" && updatedSections) {
      const existingGroups = updatedSections.skills ?? [];
      const generalGroup = existingGroups.find((g) => g.category === "General");
      if (generalGroup) {
        updatedSections.skills = existingGroups.map((g) =>
          g.category === "General"
            ? { ...g, skills: [...g.skills, suggestion.suggested] }
            : g,
        );
      } else {
        updatedSections.skills = [
          ...existingGroups,
          { category: "General", skills: [suggestion.suggested] },
        ];
      }
    } else if (suggestion.section === "summary" && updatedSections) {
      updatedSections.summary = { content: suggestion.suggested };
    }
    updateResume.mutate({ sections: updatedSections });
  };

  const handleLoadSession = (session: TailoringSession) => {
    setJobDescription(session.jobDescription);
    setMatchScore(session.matchScore);
    setSuggestions(session.suggestions);
  };

  if (resumeLoading) {
    return (
      <div
        className="flex items-center justify-center h-64"
        data-ocid="tailor.loading_state"
      >
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8" data-ocid="tailor.header">
        <Link to="/editor/$resumeId" params={{ resumeId }}>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth-fast"
            data-ocid="tailor.back_to_editor_button"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Editor
          </button>
        </Link>
        <div className="h-4 w-px bg-border" />
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-accent" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-foreground leading-none">
              AI Resume Tailoring
            </h1>
            {resume && (
              <p className="text-xs text-muted-foreground mt-0.5">
                Tailoring{" "}
                <span className="text-foreground font-medium">
                  {resume.title}
                </span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 items-start">
        {/* Left: Input + Match Score */}
        <div className="flex flex-col gap-4">
          <JobDescriptionInput
            value={jobDescription}
            onChange={setJobDescription}
            onAnalyze={handleAnalyze}
            isAnalyzing={analyzing}
            isReady={isReady}
          />
          {matchScore !== null && !analyzing && (
            <MatchScoreGauge score={matchScore} />
          )}
        </div>

        {/* Right: Suggestions */}
        <div className="flex flex-col gap-4">
          <SuggestionsPanel
            suggestions={suggestions}
            isLoading={analyzing}
            onApply={handleApply}
          />
        </div>
      </div>

      {/* Previous Sessions */}
      <PreviousSessions
        sessions={sessions}
        isLoading={sessionsLoading}
        onLoad={handleLoadSession}
      />
    </div>
  );
}
