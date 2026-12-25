import { createContext, type ReactNode, use, useEffect, useState } from "react";

type Theme = "dark" | "light" | "system";
type ThemeState = {
  /** What the user picked. */
  theme: Theme;
  /** What is on screen, with "system" resolved. */
  resolvedTheme: "dark" | "light";
  setTheme: (theme: Theme) => void;
};

// index.html reads the same key and default before first paint.
const STORAGE_KEY = "theme";
const DEFAULT_THEME: Theme = "dark";

const ThemeContext = createContext<ThemeState | null>(null);

const readTheme = (): Theme => {
  try {
    return (localStorage.getItem(STORAGE_KEY) as Theme) ?? DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState(readTheme);
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  const systemTheme = systemDark ? "dark" : "light";
  const resolvedTheme = theme === "system" ? systemTheme : theme;

  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setSystemDark(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const { classList } = document.documentElement;
    classList.remove("light", "dark");
    classList.add(resolvedTheme);
  }, [resolvedTheme]);

  const saveTheme = (next: Theme) => {
    setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage is blocked. The choice lasts until the tab closes.
    }
  };

  return (
    <ThemeContext value={{ theme, resolvedTheme, setTheme: saveTheme }}>
      {children}
    </ThemeContext>
  );
};

export const useTheme = (): ThemeState => {
  const context = use(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
