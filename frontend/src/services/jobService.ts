import { IJobStatusUpdateData } from "../interfaces/IJobStatusUpdateData";
import { IJob, IJobMSs } from "../interfaces/IJob";
import ResponseData from "../interfaces/IResponse";
import Api from "./api-fetch";
import { IJobSession } from "../interfaces/IJobSession";
import { IJobAction } from "../interfaces/IJobAction";
import { ISLABreach } from "../interfaces/ISLA";

const JobApi = new Api<any>("/Job");

export const getAllJobs = async ({ queryKey }: any) => {
  const [, { isActive, companyId }] = queryKey;
  const getAll = new Api<any>("/Job/GetAll");
  const Jobs = await getAll.getAll(isActive, companyId);
  return Jobs.data;
};

export const getAllPagedJobs = async (
  isActive: boolean,
  companyId: number,
  keyword: string,
  statusIds: string,
  page: number,
  size: number,
) => {
  const queryParams = new URLSearchParams();

  if (isActive !== undefined) {
    queryParams.set("isActive", isActive.toString());
  }

  if (keyword !== undefined) {
    queryParams.set("keyword", keyword);
  }

  if (statusIds !== undefined) {
    queryParams.set("statusIds", statusIds);
  }

  if (size !== undefined) {
    queryParams.set("size", size.toString());
  }

  if (page !== undefined) {
    queryParams.set("page", page.toString());
  }

  const queryString = queryParams.toString();

  const getAll = new Api(`/Job/${companyId}/GetAll/Paged?${queryString}`);
  const pagedJobs = await getAll.get();
  return pagedJobs;
};

export const getAllAdminJobs = async (
  isActive: boolean,
  companyId: number,
  keyword: string,
  statusIds: string,
) => {
  const queryParams = new URLSearchParams();

  if (isActive !== undefined) {
    queryParams.set("isActive", isActive.toString());
  }

  if (keyword !== undefined) {
    queryParams.set("keyword", keyword);
  }

  if (statusIds !== undefined) {
    queryParams.set("statusIds", statusIds);
  }

  const queryString = queryParams.toString();

  const getAll = new Api(`/Job/${companyId}/GetAll?${queryString}`);
  const pagedJobs = await getAll.get();
  return pagedJobs;
};

export const getJobCounts = async ({ queryKey }: any) => {
  const [, { companyId }] = queryKey;
  const getJobsCount = new Api<any>("/Job/GetJobCountsByStatus");
  const jobsCount = await getJobsCount.getAll(true, companyId);
  return jobsCount.data;
};

export const getLastFiveJobsForSiteId = async (
  siteId: number,
): Promise<IJob[]> => {
  const queryParams = {
    siteId: siteId,
  };
  const getJobsBySiteId = new Api<IJob[]>("/Job/GetLastFiveJobsForSiteId");
  const response = await getJobsBySiteId.get(queryParams);
  return response.data;
};

export const getSLABreachMonitor = async (
  take: number = 10,
): Promise<ISLABreach[]> => {
  const api = new Api<any>(`/Job/SLABreachMonitor?take=${take}`);

  const response = await api.get();

  // Support raw arrays and wrapped responses
  const jobs = Array.isArray(response)
    ? response
    : Array.isArray(response?.data)
      ? response.data
      : Array.isArray(response?.data?.data)
        ? response.data.data
        : null;

  if (!jobs) {
    throw new Error("Invalid SLA API response format");
  }

  return jobs;
};

export const getJobDetails = async (id: number): Promise<IJob> => {
  const response = await new Api<any>("/Job/" + id + "/Details").get();
  return response.data;
};

export const getWorkDocketDetails = async (id: number): Promise<IJob> => {
  const response = await new Api<any>("/Job/" + id + "/WorkDocket").get();
  return response.data;
};

export const getServiceReportDetails = async (id: number): Promise<IJob> => {
  const response = await new Api<any>("/Job/" + id + "/ServiceReport").get();
  return response.data;
};

export const updateJob = async (JobId: number, updatedData: any) => {
  const updatedJob = await JobApi.update(JobId, updatedData);
  return updatedJob;
};

export const deleteJob = async (JobId: number): Promise<ResponseData> => {
  const responseData = await JobApi.delete(JobId);
  return responseData;
};

export const updateJobStatus = async (
  jobId: number,
  jobStatusUpdateData: IJobStatusUpdateData,
) => {
  const jobStatusAPI = new Api<any>(`/Job/${jobId}/UpdateJobStatus`);
  const response = await jobStatusAPI.update(null, jobStatusUpdateData);
  return response;
};

export const updateJobScheduleDate = async (id: number, job: any) => {
  const jobScheduleDateAPI = new Api<any>(`/Job/${id}/UpdateJobScheduleDate`);
  const response = await jobScheduleDateAPI.update(null, job);
  return response;
};

export const createJob = async (jobData: IJob) => {
  const formData = new FormData();

  // Append individual fields from jobData
  formData.append("companyId", jobData.companyId.toString());
  formData.append("clientId", jobData.clientId.toString());
  formData.append("siteId", jobData.siteId?.toString() || null);
  formData.append("contactId", jobData.contactId?.toString() || null);
  formData.append("techComments", jobData?.techComments || "");
  formData.append("jobTypeId", jobData.jobTypeId?.toString() || null);
  formData.append("jobSubTypeId", jobData.jobSubTypeId?.toString() || null);
  formData.append("description", jobData?.description || "");
  formData.append("leadEngineerId", jobData.leadEngineerId?.toString() || null);
  formData.append("jobStatusId", jobData.jobStatusId.toString() || null);
  formData.append("jobPriorityId", jobData.jobPriorityId?.toString() || null);
  formData.append("scheduleDateEnd", jobData.scheduleDateEnd || null);
  formData.append("jobDate", jobData.jobDate?.toISOString() || null);
  formData.append("customerPO", jobData.customerPO || "");

  formData.append(
    "EstimatedDuration",
    jobData.estimatedDuration?.toString() || null,
  );

  formData.append(
    "createdByUserId",
    jobData.createdByUserId?.toString() || null,
  );

  jobData.engineerIds?.forEach((engId, index) => {
    formData.append(`engineerIds[${index}]`, engId.toString());
  });

  jobData.jobIssues?.forEach((issue, index) => {
    formData.append(`jobIssues[${index}].id`, (issue.id ?? 0).toString());

    // Multiple assets with backward compatibility.
    // AssetIds takes priority over the old AssetId property.
    const assetIds =
      issue.assetIds ??
      (issue.assetId && issue.assetId > 0 ? [issue.assetId] : []);

    assetIds.forEach((assetId, assetIndex) => {
      formData.append(
        `jobIssues[${index}].assetIds[${assetIndex}]`,
        assetId.toString(),
      );
    });

    formData.append(`jobIssues[${index}].description`, issue.description ?? "");

    formData.append(
      `jobIssues[${index}].jobIssuePriority`,
      issue.jobIssuePriority ?? "",
    );
  });

  jobData.linkedJobExternalIds?.forEach((jobId, index) => {
    formData.append(`linkedJobExternalIds[${index}]`, jobId.toString());
  });

  // Append each jobParts as a separate part
  // jobData.jobParts?.forEach((part, index) => {
  //   formData.append(`jobParts[${index}].id`, part.id.toString());
  //   formData.append(`jobParts[${index}].quantity`, part.quantity.toString());
  //   formData.append(`jobParts[${index}].productId`, part.productId.toString());
  // });
  // jobData?.filesToUpload?.forEach((file, index) => {
  //   formData.append(`filesToUpload[${index}]`, file);
  // } );

  const createJob = new Api<any>("/Job/Create");

  for (const [key, value] of formData.entries()) {
  }

  const newJob = await createJob.postMultiForm(formData);
  return newJob;
};

//client portal
export const getAllClientJobs = async ({ queryKey }: any) => {
  const [, { jobStatusId, clientId }] = queryKey;
  const clientJob = new Api<any>("/ClientPortal/GetAllJobsByClientId");
  const response = await clientJob.getClientPortalAll(jobStatusId, clientId);
  return response.data;
};
