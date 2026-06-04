export type ThemeId =
  | "romantic"
  | "minimal"
  | "premium"
  | "vintage"
  | "anime"
  | "travel"
  | "birthday"
  | "engagement"
  | "wedding"
  | "kdrama"
  | "dark";

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  bg: string;
  fg: string;
  muted: string;
  accent: string;
  soft: string;
  preview: string;
}

export const THEMES: Record<ThemeId, ThemeConfig> = {
  romantic: {
    id: "romantic",
    name: "Romantik",
    bg: "#fff5f7",
    fg: "#3f1d2e",
    muted: "#9b6a7d",
    accent: "#e11d48",
    soft: "#ffe4e6",
    preview: "linear-gradient(135deg,#fff5f7,#ffe4e6)",
  },
  minimal: {
    id: "minimal",
    name: "Minimal",
    bg: "#ffffff",
    fg: "#1f2937",
    muted: "#9ca3af",
    accent: "#111827",
    soft: "#f3f4f6",
    preview: "linear-gradient(135deg,#fff,#f3f4f6)",
  },
  premium: {
    id: "premium",
    name: "Premium",
    bg: "#0f0a08",
    fg: "#f5e6d3",
    muted: "#c4a574",
    accent: "#d4af37",
    soft: "#1a1410",
    preview: "linear-gradient(135deg,#0f0a08,#1a1410)",
  },
  vintage: {
    id: "vintage",
    name: "Vintage",
    bg: "#f4ead5",
    fg: "#4a3728",
    muted: "#8b7355",
    accent: "#8b4513",
    soft: "#e8dcc4",
    preview: "linear-gradient(135deg,#f4ead5,#e8dcc4)",
  },
  anime: {
    id: "anime",
    name: "Anime",
    bg: "#fef3ff",
    fg: "#4c1d95",
    muted: "#a78bfa",
    accent: "#ec4899",
    soft: "#ede9fe",
    preview: "linear-gradient(135deg,#fef3ff,#ede9fe)",
  },
  travel: {
    id: "travel",
    name: "Travel",
    bg: "#ecfdf5",
    fg: "#064e3b",
    muted: "#6b9080",
    accent: "#059669",
    soft: "#d1fae5",
    preview: "linear-gradient(135deg,#ecfdf5,#d1fae5)",
  },
  birthday: {
    id: "birthday",
    name: "Ad Günü",
    bg: "#fffbeb",
    fg: "#78350f",
    muted: "#d97706",
    accent: "#f59e0b",
    soft: "#fef3c7",
    preview: "linear-gradient(135deg,#fffbeb,#fef3c7)",
  },
  engagement: {
    id: "engagement",
    name: "Nişan",
    bg: "#fdf2f8",
    fg: "#831843",
    muted: "#db2777",
    accent: "#be185d",
    soft: "#fce7f3",
    preview: "linear-gradient(135deg,#fdf2f8,#fce7f3)",
  },
  wedding: {
    id: "wedding",
    name: "Toy",
    bg: "#fafafa",
    fg: "#1c1917",
    muted: "#a8a29e",
    accent: "#78716c",
    soft: "#f5f5f4",
    preview: "linear-gradient(135deg,#fafafa,#f5f5f4)",
  },
  kdrama: {
    id: "kdrama",
    name: "K-Drama",
    bg: "#fff0f5",
    fg: "#4a2c3a",
    muted: "#c98aa5",
    accent: "#ff6f9c",
    soft: "#ffe1ec",
    preview: "linear-gradient(135deg,#fff0f5,#ffe1ec)",
  },
  dark: {
    id: "dark",
    name: "Dark Elegant",
    bg: "#100c14",
    fg: "#f3e9d2",
    muted: "#b9a98a",
    accent: "#d4af37",
    soft: "#1d1822",
    preview: "linear-gradient(135deg,#100c14,#1d1822)",
  },
};

export interface CustomColors {
  bg?: string;
  fg?: string;
  muted?: string;
  accent?: string;
  soft?: string;
}

export function resolveColors(
  themeId: ThemeId,
  custom?: CustomColors | null
): ThemeConfig {
  const base = THEMES[themeId] || THEMES.romantic;
  if (!custom) return base;
  return {
    ...base,
    bg: custom.bg || base.bg,
    fg: custom.fg || base.fg,
    muted: custom.muted || base.muted,
    accent: custom.accent || base.accent,
    soft: custom.soft || base.soft,
  };
}

export function themeStyle(
  themeId: ThemeId,
  custom?: CustomColors | null
): Record<string, string> {
  const t = resolveColors(themeId, custom);
  return {
    background: t.bg,
    color: t.fg,
    ["--t-bg" as string]: t.bg,
    ["--t-fg" as string]: t.fg,
    ["--t-muted" as string]: t.muted,
    ["--t-accent" as string]: t.accent,
    ["--t-soft" as string]: t.soft,
  };
}
