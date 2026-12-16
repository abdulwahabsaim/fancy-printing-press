"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

/** Switches between the light and dark theme; the first visit follows the device. */
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const dark = mounted && resolvedTheme === "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Light theme" : "Dark theme"}
      className="grid h-11 w-11 place-items-center rounded-pill text-sub transition-colors hover:bg-grey hover:text-ink"
    >
      {/* Both icons render; the theme class picks one, so nothing flashes before hydration. */}
      <Sun className="hidden h-[1.125rem] w-[1.125rem] dark:block" />
      <Moon className="h-[1.125rem] w-[1.125rem] dark:hidden" />
    </button>
  );
}
