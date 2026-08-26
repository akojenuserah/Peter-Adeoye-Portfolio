import { create } from "zustand";

type AuthState = {
  email: string | null;
  isAuthenticated: boolean;
  mustChangePassword: boolean;
  setAuth: (email: string, mustChangePassword: boolean) => void;
  clearAuth: () => void;
};

/**
 * Pure UI-state mirror of the session. The real session lives in the
 * httpOnly cookie set by the backend — this store just lets components
 * react to auth state without re-fetching /auth/me everywhere.
 */
export const useAuthStore = create<AuthState>((set) => ({
  email: null,
  isAuthenticated: false,
  mustChangePassword: false,
  setAuth: (email, mustChangePassword) => set({ email, isAuthenticated: true, mustChangePassword }),
  clearAuth: () => set({ email: null, isAuthenticated: false, mustChangePassword: false }),
}));
