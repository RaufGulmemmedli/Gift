import { TemplateStructure, TemplateBlock } from "@/types";
import type { ThemeId } from "@/lib/themes";
import type { LayoutId } from "@/lib/layouts";
import type { CategoryId } from "@/lib/categories";

export type AppTemplate = TemplateStructure & {
  theme: ThemeId;
  layout: LayoutId;
  /** Landing kateqoriyası (sevgi, ad günü, ...) */
  group: CategoryId;
};

const LOVE_BLOCKS: TemplateStructure["blocks"] = [
  { id: "cover", type: "title", label: "Örtük", editable: true },
  { id: "letter", type: "letter", label: "Məktub", editable: true },
  { id: "gallery", type: "gallery", label: "Qalereya", editable: true },
];

const BLK_META: Record<string, { type: TemplateBlock["type"]; label: string }> = {
  cover: { type: "title", label: "Örtük" },
  counter: { type: "counter", label: "Sayğac" },
  letter: { type: "letter", label: "Mətn" },
  gallery: { type: "gallery", label: "Qalereya" },
  video: { type: "video", label: "Video / Musiqi" },
  timeline: { type: "timeline", label: "Zaman xətti" },
  map: { type: "map", label: "Xəritə / Məkan" },
  final: { type: "text", label: "Son mesaj" },
};

/** Section id-lərindən TemplateBlock siyahısı qurur */
function blk(...ids: string[]): TemplateBlock[] {
  return ids.map((id) => ({
    id,
    type: BLK_META[id]?.type ?? "text",
    label: BLK_META[id]?.label ?? id,
    editable: true,
  }));
}

export const TEMPLATES: AppTemplate[] = [
  /* ====================== SEVGI & MÜNASİBƏT ====================== */
  {
    id: "love-minimal-heart",
    name: "Minimal Ürək",
    category: "minimal",
    group: "love",
    theme: "love-rose",
    layout: "minimal-heart",
    blocks: [
      { id: "cover", type: "title", label: "Örtük", editable: true },
      { id: "letter", type: "letter", label: "Mesaj", editable: true },
      { id: "gallery", type: "gallery", label: "Foto", editable: true },
      { id: "counter", type: "counter", label: "Sayğac", editable: true },
    ],
  },
  {
    id: "love-dark-elegant",
    name: "Dark Elegant",
    category: "dark-elegant",
    group: "love",
    theme: "dark",
    layout: "dark-elegant",
    blocks: [
      { id: "cover", type: "title", label: "Örtük", editable: true },
      { id: "letter", type: "letter", label: "Məktub", editable: true },
      { id: "counter", type: "counter", label: "Sayğac", editable: true },
      { id: "gallery", type: "gallery", label: "Qalereya", editable: true },
    ],
  },
  {
    id: "love-kdrama",
    name: "K-Drama Romantikası",
    category: "kdrama",
    group: "love",
    theme: "kdrama",
    layout: "kdrama-cinematic",
    blocks: [
      { id: "cover", type: "title", label: "Örtük", editable: true },
      { id: "letter", type: "letter", label: "Epizod", editable: true },
      { id: "gallery", type: "gallery", label: "Kadrlar", editable: true },
      { id: "timeline", type: "timeline", label: "Səhnələr", editable: true },
      { id: "video", type: "video", label: "OST", editable: true },
    ],
  },
  {
    id: "love-polaroid",
    name: "Polaroid Sevgi",
    category: "romantic",
    group: "love",
    theme: "love-plum",
    layout: "polaroid-wall",
    blocks: [
      { id: "cover", type: "title", label: "Örtük", editable: true },
      { id: "gallery", type: "gallery", label: "Foto divarı", editable: true },
      { id: "letter", type: "letter", label: "Qeyd", editable: true },
      { id: "counter", type: "counter", label: "Sayğac", editable: true },
    ],
  },
  {
    id: "love-journal",
    name: "Sevgi Jurnalı",
    category: "premium",
    group: "love",
    theme: "premium",
    layout: "premium-journal",
    blocks: [
      { id: "cover", type: "title", label: "Üz qabığı", editable: true },
      { id: "letter", type: "letter", label: "Baş məqalə", editable: true },
      { id: "counter", type: "counter", label: "Rəqəmlərlə", editable: true },
      { id: "gallery", type: "gallery", label: "Foto esse", editable: true },
    ],
  },
  {
    id: "love-travel",
    name: "Travel Macəra",
    category: "travel",
    group: "love",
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

  /* ====================== KÖHNƏ ŞABLONLAR (kateqoriyalara bölünmüş) ====================== */
  {
    id: "romantic-1",
    name: "Romantik Xəyal",
    category: "romantic",
    group: "love",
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
    group: "love",
    theme: "minimal",
    layout: "minimal-clean",
    blocks: LOVE_BLOCKS,
  },
  {
    id: "premium-luxury",
    name: "Premium Lüks",
    category: "premium",
    group: "love",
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
    group: "love",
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
    group: "love",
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
    group: "love",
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
    name: "K-Drama Romantikası (Klassik)",
    category: "kdrama",
    group: "love",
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
    group: "love",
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
    name: "Dark Elegant (Şüşə)",
    category: "dark-elegant",
    group: "love",
    theme: "dark",
    layout: "dark-glass",
    blocks: [
      { id: "cover", type: "title", label: "Örtük", editable: true },
      { id: "timeline", type: "timeline", label: "Xatirələr", editable: true },
      { id: "map", type: "map", label: "Xəritə", editable: true },
    ],
  },
  {
    id: "classic-1",
    name: "Klassik Sevgi",
    category: "romantic",
    group: "love",
    theme: "romantic",
    layout: "classic",
    blocks: [
      { id: "cover", type: "title", label: "Örtük", editable: true },
      { id: "counter", type: "counter", label: "Sayğac", editable: true },
      { id: "letter", type: "letter", label: "Məktub", editable: true },
      { id: "timeline", type: "timeline", label: "Xatirə", editable: true },
    ],
  },

  /* ====================== TRAVEL ====================== */
  {
    id: "travel-1",
    name: "Travel Macəra",
    category: "travel",
    group: "travel",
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

  /* ====================== DOĞUM & AD GÜNÜ ====================== */
  {
    id: "birthday-1",
    name: "Ad Günü (Tort)",
    category: "birthday",
    group: "birthday",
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
    id: "bd-balloons",
    name: "Ad Günü Şarlar",
    category: "birthday",
    group: "birthday",
    theme: "birthday",
    layout: "bd-balloons",
    blocks: blk("cover", "counter", "letter", "gallery", "final"),
  },
  {
    id: "bd-announce",
    name: "Doğum Elanı",
    category: "romantic",
    group: "birthday",
    theme: "romantic",
    layout: "bd-announce",
    blocks: blk("cover", "gallery", "counter", "letter", "final"),
  },
  {
    id: "bd-jubilee",
    name: "Qızıl Yubiley",
    category: "premium",
    group: "birthday",
    theme: "premium",
    layout: "bd-jubilee",
    blocks: blk("cover", "timeline", "letter", "gallery", "final"),
  },
  {
    id: "bd-neon",
    name: "Sürpriz Neon",
    category: "dark-elegant",
    group: "birthday",
    theme: "dark",
    layout: "bd-neon",
    blocks: blk("cover", "letter", "counter", "gallery", "video", "final"),
  },
  {
    id: "bd-kids",
    name: "Uşaq Ad Günü",
    category: "birthday",
    group: "birthday",
    theme: "birthday",
    layout: "bd-kids",
    blocks: blk("cover", "letter", "map", "gallery", "final"),
  },

  /* ====================== KÖRPƏ & AİLƏ ====================== */
  {
    id: "baby-expecting",
    name: "Gözləyirik",
    category: "minimal",
    group: "baby",
    theme: "minimal",
    layout: "baby-expecting",
    blocks: blk("cover", "counter", "gallery", "letter", "final"),
  },
  {
    id: "baby-gender",
    name: "Gender Reveal",
    category: "romantic",
    group: "baby",
    theme: "romantic",
    layout: "baby-gender",
    blocks: blk("cover", "letter", "counter", "final"),
  },
  {
    id: "baby-album",
    name: "Körpə Albomu",
    category: "minimal",
    group: "baby",
    theme: "minimal",
    layout: "baby-album",
    blocks: blk("cover", "gallery", "counter", "timeline", "final"),
  },
  {
    id: "baby-parents",
    name: "Ana & Ata",
    category: "romantic",
    group: "baby",
    theme: "romantic",
    layout: "baby-parents",
    blocks: blk("cover", "letter", "gallery", "final"),
  },
  {
    id: "baby-tree",
    name: "Ailə Şəcərəsi",
    category: "vintage",
    group: "baby",
    theme: "vintage",
    layout: "baby-tree",
    blocks: blk("cover", "gallery", "letter", "counter", "final"),
  },

  /* ====================== TOY & NİŞAN ====================== */
  {
    id: "wed-savedate",
    name: "Save the Date",
    category: "wedding",
    group: "wedding",
    theme: "wedding",
    layout: "wed-savedate",
    blocks: blk("cover", "gallery", "letter", "counter", "final"),
  },
  {
    id: "wed-classic",
    name: "Klassik Dəvətnamə",
    category: "wedding",
    group: "wedding",
    theme: "wedding",
    layout: "wed-classic",
    blocks: blk("cover", "counter", "timeline", "map", "gallery", "video", "final"),
  },
  {
    id: "wed-minimal",
    name: "Modern Minimal",
    category: "minimal",
    group: "wedding",
    theme: "minimal",
    layout: "wed-minimal",
    blocks: blk("cover", "counter", "letter", "gallery", "map", "video", "final"),
  },
  {
    id: "wed-botanical",
    name: "Botanika",
    category: "travel",
    group: "wedding",
    theme: "travel",
    layout: "wed-botanical",
    blocks: blk("cover", "letter", "counter", "map", "gallery", "final"),
  },
  {
    id: "wed-royal",
    name: "Royal Mərmər",
    category: "premium",
    group: "wedding",
    theme: "premium",
    layout: "wed-royal",
    blocks: blk("cover", "counter", "timeline", "map", "gallery", "final"),
  },
  {
    id: "wed-engagement",
    name: "Nişan",
    category: "engagement",
    group: "wedding",
    theme: "engagement",
    layout: "wed-engagement",
    blocks: blk("cover", "counter", "letter", "map", "gallery", "video", "final"),
  },
  {
    id: "wed-rsvp",
    name: "RSVP & Proqram",
    category: "wedding",
    group: "wedding",
    theme: "wedding",
    layout: "wed-rsvp",
    blocks: blk("cover", "timeline", "map", "video", "final"),
  },
  {
    id: "wed-lovestory",
    name: "Sevgi Hekayəsi",
    category: "engagement",
    group: "wedding",
    theme: "engagement",
    layout: "wed-lovestory",
    blocks: blk("cover", "letter", "timeline", "map", "counter", "final"),
  },

  /* ====================== BAYRAM & TƏDBİR ====================== */
  {
    id: "holiday-newyear",
    name: "Yeni İl",
    category: "dark-elegant",
    group: "holiday",
    theme: "dark",
    layout: "holiday-newyear",
    blocks: blk("cover", "counter", "letter", "gallery", "video", "final"),
  },
  {
    id: "holiday-novruz",
    name: "Novruz",
    category: "travel",
    group: "holiday",
    theme: "travel",
    layout: "holiday-novruz",
    blocks: blk("cover", "letter", "gallery", "timeline", "final"),
  },
  {
    id: "holiday-ramazan",
    name: "Ramazan",
    category: "dark-elegant",
    group: "holiday",
    theme: "dark",
    layout: "holiday-ramazan",
    blocks: blk("cover", "letter", "gallery", "final"),
  },
  {
    id: "holiday-missyou",
    name: "Səni Darıxdım",
    category: "romantic",
    group: "holiday",
    theme: "romantic",
    layout: "holiday-missyou",
    blocks: blk("cover", "timeline", "letter", "gallery", "video", "final"),
  },
  {
    id: "holiday-team",
    name: "İş & Komanda",
    category: "minimal",
    group: "holiday",
    theme: "minimal",
    layout: "holiday-team",
    blocks: blk("cover", "letter", "counter", "timeline", "final"),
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

export function getTemplatesByGroup(group: CategoryId) {
  return TEMPLATES.filter((t) => t.group === group);
}

export function countTemplatesByGroup(group: CategoryId) {
  return TEMPLATES.reduce((n, t) => (t.group === group ? n + 1 : n), 0);
}

export function getPremiumTemplates() {
  return TEMPLATES.filter((t) => t.category === "premium");
}
