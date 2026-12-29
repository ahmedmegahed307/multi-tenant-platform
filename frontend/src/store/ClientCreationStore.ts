import { create, SetState } from "zustand";

interface ClientCreationStore {
  isClientCreateModalOpen: boolean;
  setIsClientCreateModalOpen: (value: boolean) => void;
}

export const useClientStore = create<ClientCreationStore>(
  (set: SetState<ClientCreationStore>) => ({
    isClientCreateModalOpen: false,
    setIsClientCreateModalOpen: (value) =>
      set({ isClientCreateModalOpen: value }),
  })
);
