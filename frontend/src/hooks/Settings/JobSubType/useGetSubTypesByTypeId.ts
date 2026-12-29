import { useQuery } from "@tanstack/react-query";
import { IJobSubType } from "../../../interfaces/IJobSubType";
import { getAllSubTypesByTypeId } from "../../../services/jobSubTypeService";

const useGetSubTypesByTypeId = (typeId: number) => {
  return useQuery<IJobSubType[], Error>(["subTypesByTypeId", { typeId }], () =>
    getAllSubTypesByTypeId(typeId)
  );
};

export default useGetSubTypesByTypeId;
