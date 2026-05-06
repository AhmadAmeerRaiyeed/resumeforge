import type { TemplateDef } from "@/types/resume";
import { useQuery } from "@tanstack/react-query";
import { useBackend } from "./useBackend";

export function useTemplates() {
  const { actor, isLoading } = useBackend();

  return useQuery<TemplateDef[]>({
    queryKey: ["templates"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as unknown as { listTemplates: () => Promise<TemplateDef[]> }
      ).listTemplates();
    },
    enabled: !!actor && !isLoading,
  });
}
