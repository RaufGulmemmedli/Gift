import { getTemplateById } from "@/lib/templates";

export type LayoutId =
  | "classic"
  | "minimal-clean"
  | "premium-luxury"
  | "premium-cinema"
  | "premium-magazine"
  | "premium-noir"
  | "kdrama-dream"
  | "vintage-paper"
  | "dark-glass"
  | "travel-postcard"
  | "birthday-cake"
  | "romantic-soft";

export interface LayoutMeta {
  id: LayoutId;
  name: string;
  description: string;
  tier: "free" | "premium";
}

export const LAYOUTS: Record<LayoutId, LayoutMeta> = {
  classic: {
    id: "classic",
    name: "Klassik",
    description: "Mərkəzləşdirilmiş, romantik axın",
    tier: "free",
  },
  "romantic-soft": {
    id: "romantic-soft",
    name: "Romantik Yumşaq",
    description: "Yuvarlaq kartlar, çəhrayı gradient",
    tier: "free",
  },
  "minimal-clean": {
    id: "minimal-clean",
    name: "Minimal",
    description: "Geniş boşluq, sadə tipografiya",
    tier: "free",
  },
  "premium-luxury": {
    id: "premium-luxury",
    name: "Premium Lüks",
    description: "Qızıl çərçivələr, tünd fon, debli hiss",
    tier: "premium",
  },
  "premium-cinema": {
    id: "premium-cinema",
    name: "Premium Kino",
    description: "Tam ekran örtük, kinematik keçidlər",
    tier: "premium",
  },
  "premium-magazine": {
    id: "premium-magazine",
    name: "Premium Jurnal",
    description: "Redaksiya üslubu, asimmetrik qalereya",
    tier: "premium",
  },
  "premium-noir": {
    id: "premium-noir",
    name: "Premium Noir",
    description: "Qara-ağ, kontrast, dramatik",
    tier: "premium",
  },
  "kdrama-dream": {
    id: "kdrama-dream",
    name: "K-Drama",
    description: "Pastel bubble, ürək detalları",
    tier: "free",
  },
  "vintage-paper": {
    id: "vintage-paper",
    name: "Vintage",
    description: "Kağız tekstura, sepia foto",
    tier: "free",
  },
  "dark-glass": {
    id: "dark-glass",
    name: "Dark Glass",
    description: "Şüşə effektli kartlar",
    tier: "free",
  },
  "travel-postcard": {
    id: "travel-postcard",
    name: "Travel Poçt Kartı",
    description: "Vintage səyahət, polaroid və marşrut xəritəsi",
    tier: "free",
  },
  "birthday-cake": {
    id: "birthday-cake",
    name: "Ad Günü Tort",
    description: "Şən tort, şarlar, konfeti və qızıl ton",
    tier: "free",
  },
};

export function getLayoutFromTemplateId(templateId: string): LayoutId {
  const t = getTemplateById(templateId);
  if (t?.layout) return t.layout;
  if (templateId === "premium-1") return "premium-luxury";
  if (templateId.includes("premium-cinema")) return "premium-cinema";
  if (templateId.includes("premium-magazine")) return "premium-magazine";
  if (templateId.includes("premium-noir")) return "premium-noir";
  if (templateId.includes("premium-luxury")) return "premium-luxury";
  if (templateId.includes("premium")) return "premium-luxury";
  if (templateId.includes("minimal")) return "minimal-clean";
  if (templateId.includes("kdrama")) return "kdrama-dream";
  if (templateId.includes("vintage")) return "vintage-paper";
  if (templateId.includes("travel")) return "travel-postcard";
  if (templateId.includes("birthday")) return "birthday-cake";
  if (templateId.includes("dark")) return "dark-glass";
  if (templateId.includes("romantic")) return "romantic-soft";
  return "classic";
}
