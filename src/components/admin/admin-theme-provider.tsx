"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
  useCallback,
} from "react";
import {
  ADMIN_DEFAULT_THEME,
  ADMIN_THEME_STORAGE_KEY,
  themeToCssVars,
  type AdminTheme,
} from "@/lib/admin-theme";

interface Ctx {
  theme: AdminTheme;
  setTheme: (t: AdminTheme) => void;
  resetTheme: () => void;
}

const AdminThemeContext = createContext<Ctx | null>(null);

export function useAdminTheme() {
  const ctx = useContext(AdminThemeContext);
  if (!ctx) {
    throw new Error("useAdminTheme must be used inside AdminThemeProvider");
  }
  return ctx;
}

export function AdminThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<AdminTheme>(ADMIN_DEFAULT_THEME);
  const [mounted, setMounted] = useState(false);

  // Load từ localStorage sau khi mount (tránh hydration mismatch)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(ADMIN_THEME_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as AdminTheme;
        setThemeState({ ...ADMIN_DEFAULT_THEME, ...parsed });
      }
    } catch {
      // ignore
    }
    setMounted(true);
  }, []);

  const setTheme = useCallback((t: AdminTheme) => {
    setThemeState(t);
    try {
      localStorage.setItem(ADMIN_THEME_STORAGE_KEY, JSON.stringify(t));
    } catch {
      // ignore quota errors
    }
  }, []);

  const resetTheme = useCallback(() => {
    setThemeState(ADMIN_DEFAULT_THEME);
    try {
      localStorage.removeItem(ADMIN_THEME_STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const ctx = useMemo<Ctx>(
    () => ({ theme, setTheme, resetTheme }),
    [theme, setTheme, resetTheme]
  );

  const style = themeToCssVars(theme);

  return (
    <AdminThemeContext.Provider value={ctx}>
      <div
        data-admin-theme={theme.mode}
        data-mounted={mounted}
        style={style}
        className="admin-scope min-h-screen"
      >
        {children}
      </div>
    </AdminThemeContext.Provider>
  );
}
