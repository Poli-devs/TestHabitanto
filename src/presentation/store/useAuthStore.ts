import { create } from "zustand";

export interface User {
  id: number;
  username: string;
  email: string;
}

interface AuthState {
  user: User | null;
}

// Creamos un usuario maquetado. En FakeStore API, el usuario 1 existe,
// lo cual nos servirá para cuando implementemos los carritos.
export const useAuthStore = create<AuthState>(() => ({
  user: {
    id: 1,
    username: "john_d",
    email: "john@gmail.com",
  },
}));
