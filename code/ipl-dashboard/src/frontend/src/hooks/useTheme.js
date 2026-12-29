import { useEffect, useState } from "react";

const key = "ipl-mojj-theme";

function savedTheme() {
  try {
    const value = localStorage.getItem(key);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(() => savedTheme() ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => { if (!savedTheme()) setTheme(media.matches ? "dark" : "light"); };
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    try { localStorage.setItem(key, next); } catch { /* Storage may be unavailable. */ }
    setTheme(next);
  }

  return { theme, toggleTheme };
}
