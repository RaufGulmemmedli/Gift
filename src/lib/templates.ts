import { TemplateStructure } from "@/types";
import type { ThemeId } from "@/lib/themes";
import type { LayoutId } from "@/lib/layouts";

export type AppTemplate = TemplateStructure & {
  theme: ThemeId;
  layout: LayoutId;
};

export const TEMPLATES: AppTemplate[] = [
  {
    id: "romantic-1",
    name: "Romantik Xəyal",
    category: "romantic",
    theme: "romantic",
    layout: "romantic-soft",
    blocks: [
      { id: "cover", type: "title", label: "Örtük", editable: true },
      { id: "counter", type: "counter", label: "Sayğac", editable: true },
      { id: "letter", type: "letter", label: "Məktub", editable: true },
      { id: "gallery", type: "gallery", label: "Qalereya", editable: true },
    ],
  },
  {
    id: "minimal-1",
    name: "Minimal Ən Xalis",
    category: "minimal",
    theme: "minimal",
    layout: "minimal-clean",
    blocks: [
      { id: "cover", type: "title", label: "Örtük", editable: true },
      { id: "gallery", type: "gallery", label: "Fotolar", editable: true },
      { id: "letter", type: "letter", label: "Mesaj", editable: true },
    ],
  },
  {
    id: "premium-luxury",
    name: "Premium Lüks",
    category: "premium",
    theme: "premium",
    layout: "premium-luxury",
    blocks: [
      { id: "cover", type: "title", label: "Örtük", editable: true },
      { id: "gallery", type: "gallery", label: "Qalereya", editable: true },
      { id: "timeline", type: "timeline", label: "Xatirələr", editable: true },
      { id: "letter", type: "letter", label: "Məktub", editable: true },
    ],
  },
  {
    id: "premium-cinema",
    name: "Premium Kino",
    category: "premium",
    theme: "premium",
    layout: "premium-cinema",
    blocks: [
      { id: "cover", type: "title", label: "Örtük", editable: true },
      { id: "video", type: "video", label: "Video", editable: true },
      { id: "letter", type: "letter", label: "Məktub", editable: true },
      { id: "gallery", type: "gallery", label: "Qalereya", editable: true },
    ],
  },
  {
    id: "premium-magazine",
    name: "Premium Jurnal",
    category: "premium",
    theme: "premium",
    layout: "premium-magazine",
    blocks: [
      { id: "cover", type: "title", label: "Örtük", editable: true },
      { id: "letter", type: "letter", label: "Məktub", editable: true },
      { id: "gallery", type: "gallery", label: "Qalereya", editable: true },
      { id: "timeline", type: "timeline", label: "Xatirələr", editable: true },
    ],
  },
  {
    id: "premium-noir",
    name: "Premium Noir",
    category: "premium",
    theme: "dark",
    layout: "premium-noir",
    blocks: [
      { id: "cover", type: "title", label: "Örtük", editable: true },
      { id: "timeline", type: "timeline", label: "Xatirələr", editable: true },
      { id: "letter", type: "letter", label: "Məktub", editable: true },
      { id: "gallery", type: "gallery", label: "Qalereya", editable: true },
    ],
  },
  {
    id: "kdrama-1",
    name: "K-Drama Romantikası",
    category: "kdrama",
    theme: "kdrama",
    layout: "kdrama-dream",
    blocks: [
      { id: "cover", type: "title", label: "Örtük", editable: true },
      { id: "gallery", type: "gallery", label: "Anlar", editable: true },
      { id: "letter", type: "letter", label: "Məktub", editable: true },
    ],
  },
  {
    id: "vintage-1",
    name: "Vintage Qədim",
    category: "vintage",
    theme: "vintage",
    layout: "vintage-paper",
    blocks: [
      { id: "cover", type: "title", label: "Örtük", editable: true },
      { id: "letter", type: "letter", label: "Məktub", editable: true },
      { id: "gallery", type: "gallery", label: "Xatirələr", editable: true },
    ],
  },
  {
    id: "dark-1",
    name: "Dark Elegant",
    category: "dark-elegant",
    theme: "dark",
    layout: "dark-glass",
    blocks: [
      { id: "cover", type: "title", label: "Örtük", editable: true },
      { id: "timeline", type: "timeline", label: "Xatirələr", editable: true },
      { id: "map", type: "map", label: "Xəritə", editable: true },
    ],
  },
  {
    id: "travel-1",
    name: "Travel Macəra",
    category: "travel",
    theme: "travel",
    layout: "travel-postcard",
    blocks: [
      { id: "cover", type: "title", label: "Örtük", editable: true },
      { id: "counter", type: "counter", label: "Sayğac", editable: true },
      { id: "letter", type: "letter", label: "Məktub", editable: true },
      { id: "gallery", type: "gallery", label: "Səyahət", editable: true },
      { id: "timeline", type: "timeline", label: "Mərhələlər", editable: true },
      { id: "map", type: "map", label: "Xəritə", editable: true },
    ],
  },
  {
    id: "birthday-1",
    name: "Ad Günü",
    category: "birthday",
    theme: "birthday",
    layout: "birthday-cake",
    blocks: [
      { id: "cover", type: "title", label: "Örtük", editable: true },
      { id: "counter", type: "counter", label: "Tort & Sayğac", editable: true },
      { id: "gallery", type: "gallery", label: "Anlar", editable: true },
      { id: "letter", type: "letter", label: "Təbrik", editable: true },
      { id: "timeline", type: "timeline", label: "Mərhələlər", editable: true },
    ],
  },
  {
    id: "classic-1",
    name: "Klassik Sevgi",
    category: "romantic",
    theme: "romantic",
    layout: "classic",
    blocks: [
      { id: "cover", type: "title", label: "Örtük", editable: true },
      { id: "counter", type: "counter", label: "Sayğac", editable: true },
      { id: "letter", type: "letter", label: "Məktub", editable: true },
      { id: "timeline", type: "timeline", label: "Xatirə", editable: true },
    ],
  },
];

export function getTemplateById(id: string) {
  return TEMPLATES.find((t) => t.id === id);
}

export function getTemplatesByCategory(
  category: TemplateStructure["category"]
) {
  return TEMPLATES.filter((t) => t.category === category);
}

export function getPremiumTemplates() {
  return TEMPLATES.filter((t) => t.category === "premium");
}
