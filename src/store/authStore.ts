import { create } from "zustand";
import { persist } from "zustand/middleware";

export type UserRole = "student" | "teacher";

export interface AuthUser {
  username: string;
  role: UserRole;
  displayName: string;
}

interface AuthState {
  user: AuthUser | null;
  login: (username: string, password: string, role: UserRole) => boolean;
  logout: () => void;
}

const CREDENTIALS: Record<UserRole, { username: string; password: string; displayName: string }> = {
  student: { username: "student", password: "student123", displayName: "Student" },
  teacher: { username: "teacher", password: "teacher123", displayName: "Teacher" },
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (username, password, role) => {
        const cred = CREDENTIALS[role];
        if (username === cred.username && password === cred.password) {
          set({
            user: { username, role, displayName: cred.displayName },
          });
          return true;
        }
        return false;
      },
      logout: () => set({ user: null }),
    }),
    { name: "intelliclassroom-auth" }
  )
);
