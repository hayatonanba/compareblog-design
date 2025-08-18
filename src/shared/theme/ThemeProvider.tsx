"use client";

import React, { useEffect } from "react";
import { useThemeStore } from "./store";

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const mode = useThemeStore((s) => s.mode);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", mode === "dark");
  }, [mode]);

  return <>{children}</>;
}
