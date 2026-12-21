"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "light");
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
    setTheme(next);
  };
  return (
    <button className="theme-toggle" onClick={toggle} aria-label="تبديل الوضع الليلي والنهاري" title={theme === "dark" ? "الوضع النهاري ☀️" : "الوضع الليلي 🌙"}>
      <span className={`tt-knob ${theme === "dark" ? "dark" : ""}`}>{theme === "dark" ? "🌙" : "☀️"}</span>
      <span className="tt-label">{theme === "dark" ? "ليلي" : "نهاري"}</span>
    </button>
  );
}
