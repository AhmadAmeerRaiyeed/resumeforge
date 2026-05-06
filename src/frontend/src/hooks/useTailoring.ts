import type { TailoringSession } from "@/types/resume";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useBackend } from "./useBackend";

export function useTailoringSessions(resumeId: string) {
  const { actor, isLoading } = useBackend();

  return useQuery<TailoringSession[]>({
    queryKey: ["tailoring", resumeId],
    queryFn: async () => {
      if (!actor || !resumeId) return [];
      return (
        actor as unknown as {
          listTailoringSessions: (id: string) => Promise<TailoringSession[]>;
        }
      ).listTailoringSessions(resumeId);
    },
    enabled: !!actor && !isLoading && !!resumeId,
  });
}

export function useTailoringSession(resumeId: string) {
  const { actor, isLoading } = useBackend();
  const qc = useQueryClient();

  const storeTailoring = useMutation({
    mutationFn: async (data: {
      jobDescription: string;
      suggestions: {
        sectionName: string;
        suggested: string;
        original: string;
        reason: string;
      }[];
      matchScore: number;
    }) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          storeTailoringResult: (
            resumeId: string,
            jobDescription: string,
            suggestions: unknown[],
            matchScore: bigint,
          ) => Promise<TailoringSession>;
        }
      ).storeTailoringResult(
        resumeId,
        data.jobDescription,
        data.suggestions,
        BigInt(Math.round(data.matchScore)),
      );
    },
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["tailoring", resumeId] }),
  });

  const isReady = !!actor && !isLoading;

  return { storeTailoring, isReady };
}
