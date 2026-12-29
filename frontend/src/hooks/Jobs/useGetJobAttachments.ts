import { useQuery } from "@tanstack/react-query";
import { IJobAttachment } from "../../interfaces/IJobAttachment";
import { getAttachmentsByJobId } from "../../services/attachmentService";

const useGetJobAttachments = (id: number) => {
  return useQuery<IJobAttachment[], Error>(["jobAttachment", { id }], () =>
    getAttachmentsByJobId(id)
  );
};

export default useGetJobAttachments;
