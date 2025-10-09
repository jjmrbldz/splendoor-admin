import { LoginRes } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserState {
  userInfo: LoginRes | undefined;
  setUserInfo: (user: LoginRes) => void;
  logout: () => void;
}

export const useUserStore = create(
  persist<UserState>(
    (set) => ({
      userInfo: undefined,
      setUserInfo: (user) => set({ userInfo: user }),
      logout: () => set({ userInfo: undefined })
    }),
    {
      name: "userInfo",
    }
  )
);
