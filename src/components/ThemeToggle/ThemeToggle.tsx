import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "../Icons/Icons";
import "./ThemeToggle.css";

type Theme = "light" | "dark";

// Também lido por public/theme-init.js, que aplica o tema salvo antes da
// primeira pintura para o modo escuro não piscar claro.
const THEME_PREFERENCE_KEY = "advocacia.theme";

function readTheme(): Theme {
  if (document.documentElement.dataset.theme === "dark") return "dark";
  try {
    return localStorage.getItem(THEME_PREFERENCE_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>(readTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#07120f" : "#e7e5e0");
    try {
      localStorage.setItem(THEME_PREFERENCE_KEY, theme);
    } catch {
      /* armazenamento indisponível: o tema vale só para esta sessão */
    }
  }, [theme]);

  const label = theme === "dark" ? "Mudar para o modo claro" : "Mudar para o modo escuro";

  return (
    <button
      type="button"
      className={`theme-toggle ${className}`.trim()}
      aria-label={label}
      title={label}
      onClick={() => setTheme((value) => (value === "dark" ? "light" : "dark"))}
    >
      {theme === "dark" ? <SunIcon size={20} /> : <MoonIcon size={20} />}
    </button>
  );
}
