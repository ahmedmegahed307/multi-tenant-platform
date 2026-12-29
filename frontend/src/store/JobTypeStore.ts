import { create } from "zustand";
import { IJobType } from "../interfaces/IJobType";

interface JobTypeStore {
  updateJobTypeId: number;
  setUpdateJobType: (id: number) => void;
  updateJobTypeInput: IJobType;
  setUpdateJobTypeInput: (input: IJobType) => void;
}

const useJobTypeStore = create<JobTypeStore>((set) => ({
  updateJobTypeId: 0,
  updateJobTypeInput: { id: 0, isActive: true, name: "", jobSubTypeId: 0 },
  setUpdateJobType: (id) => set({ updateJobTypeId: id }),
  setUpdateJobTypeInput: (input) => set({ updateJobTypeInput: input }),
}));

export default useJobTypeStore;
