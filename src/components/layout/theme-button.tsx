"use client";

import { Moon, Sun } from "lucide-react";

function toggleTheme() {
  const { dataset } = document.documentElement;
  const theme = dataset.theme === "light" ? "dark" : "light";
  dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage is blocked: the choice lasts until the page is left.
  }
}

/** The icon shows the mode that a click turns on. CSS picks it, so it is right before JavaScript runs. */
export function ThemeButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
      className="inline-flex min-h-11 min-w-11 items-center justify-center text-muted transition-colors hover:text-accent"
    >
      <Sun aria-hidden="true" className="size-5 light:hidden" />
      <Moon aria-hidden="true" className="hidden size-5 light:block" />
    </button>
  );
}
