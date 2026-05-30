// store/authStore.ts
import { create } from "zustand";
import type { User } from "../types";
import logout from "../api/logout";

interface AuthState {
  user: User | null;
  isAuthChecked: boolean;
  setUser: (data: User ) => void;
  logout: () => void;
  setAuthChecked: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
   isAuthChecked: false,

  setUser:({name,role})=>{
       set({ user: {name,role} });

  },

  logout: () => {
    logout()
    .then(()=>set({ user: null }))
    .finally(()=>set({ isAuthChecked: false }));
    
  },
  setAuthChecked: () => set({ isAuthChecked: true }),
}));