import { useQuery } from "@tanstack/react-query";

import { IJob } from "../../interfaces/IJob";
import useAuthStore from "../../store/AuthStore";
import {
  getAllAdminJobs,
  getAllJobs,
  getAllPagedJobs,
} from "../../services/jobService";
import IResponseData, { IPagedData } from "../../interfaces/IResponse";

const useAdminJobs = (isActive: boolean) => {
  const { user } = useAuthStore();

  return useQuery<IJob[], Error>({
    queryKey: ["jobsList", { isActive: isActive, tenantId: user?.tenantId }],
    queryFn: getAllJobs,
  });
};

export const useAdminPagedJobs = (
  isActive: boolean,
  keyword: string,
  statusIds: string,
  page: number,
  size: number,
) => {
  const { user } = useAuthStore();

  return useQuery<IPagedData<IJob>, Error>({
    queryKey: ["jobsList", { isActive, keyword, statusIds, page, size }],

    queryFn: async () => {
      //const isKeywordEmpty = keyword === "";
      const response = await getAllPagedJobs(
        isActive,
        user?.tenantId,
        keyword,
        statusIds,
        page,
        size,
        //!isKeywordEmpty ? 50 : size
      );
      return response.data;
    },
  });
};

export const useAdminAllJobs = (
  isActive: boolean,
  keyword: string,
  statusIds: string,
) => {
  const { user } = useAuthStore();

  return useQuery<any, Error>({
    queryKey: [
      "jobsExport",
      { isActive, tenantId: user?.tenantId, keyword, statusIds },
    ],
    queryFn: async () => {
      const response = await getAllAdminJobs(
        isActive,
        user?.tenantId,
        keyword,
        statusIds,
      );
      return response.data;
    },
    enabled: false,
  });
};
export default useAdminJobs;
