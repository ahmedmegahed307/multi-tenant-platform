import { IJobAttachment } from "../interfaces/IJobAttachment";
import ResponseData from "../interfaces/IResponse";
import Api from "./api-fetch";
export interface UploadPayload {
  jobId: number;
  userId: number;
  files: File[];
}
const attachmentApi = new Api<any>("/Attachment");
//Job Attachment

export const getAttachmentsByJobId = async (
  jobId: number
): Promise<IJobAttachment[]> => {
  const queryParams = {
    jobId: jobId,
  };
  const api = new Api<any>("/Attachment/GetAll");
  const response = await api.get(queryParams);
  return response.data;
};
export const deleteJobAttachment = async (
  attachmentId: number
): Promise<ResponseData> => {
  const responseData = await attachmentApi.delete(attachmentId);
  return responseData;
};

// export const createJobAttachment = async (
//   jobAttachmentData: IJobAttachment
// ) => {
//   const formData = new FormData();
//   formData.append("jobId", jobAttachmentData.jobId.toString());
//   formData.append("fileName", jobAttachmentData.fileName.toString());
//   formData.append("fileType", jobAttachmentData.fileType?.toString());
//   formData.append("fileURL", jobAttachmentData.fileURL?.toString());
//   // formData.append("fileToUpload", jobAttachmentData?.fileToUpload);

//   const jobAttachmentAPI = new Api<any>("/Attachment/CreateJobAttachment");

//   const newJobAttachment = await jobAttachmentAPI.postMultiForm(formData);
//   return newJobAttachment;
// };
export const uploadJobAttachments = async ({
  jobId,
  userId,
  files,
}: UploadPayload) => {
  const formData = new FormData();
  formData.append("jobId", jobId.toString());
  formData.append("userId", userId.toString());
  files.forEach((file) => formData.append("files", file));

  const api = new Api<any>("/Attachment/CreateJobAttachment");
  return await api.postMultiForm(formData);
};
