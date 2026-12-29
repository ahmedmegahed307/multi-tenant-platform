// hooks/Jobs/useCreateJobAttachment.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@chakra-ui/react";
import {
  uploadJobAttachments,
  UploadPayload,
} from "../../services/attachmentService";

const useCreateJobAttachment = (jobId?: number) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation(
    async (payload: UploadPayload) => {
      return await uploadJobAttachments(payload);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(["jobAttachment", { id: jobId }]);

        toast({
          title: "Upload Successful",
          description: "Files have been uploaded successfully.",
          status: "success",
          duration: 3000,
          isClosable: true,
          position: "top",
        });
      },
      onError: (error: any) => {
        // Show error toast
        toast({
          title: "Upload Failed",
          description:
            error?.response?.data?.message ?? "Something went wrong.",
          status: "error",
          duration: 3000,
          isClosable: true,
          position: "top",
        });
      },
    }
  );
};

export default useCreateJobAttachment;
