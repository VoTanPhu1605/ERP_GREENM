// Admin Console — Theme configuration
// User có thể tùy chỉnh ở /admin/appearance, lưu vào localStorage

export interface AdminTheme {
  // Topbar — red strip phía trên (ADMIN MODE indicator)
  topbarFrom: string;
  topbarTo: string;
  topbarText: string;

  // Sidebar
  sidebarBg: string;
  sidebarBorder: string;

  // Background nội dung
  contentBg: string;
  contentSurface: string;

  // Accent — màu primary cho admin (mặc định: Greenmark green)
  accent: string;
  accentDeep: string;

  // Brand text/banner
  brandFrom: string;
  brandTo: string;

  // Mode: light hay dark
  mode: "light" | "dark";
}

// ============== Greenmark default ==============
export const ADMIN_DEFAULT_THEME: AdminTheme = {
  // Topbar đỏ thẫm — luôn đỏ để phân biệt "ADMIN MODE"
  topbarFrom: "#991B1B",
  topbarTo: "#7F1D1D",
  topbarText: "#FFFFFF",

  // Sidebar trắng kem nhạt — đồng bộ Greenmark
  sidebarBg: "#FAFBF9",
  sidebarBorder: "#E5E7DF",

  // Content xám nhạt
  contentBg: "#F8FAF7",
  contentSurface: "#FFFFFF",

  // Accent xanh Greenmark
  accent: "#16A34A",
  accentDeep: "#15803D",

  // Brand gradient: red → gold (admin identity)
  brandFrom: "#DC2626",
  brandTo: "#D97706",

  mode: "light",
};

// ============== Preset palettes ==============
export const ADMIN_PRESETS: Record<string, { name: string; theme: AdminTheme }> = {
  greenmark: {
    name: "Greenmark (mặc định)",
    theme: ADMIN_DEFAULT_THEME,
  },
  midnight: {
    name: "Midnight Control",
    theme: {
      topbarFrom: "#1E1B4B",
      topbarTo: "#312E81",
      topbarText: "#FFFFFF",
      sidebarBg: "#0F172A",
      sidebarBorder: "#1E293B",
      contentBg: "#020617",
      contentSurface: "#0F172A",
      accent: "#818CF8",
      accentDeep: "#6366F1",
      brandFrom: "#A78BFA",
      brandTo: "#F472B6",
      mode: "dark",
    },
  },
  forestNight: {
    name: "Forest Night",
    theme: {
      topbarFrom: "#14532D",
      topbarTo: "#052E16",
      topbarText: "#BBF7D0",
      sidebarBg: "#0A1F14",
      sidebarBorder: "#14532D",
      contentBg: "#050F0A",
      contentSurface: "#0F2419",
      accent: "#22C55E",
      accentDeep: "#16A34A",
      brandFrom: "#34D399",
      brandTo: "#FCD34D",
      mode: "dark",
    },
  },
  sandstone: {
    name: "Sandstone Light",
    theme: {
      topbarFrom: "#B45309",
      topbarTo: "#92400E",
      topbarText: "#FFFFFF",
      sidebarBg: "#FFFBEB",
      sidebarBorder: "#FDE68A",
      contentBg: "#FEFCE8",
      contentSurface: "#FFFFFF",
      accent: "#CA8A04",
      accentDeep: "#A16207",
      brandFrom: "#D97706",
      brandTo: "#DC2626",
      mode: "light",
    },
  },
  steel: {
    name: "Steel Blue",
    theme: {
      topbarFrom: "#1E3A8A",
      topbarTo: "#1E40AF",
      topbarText: "#FFFFFF",
      sidebarBg: "#F8FAFC",
      sidebarBorder: "#E2E8F0",
      contentBg: "#F1F5F9",
      contentSurface: "#FFFFFF",
      accent: "#2563EB",
      accentDeep: "#1D4ED8",
      brandFrom: "#3B82F6",
      brandTo: "#0EA5E9",
      mode: "light",
    },
  },
};

export const ADMIN_THEME_STORAGE_KEY = "greenmark-admin-theme";

// ============== CSS variable mapper ==============
export function themeToCssVars(t: AdminTheme): React.CSSProperties {
  return {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ...(({
      "--admin-topbar-from": t.topbarFrom,
      "--admin-topbar-to": t.topbarTo,
      "--admin-topbar-text": t.topbarText,
      "--admin-sidebar-bg": t.sidebarBg,
      "--admin-sidebar-border": t.sidebarBorder,
      "--admin-content-bg": t.contentBg,
      "--admin-content-surface": t.contentSurface,
      "--admin-accent": t.accent,
      "--admin-accent-deep": t.accentDeep,
      "--admin-brand-from": t.brandFrom,
      "--admin-brand-to": t.brandTo,
      colorScheme: t.mode,
    } as unknown) as React.CSSProperties),
  };
}
