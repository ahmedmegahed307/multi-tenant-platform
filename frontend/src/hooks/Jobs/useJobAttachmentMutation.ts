// hooks/Jobs/useDeleteJobAttachment.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@chakra-ui/react";
import { deleteJobAttachment } from "../../services/attachmentService";

const useJobAttachmentMutation = () => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation(
    async (attachmentId: number) => {
      return await deleteJobAttachment(attachmentId);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(["jobAttachment"]);
        toast({
          title: "Attachment Deleted",
          description: "The attachment has been deleted successfully.",
          status: "success",
          duration: 3000,
          position: "top",
          isClosable: true,
        });
      },
      onError: (error: any) => {
        toast({
          title: "Error Deleting Attachment",
          description: error?.response?.data?.Message ?? "An error occurred.",
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      },
    }
  );
};

export default useJobAttachmentMutation;
