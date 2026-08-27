import { create } from "zustand";

export interface AuthState {
  isAuthenticated: boolean;
  user: { name: string; email: string } | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

// Simple demo credentials
const DEMO_USER = {
  email: "student@uni.edu",
  password: "password123",
  name: "Alex Student",
};

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,

  login: (email, password) => {
    if (
      email.toLowerCase() === DEMO_USER.email &&
      password === DEMO_USER.password
    ) {
      set({
        isAuthenticated: true,
        user: { name: DEMO_USER.name, email: DEMO_USER.email },
      });
      return true;
    }
    return false;
  },

  logout: () => {
    set({ isAuthenticated: false, user: null });
  },
}));
