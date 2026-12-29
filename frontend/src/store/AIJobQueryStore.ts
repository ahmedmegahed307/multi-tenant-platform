import { create, SetState } from "zustand";
import { IJob } from "../interfaces/IJob";

interface AIJobQueryStore {
  isAISearch: boolean;
  jobsList: IJob[];
  setIsAISearch: (value: boolean) => void;
  setJobQueryResult: (jobsList: IJob[]) => void;
}

export const useJobQueryStore = create<AIJobQueryStore>(
  (set: SetState<AIJobQueryStore>) => ({
    isAISearch: false,
    jobsList: [],
    setIsAISearch: (value) => set({ isAISearch: value }),
    setJobQueryResult: (results) => set({ jobsList: results }),
  })
);
