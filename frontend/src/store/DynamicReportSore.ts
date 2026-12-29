import { create, SetState } from "zustand";
import { IJob } from "../interfaces/IJob";
export interface tableData {
  headers: any[];
  rows: any[];
  title: string;
}
interface dynamicReportSore {
  result: tableData;
  setReportResult: (result: tableData) => void;
}

export const useDynamicReportStore = create<dynamicReportSore>(
  (set: SetState<dynamicReportSore>) => ({
    result: { headers: [], rows: [], title: "" },
    setReportResult: (results) => set({ result: results }),
  })
);
