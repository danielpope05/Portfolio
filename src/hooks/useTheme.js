import { useEffect, useState } from "react";

// Follows the OS theme by default; the toggle overrides it and is remembered.
export default function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("theme"); } catch { return null; }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme) {
      root.dataset.theme = theme;
      try { localStorage.setItem("theme", theme); } catch { /* storage unavailable */ }
    }
  }, [theme]);

  return () =>
    setTheme((t) => {
      const cur = t || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
      return cur === "dark" ? "light" : "dark";
    });
}
