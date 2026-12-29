import { IUser } from "../interfaces/IUser";

interface AuthStore {
  user: IUser | null;
  login: (user: IUser) => void;
  logout: () => void;
  setUser: (user: IUser) => void;
  updateUser: (updatedUser: IUser) => void;
  isFirstLogin: boolean;
  setIsFirstLogin: (isFirstLogin: boolean) => void;
  startTourGuide: boolean;
  setStartTourGuide: (isFirstLogin: boolean) => void;
}

const parse = <T>(value: string | null, fallback: T): T => {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const useAuthStore = (): AuthStore => ({
  user: parse(localStorage.getItem("user"), null),

  login: (user) => localStorage.setItem("user", JSON.stringify(user)),
  logout: () => localStorage.removeItem("user"),
  setUser: (user) => localStorage.setItem("user", JSON.stringify(user)),
  updateUser: (user) => localStorage.setItem("user", JSON.stringify(user)),

  isFirstLogin: parse(localStorage.getItem("isFirstLogin"), false),

  setIsFirstLogin: (isFirstLogin) =>
    localStorage.setItem("isFirstLogin", JSON.stringify(isFirstLogin)),

  startTourGuide: parse(localStorage.getItem("startTourGuide"), false),

  setStartTourGuide: (startTourGuide) =>
    localStorage.setItem("startTourGuide", JSON.stringify(startTourGuide)),
});

export default useAuthStore;
