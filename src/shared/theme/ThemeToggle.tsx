"use client";

import Button from "@/shared/ui/Button";
import { useThemeStore } from "./store";

export default function ThemeToggle() {
  const { mode, toggle } = useThemeStore();
  return (
    <Button variant="ghost" onClick={toggle} aria-label="Toggle theme">
      {mode === "dark" ? "🌙 Dark" : "☀️ Light"}
    </Button>
  );
}
