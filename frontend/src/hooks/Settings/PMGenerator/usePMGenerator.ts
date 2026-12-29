import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@chakra-ui/react";
import useAuthStore from "../../../store/AuthStore";
import {
  IPMGenerationRun,
  IPMGenerationRunItem,
} from "../../../interfaces/IPMGenerationRun";
import {
  previewPMGeneration,
  generatePMJobs,
  generatePMVisit,
  getPMGenerationHistory,
  getPMGenerationHistoryById,
} from "../../../services/pmGeneratorService";

export interface PMGenerationPeriod {
  year: number;
  month: number;
}

type PMGenerationAction =
  | {
      type: "monthly";
      year: number;
      month: number;
    }
  | {
      type: "individual";
      pmVisitId: number;
    };

export const usePMGeneratorPreview = () => {
  const toast = useToast();
  const queryClient = useQueryClient();

  return useMutation<IPMGenerationRunItem[], Error, PMGenerationPeriod>(
    async ({ year, month }) => {
      return await previewPMGeneration(year, month);
    },
    {
      onSuccess: () => {
        // Preview may extend the planning horizon.
        queryClient.invalidateQueries({
          queryKey: ["pmVisitList"],
        });

        queryClient.invalidateQueries({
          queryKey: ["pmVisitById"],
        });
      },

      onError: (error: any) => {
        toast({
          title: "Error",
          description:
            error?.response?.data?.Message ||
            error?.response?.data?.message ||
            error.message,
          status: "error",
          duration: 10000,
          position: "top",
          isClosable: true,
        });
      },
    },
  );
};

export const usePMGeneratorMutation = (
  onSuccess?: (result: IPMGenerationRun) => void,
) => {
  const toast = useToast();
  const queryClient = useQueryClient();

  return useMutation<IPMGenerationRun, Error, PMGenerationAction>(
    async (action) => {
      if (action.type === "individual") {
        return await generatePMVisit(action.pmVisitId);
      }

      return await generatePMJobs(action.year, action.month);
    },
    {
      onSuccess: (result) => {
        queryClient.invalidateQueries({
          queryKey: ["pmVisitList"],
        });

        queryClient.invalidateQueries({
          queryKey: ["pmVisitById"],
        });

        queryClient.invalidateQueries({
          queryKey: ["pmGenerationHistory"],
        });

        queryClient.invalidateQueries({
          queryKey: ["pmGenerationHistoryById"],
        });

        const hasErrors =
          result.failedCount > 0 ||
          result.pendingCount > 0 ||
          result.status === "Incomplete" ||
          result.status === "Running";

        toast({
          title: hasErrors
            ? "Generation requires attention"
            : "Generation completed",
          description:
            `${result.createdCount} job(s) created, ` +
            `${result.alreadyGeneratedCount} already generated, ` +
            `${result.skippedCount} skipped, ` +
            `${result.failedCount} failed.`,
          status: hasErrors ? "warning" : "success",
          duration: 8000,
          position: "top",
          isClosable: true,
        });

        onSuccess?.(result);
      },

      onError: (error: any) => {
        toast({
          title: "Generation error",
          description:
            error?.response?.data?.Message ||
            error?.response?.data?.message ||
            error.message,
          status: "error",
          duration: 10000,
          position: "top",
          isClosable: true,
        });

        queryClient.invalidateQueries({
          queryKey: ["pmVisitList"],
        });

        queryClient.invalidateQueries({
          queryKey: ["pmVisitById"],
        });

        queryClient.invalidateQueries({
          queryKey: ["pmGenerationHistory"],
        });

        queryClient.invalidateQueries({
          queryKey: ["pmGenerationHistoryById"],
        });
      },
    },
  );
};

export const usePMGenerationHistory = (year?: number, month?: number) => {
  const { user } = useAuthStore();

  return useQuery<IPMGenerationRun[], Error>({
    queryKey: [
      "pmGenerationHistory",
      {
        companyId: user?.companyId,
        year,
        month,
      },
    ],
    queryFn: () => getPMGenerationHistory(year, month),
    enabled: !!user?.companyId,
  });
};

export const usePMGenerationHistoryById = (id: number) => {
  const { user } = useAuthStore();

  return useQuery<IPMGenerationRun, Error>({
    queryKey: [
      "pmGenerationHistoryById",
      {
        id,
        companyId: user?.companyId,
      },
    ],
    queryFn: () => getPMGenerationHistoryById(id),
    enabled: id > 0 && !!user?.companyId,
  });
};
