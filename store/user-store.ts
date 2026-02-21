'use client';

import { create } from 'zustand';

type UserState = {
  isLoggedIn: boolean;
  setLoggedIn: (value: boolean) => void;
};

export const useUserStore = create<UserState>((set) => ({
  isLoggedIn: false,
  setLoggedIn: (value) => set({ isLoggedIn: value })
}));
