import { getTemplateById } from "@/lib/templates";
import { getLayoutFromTemplateId, type LayoutId } from "@/lib/layouts";
import type { ThemeId, CustomColors } from "@/lib/themes";

export interface TimelineEvent {
  date: string;
  title: string;
  desc: string;
}

export interface SiteContent {
  version: 1;
  theme: ThemeId;
  layout: LayoutId;
  colors?: CustomColors | null;
  couple: { partnerA: string; partnerB: string; startDate: string };
  cover: { kicker: string; title: string; image: string };
  letter: { title: string; body: string };
  gallery: { title: string; images: string[] };
  timeline: { title: string; events: TimelineEvent[] };
  video: { title: string; url: string; poster: string };
  map: { label: string; lat: number; lng: number };
  final: { message: string };
  music: { trackId: string; url: string; autoplay: boolean };
}

const PLACEHOLDER_IMAGES = [
  "https://picsum.photos/seed/lg1/500/500",
  "https://picsum.photos/seed/lg2/500/500",
  "https://picsum.photos/seed/lg3/500/500",
  "https://picsum.photos/seed/lg4/500/500",
  "https://picsum.photos/seed/lg5/500/500",
  "https://picsum.photos/seed/lg6/500/500",
];

function parseCoupleFromTitle(title: string) {
  const parts = title.split(/\s*[&❤·]\s*/).map((s) => s.trim()).filter(Boolean);
  if (parts.length >= 2) return { partnerA: parts[0], partnerB: parts[1] };
  return { partnerA: "Rauf", partnerB: "Rauf" };
}

export function getThemeFromTemplateId(templateId: string): ThemeId {
  const tmpl = getTemplateById(templateId);
  if (tmpl?.theme) return tmpl.theme;
  if (templateId.includes("minimal")) return "minimal";
  if (templateId.includes("premium")) return "premium";
  if (templateId.includes("vintage")) return "vintage";
  if (templateId.includes("kdrama")) return "kdrama";
  if (templateId.includes("dark")) return "dark";
  return "romantic";
}

export function createDefaultContent(
  templateId: string,
  title: string
): SiteContent {
  const { partnerA, partnerB } = parseCoupleFromTitle(title);
  const theme = getThemeFromTemplateId(templateId);
  const layout = getLayoutFromTemplateId(templateId);

  const isBirthday = theme === "birthday";

  return {
    version: 1,
    theme,
    layout,
    colors: null,
    couple: {
      partnerA,
      partnerB,
      startDate: "2021-09-14",
    },
    cover: {
      kicker: isBirthday ? "✦ Bu gün sənin günündür ✦" : "SEVGİ HEKAYƏMİZ",
      title: isBirthday ? "Ad günün mübarək" : "Sənə, sevgilim",
      image: "https://picsum.photos/seed/lgcover/900/1200",
    },
    letter: {
      title: isBirthday ? "Ad günü arzularım" : "Sənə bir neçə söz...",
      body: isBirthday
        ? "Bu gün sən dünyaya gəldin və mənim dünyam gözəlləşdi. Yaşın, gülüşün və sevgin həmişə artsın. Ad günün mübarək, sevgilim."
        : "Səninlə keçən hər an bir xatirəyə çevrilir. Bu səhifəni sənin üçün yaratdım. Səni sevirəm.",
    },
    gallery: {
      title: "Anlarımız",
      images: [...PLACEHOLDER_IMAGES],
    },
    timeline: {
      title: "Yol xəritəmiz",
      events: [
        {
          date: "14 Sentyabr 2021",
          title: "İlk tanışlıq",
          desc: "Hər şey bir baxışla başladı.",
        },
        {
          date: "14 Fevral 2023",
          title: "Sevgililər günü",
          desc: "Unudulmaz bir gecə.",
        },
      ],
    },
    video: {
      title: "Sənə video mesajım",
      url: "",
      poster: "https://picsum.photos/seed/lgvid/800/450",
    },
    map: {
      label: "Bakı — İlk görüş",
      lat: 40.4093,
      lng: 49.8671,
    },
    final: {
      message: "Səni sevirəm, bu günə qədər və bundan sonra.",
    },
    music: {
      trackId: "ambient-1",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
      autoplay: false,
    },
  };
}

export function normalizeSiteContent(
  raw: unknown,
  templateId: string,
  title: string
): SiteContent {
  const c = raw as Partial<SiteContent>;
  if (c?.version === 1 && c.theme && c.couple) {
    const merged = c as SiteContent;
    return {
      ...merged,
      layout: merged.layout || getLayoutFromTemplateId(templateId),
      colors: merged.colors ?? null,
    };
  }
  return createDefaultContent(templateId, title);
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}
