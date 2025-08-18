import { create } from "zustand";

type Mode = {
  light: "light";
  dark: "dark";
}
type State = {
  mode: Mode["light"] | Mode["dark"],
  toggle: () => void;
}

export const useThemeStore = create<State>((set, get) => ({
  mode: "light",
  toggle: () => set({ mode: get().mode === "light" ? "dark" : "light" }),
}));
