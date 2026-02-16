import { create } from "zustand";

type DBUser = {
  _id: string;
  clerkUserId: string;
  email: string;
  username?: string | null;
  fullName?: string | null;
  avatar?: string | null;
  role: string;
  createdAt: string;
  updatedAt: string;
};

type UserStore = {
  user: DBUser | null;
  loading: boolean;
  setUser: (user: DBUser | null) => void;
  setLoading: (loading: boolean) => void;
};

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  loading: false,
  setUser: (user) => set({ user }),
  setLoading: (loading) => set({ loading }),
}));
