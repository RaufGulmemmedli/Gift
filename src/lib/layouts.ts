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
  | "romantic-soft"
  | "minimal-heart"
  | "dark-elegant"
  | "kdrama-cinematic"
  | "polaroid-wall"
  | "premium-journal"
  | "holiday-newyear"
  | "holiday-novruz"
  | "holiday-ramazan"
  | "holiday-missyou"
  | "holiday-team"
  | "bd-balloons"
  | "bd-announce"
  | "bd-jubilee"
  | "bd-neon"
  | "bd-kids"
  | "baby-expecting"
  | "baby-gender"
  | "baby-album"
  | "baby-parents"
  | "baby-tree"
  | "wed-savedate"
  | "wed-classic"
  | "wed-minimal"
  | "wed-botanical"
  | "wed-royal"
  | "wed-engagement"
  | "wed-rsvp"
  | "wed-lovestory";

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
  "minimal-heart": {
    id: "minimal-heart",
    name: "Minimal Ürək",
    description: "Geniş boşluq, böyük serif, döyünən ürək",
    tier: "free",
  },
  "dark-elegant": {
    id: "dark-elegant",
    name: "Dark Elegant",
    description: "Qızıl çərçivə, monoqram, şüşə kartlar",
    tier: "premium",
  },
  "kdrama-cinematic": {
    id: "kdrama-cinematic",
    name: "K-Drama Kino",
    description: "Letterbox hero, epizodlar, OST",
    tier: "free",
  },
  "polaroid-wall": {
    id: "polaroid-wall",
    name: "Polaroid Divar",
    description: "İşıq çələngi, səpələnmiş polaroidlər, əlyazma",
    tier: "free",
  },
  "premium-journal": {
    id: "premium-journal",
    name: "Sevgi Jurnalı",
    description: "Jurnal masthead, drop-cap məktub, foto esse",
    tier: "premium",
  },

  /* ---- Bayram & Tədbir ---- */
  "holiday-newyear": {
    id: "holiday-newyear",
    name: "Yeni İl",
    description: "Şam ağacı, qızıl-yaşıl bəzək, qar notu",
    tier: "free",
  },
  "holiday-novruz": {
    id: "holiday-novruz",
    name: "Novruz",
    description: "Tonqal, səməni, yeddi S",
    tier: "free",
  },
  "holiday-ramazan": {
    id: "holiday-ramazan",
    name: "Ramazan",
    description: "Aypara və ulduz, arabesk, dua kartı",
    tier: "free",
  },
  "holiday-missyou": {
    id: "holiday-missyou",
    name: "Səni Darıxdım",
    description: "Lavanda, söhbət baloncuqları, səs notu",
    tier: "free",
  },
  "holiday-team": {
    id: "holiday-team",
    name: "İş & Komanda",
    description: "Korporativ gerb, nailiyyət, statistika",
    tier: "free",
  },

  /* ---- Doğum & Ad Günü ---- */
  "bd-balloons": {
    id: "bd-balloons",
    name: "Ad Günü Şarlar",
    description: "Uçan şarlar, tort, arzu kağızı",
    tier: "free",
  },
  "bd-announce": {
    id: "bd-announce",
    name: "Doğum Elanı",
    description: "Krem-qızıl elan, körpə statistikası",
    tier: "free",
  },
  "bd-jubilee": {
    id: "bd-jubilee",
    name: "Qızıl Yubiley",
    description: "Qızıl medal, həyat mərhələləri",
    tier: "premium",
  },
  "bd-neon": {
    id: "bd-neon",
    name: "Sürpriz Neon",
    description: "Neon parıltı, kolaj, pleylist",
    tier: "premium",
  },
  "bd-kids": {
    id: "bd-kids",
    name: "Uşaq Ad Günü",
    description: "Cizgi formalar, böyük rəqəm, dəvət",
    tier: "free",
  },

  /* ---- Körpə & Ailə ---- */
  "baby-expecting": {
    id: "baby-expecting",
    name: "Gözləyirik",
    description: "Leylek, doğum sayğacı, USG fotosu",
    tier: "free",
  },
  "baby-gender": {
    id: "baby-gender",
    name: "Gender Reveal",
    description: "Mavi/çəhrayı, hədiyyə qutusu, səsvermə",
    tier: "free",
  },
  "baby-album": {
    id: "baby-album",
    name: "Körpə Albomu",
    description: "Aylıq fotolar, böyümə qrafiki, ilklər",
    tier: "free",
  },
  "baby-parents": {
    id: "baby-parents",
    name: "Ana & Ata",
    description: "Təşəkkür məktubu, polaroidlər",
    tier: "free",
  },
  "baby-tree": {
    id: "baby-tree",
    name: "Ailə Şəcərəsi",
    description: "Gerb, üç nəsil ağacı, miras",
    tier: "free",
  },

  /* ---- Toy & Nişan ---- */
  "wed-savedate": {
    id: "wed-savedate",
    name: "Save the Date",
    description: "Tarix vurğusu, zərif foto, sayğac",
    tier: "free",
  },
  "wed-classic": {
    id: "wed-classic",
    name: "Klassik Dəvətnamə",
    description: "Klassik dəvət, proqram, məkan",
    tier: "free",
  },
  "wed-minimal": {
    id: "wed-minimal",
    name: "Modern Minimal",
    description: "Minimal tipografiya, geniş boşluq",
    tier: "free",
  },
  "wed-botanical": {
    id: "wed-botanical",
    name: "Botanika",
    description: "Yarpaq çələngi, yumşaq yaşıl ton",
    tier: "free",
  },
  "wed-royal": {
    id: "wed-royal",
    name: "Royal Mərmər",
    description: "Mərmər, qızıl gerb, lüks",
    tier: "premium",
  },
  "wed-engagement": {
    id: "wed-engagement",
    name: "Nişan",
    description: "Üzük, çəhrayı zəriflik, sayğac",
    tier: "free",
  },
  "wed-rsvp": {
    id: "wed-rsvp",
    name: "RSVP & Proqram",
    description: "Proqram cədvəli, RSVP, məkan",
    tier: "free",
  },
  "wed-lovestory": {
    id: "wed-lovestory",
    name: "Sevgi Hekayəsi",
    description: "Tanışlıqdan toya zaman xətti",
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
