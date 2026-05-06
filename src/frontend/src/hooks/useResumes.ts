import { createActor } from "@/backend";
import type { Resume, ResumeInput, ResumeSections } from "@/backend";
import type { ResumeData } from "@/types/resume";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

/** Convert backend Resume to frontend ResumeData */
function toResumeData(r: Resume): ResumeData {
  return {
    id: String(r.id),
    owner: r.owner.toString(),
    title: r.title,
    targetRole: r.targetRole,
    templateId: Number(r.templateId),
    sections: r.sections as unknown as ResumeData["sections"],
    shareToken: r.shareToken,
    isPublic: r.isPublic,
    createdAt: r.createdAt,
    updatedAt: r.updatedAt,
  };
}

/** Build a minimal valid ResumeInput from create fields */
function toResumeInput(
  title: string,
  targetRole: string,
  templateId: number,
  sections?: unknown,
): ResumeInput {
  return {
    title,
    targetRole,
    templateId: BigInt(templateId),
    sections: {
      openSourceContributions: [],
      volunteerWork: [],
      projects: [],
      education: [],
      languages: [],
      experience: [],
      awards: [],
      publications: [],
      techSkillsProficiency: [],
      certifications: [],
      skills: [],
      ...(sections as Partial<ResumeSections>),
    },
  };
}

export interface CreateResumeArgs {
  title: string;
  targetRole: string;
  templateId: number;
}

export function useResumes() {
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();

  const query = useQuery<ResumeData[]>({
    queryKey: ["resumes"],
    queryFn: async () => {
      if (!actor) return [];
      const list = await actor.listResumes();
      return list.map(toResumeData);
    },
    enabled: !!actor && !isFetching,
  });

  const createResume = useMutation<ResumeData, Error, CreateResumeArgs>({
    mutationFn: async ({ title, targetRole, templateId }) => {
      if (!actor) throw new Error("Not connected");
      const input = toResumeInput(title, targetRole, templateId);
      const resume = await actor.createResume(input);
      return toResumeData(resume);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["resumes"] }),
  });

  const deleteResume = useMutation<boolean, Error, string>({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteResume(BigInt(id));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["resumes"] }),
  });

  const duplicateResume = useMutation<ResumeData, Error, string>({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.duplicateResume(BigInt(id));
      if (!result) throw new Error("Failed to duplicate resume");
      return toResumeData(result);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["resumes"] }),
  });

  return { ...query, createResume, deleteResume, duplicateResume };
}

export function useResume(id: string) {
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();

  const query = useQuery<ResumeData | null>({
    queryKey: ["resume", id],
    queryFn: async () => {
      if (!actor || !id) return null;
      const result = await actor.getResume(BigInt(id));
      if (!result) return null;
      return toResumeData(result);
    },
    enabled: !!actor && !isFetching && !!id,
  });

  const updateResume = useMutation<boolean, Error, Partial<ResumeData>>({
    mutationFn: async (data) => {
      if (!actor) throw new Error("Not connected");
      const current = query.data;
      if (!current) throw new Error("Resume not loaded");
      const merged = { ...current, ...data };
      const input = toResumeInput(
        merged.title,
        merged.targetRole,
        merged.templateId,
        merged.sections,
      );
      return actor.updateResume(BigInt(id), input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["resume", id] });
      qc.invalidateQueries({ queryKey: ["resumes"] });
    },
  });

  return { ...query, updateResume };
}
