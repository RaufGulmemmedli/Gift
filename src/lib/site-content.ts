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
  return { partnerA: "Aysel", partnerB: "Tural" };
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

interface TemplatePreset {
  couple?: Partial<SiteContent["couple"]>;
  cover?: Partial<Pick<SiteContent["cover"], "kicker" | "title">>;
  letter?: Partial<SiteContent["letter"]>;
  gallery?: Partial<Pick<SiteContent["gallery"], "title">>;
  timeline?: { title?: string; events?: TimelineEvent[] };
  video?: Partial<Pick<SiteContent["video"], "title">>;
  map?: Partial<Pick<SiteContent["map"], "label">>;
  final?: Partial<SiteContent["final"]>;
}

/** Hər şablonun adına/mövzusuna uyğun daxili mətnlər */
const TEMPLATE_PRESETS: Record<string, TemplatePreset> = {
  /* ---------------- SEVGİ ---------------- */
  "love-minimal-heart": {
    cover: { kicker: "sadəcə sən", title: "Səni sevirəm" },
    letter: { title: "sözlərdən artıq", body: "Çox söz lazım deyil. Sən — kifayət edirsən." },
    gallery: { title: "ən sevdiyim kadr" },
    final: { message: "sən və mən, həmişəlik" },
  },
  "love-dark-elegant": {
    cover: { kicker: "sənə, sevgilim", title: "bir sevgi, sonsuza qədər" },
    letter: {
      title: "sözlərdən də artıq",
      body: "Sən mənim ən parlaq qərarım, ən gözəl təsadüfümsən.",
    },
    gallery: { title: "Qızılı xatirələr" },
    final: { message: "səninlə hər şey daha gözəldir" },
  },
  "love-kdrama": {
    cover: { kicker: "Season 01 · Episode ∞", title: "bir sevgi hekayəsi" },
    letter: {
      title: "İlk kadr",
      body: "Yağışlı bir axşam, təsadüfi bir baxış. Sən qapıdan girdin və o anda mənim hekayəm tamamilə dəyişdi. Heç nə demədik — amma hər şey aydın idi.",
    },
    gallery: { title: "Kadrlarımız" },
    timeline: {
      title: "Səhnələr",
      events: [
        { date: "S01", title: "İlk söhbət", desc: "Gecə yarısına qədər danışdıq." },
        { date: "S02", title: "İlk səyahət", desc: "Dənizkənarı, qızıl işıqlar." },
        { date: "S03", title: "O cümlə", desc: "«Səni sevirəm» — və dünya dayandı." },
      ],
    },
    video: { title: "Bizim Tema" },
    final: { message: "Davamı var" },
  },
  "love-polaroid": {
    cover: { kicker: "bizim anlar", title: "divara vurulmuş xatirələr" },
    letter: {
      title: "Ürəyimdən",
      body: "Sevgilim, hər fotoda bir hekayə, hər gülüşdə bir xatirə var. Amma ən sevdiyim kadr — sadəcə sənin yanımda olduğun andır.",
    },
    gallery: { title: "Birlikdə anlar" },
    final: { message: "xatirələrimiz davam edir" },
  },
  "love-journal": {
    cover: { kicker: "Cover Story", title: "Sən & Mən" },
    letter: {
      title: "Səni sevmək — həyatımın ən gözəl qərarı oldu.",
      body: "Sevgilim, bu jurnalın hər səhifəsi sənin haqqındadır. Səni tanıdığım gündən bəri dünyam daha rəngli, ürəyim daha doludur. Sən mənim ən gözəl başlığım, ən sevimli hekayəmsən.",
    },
    gallery: { title: "Anlar ki, çərçivəyə sığmır" },
    final: { message: "Növbəti sayı: hər zaman, birlikdə." },
  },
  "love-travel": {
    cover: { kicker: "SƏYAHƏT GÜNDƏLİYİ", title: "Bizim macəramız" },
    letter: { title: "Yol qeydləri", body: "Səninlə hər yol bir macəra, hər dayanacaq bir xatirədir." },
    gallery: { title: "Səyahət anlarımız" },
    timeline: { title: "Marşrutumuz" },
    map: { label: "İlk səyahətimiz" },
    final: { message: "Növbəti dayanacaq: birlikdə." },
  },

  /* ---------------- DOĞUM & AD GÜNÜ ---------------- */
  "bd-balloons": {
    cover: { kicker: "🎈 Ad günün mübarək 🎈", title: "Ad günün mübarək!" },
    letter: {
      title: "Arzularım",
      body: "Bu gün sənin günündür! Gülüşün heç solmasın, arzuların hamısı gerçək olsun. Nə qədər sevildiyini bilməni istəyirəm.",
    },
    gallery: { title: "Ən gözəl anların" },
    final: { message: "Nice illərə!" },
  },
  "bd-announce": {
    cover: { kicker: "Dünyaya xoş gəldin", title: "Balaca möcüzəmiz" },
    letter: {
      title: "İlk günümüz",
      body: "Səni gözlədiyimiz hər an dəyərli idi. İndi qollarımızdasan və dünyamız tamamlandı. Xoş gəldin, balamız.",
    },
    gallery: { title: "İlk şəkillərimiz" },
    final: { message: "Ailəmizə xoş gəldin" },
  },
  "bd-jubilee": {
    cover: { kicker: "Qızıl Yubiley", title: "Bir ömrə şərəf" },
    letter: {
      title: "Bir ömrə təşəkkür",
      body: "İllər boyu göstərdiyin sevgi, zəhmət və nümunə üçün minnətdarıq. Bu gün sənin şərəfinə — uzun və dəyərli bir ömrə.",
    },
    gallery: { title: "İllərin xatirələri" },
    timeline: { title: "Həyat mərhələləri" },
    final: { message: "Nice belə illərə!" },
  },
  "bd-neon": {
    cover: { kicker: "PARTY TIME", title: "Gecə bizimdir!" },
    letter: {
      title: "Detallar",
      body: "Musiqi hazır, işıqlar yanır — sən çatışmırsan! Gəl, bu gecəni birlikdə unudulmaz edək.",
    },
    gallery: { title: "Gecənin anları" },
    video: { title: "Party Playlist" },
    final: { message: "Görüşənədək!" },
  },
  "bd-kids": {
    cover: { kicker: "🎉 Ad günüm var 🎉", title: "Şənliyə dəvətlisən!" },
    letter: {
      title: "Salam dostlar!",
      body: "Mənim ad günü şənliyimə dəvətlisiniz! Şar, tort və çoxlu oyun bizi gözləyir. Gəlin birlikdə əylənək!",
    },
    gallery: { title: "Şən anlarım" },
    map: { label: "Şənlik yeri" },
    final: { message: "Sizi gözləyirik!" },
  },

  /* ---------------- KÖRPƏ & AİLƏ ---------------- */
  "baby-expecting": {
    cover: { kicker: "Ana & Ata oluruq", title: "Kiçik bir möcüzə yoldadır" },
    letter: {
      title: "Ürəkdən",
      body: "Səni hələ görməmişik, amma artıq dəlicəsinə sevirik. Gəlişini səbirsizliklə gözləyirik, balamız.",
    },
    gallery: { title: "İlk şəkil" },
    final: { message: "Tezliklə görüşərik" },
  },
  "baby-gender": {
    cover: { kicker: "Oğlan, yoxsa qız?", title: "Böyük sürpriz!" },
    letter: {
      title: "Mavi, yoxsa çəhrayı?",
      body: "Uzun gözləyiş bitir! Balamızın kim olacağını birlikdə öyrənək. Sən nə düşünürsən?",
    },
    gallery: { title: "Gözləyiş anları" },
    final: { message: "Cavab tezliklə..." },
  },
  "baby-album": {
    cover: { kicker: "İlk ilimiz", title: "Böyümə albomu" },
    letter: {
      title: "Balaca hekayəm",
      body: "Hər ay bir dəyişiklik, hər gün yeni bir təbəssüm. Bu albom mənim ilk addımlarımın hekayəsidir.",
    },
    gallery: { title: "Aylıq anlarımız" },
    timeline: { title: "İlklərim" },
    final: { message: "Böyüməyə davam..." },
  },
  "baby-parents": {
    cover: { kicker: "Sizə təşəkkür", title: "Ən yaxşı ana və ata" },
    letter: {
      title: "Ürəkdən",
      body: "Bizə verdiyiniz sevgi, dəstək və zəhmət üçün minnətdarıq. Sizin kimi valideynlərə sahib olmaq ən böyük xoşbəxtlikdir.",
    },
    gallery: { title: "Ailə xatirələrimiz" },
    final: { message: "Sizi çox sevirik" },
  },
  "baby-tree": {
    cover: { kicker: "Nəsillərimiz", title: "Ailə şəcərəmiz" },
    letter: {
      title: "Köklərimiz",
      body: "Hər ailə bir ağacdır — kökləri keçmişdə, budaqları gələcəkdə. Bu bizim hekayəmiz, nəsildən-nəslə.",
    },
    gallery: { title: "Ailə üzvlərimiz" },
    final: { message: "Birlikdə güclüyük" },
  },

  /* ---------------- TOY & NİŞAN ---------------- */
  "wed-savedate": {
    cover: { kicker: "Save the Date", title: "Evlənirik!" },
    letter: {
      title: "Xəbəri paylaşırıq",
      body: "Sevincimizi sizinlə bölüşmək istəyirik. Bu xüsusi günü təqviminizdə qeyd edin — detallar tezliklə.",
    },
    gallery: { title: "Biz" },
    map: { label: "Toy məkanı" },
    final: { message: "Sizi gözləyirik" },
  },
  "wed-classic": {
    cover: { kicker: "Toy dəvətnaməsi", title: "Aysel & Tural" },
    letter: {
      title: "Dəvətnamə",
      body: "Həyatımızın ən xoşbəxt gününü sevdiklərimizlə bölüşmək istəyirik. Toy mərasimimizdə sizi aramızda görməkdən şərəf duyarıq.",
    },
    gallery: { title: "Anlarımız" },
    timeline: {
      title: "Mərasim proqramı",
      events: [
        { date: "16:00", title: "Qeydiyyat", desc: "Qonaqların qarşılanması" },
        { date: "17:00", title: "Nikah mərasimi", desc: "Rəsmi mərasim" },
        { date: "19:00", title: "Ziyafət", desc: "Şam yeməyi və rəqs" },
      ],
    },
    map: { label: "Toy məkanı" },
    final: { message: "Bu günü bizimlə bölüşün" },
  },
  "wed-minimal": {
    cover: { kicker: "biz evlənirik", title: "Aysel & Tural" },
    letter: { title: "Dəvət", body: "Sadə, səmimi və sevgi dolu bir gün. Bizimlə olun." },
    gallery: { title: "Biz" },
    map: { label: "Məkan" },
    final: { message: "Görüşənədək" },
  },
  "wed-botanical": {
    cover: { kicker: "təbiətlə bir sevgi", title: "Aysel & Tural" },
    letter: {
      title: "Dəvət",
      body: "Yaşıllığın, çiçəklərin və sevginin qoynunda birləşən iki ürək. Bu gözəl günü bizimlə yaşayın.",
    },
    gallery: { title: "Anlarımız" },
    map: { label: "Bağ məkanı" },
    final: { message: "Sevgi ilə böyüyürük" },
  },
  "wed-royal": {
    cover: { kicker: "möhtəşəm bir gün", title: "Aysel & Tural" },
    letter: {
      title: "Dəvət",
      body: "Zəriflik və əzəmətin birləşdiyi bu xüsusi gündə, sevgimizin təntənəsinə şahid olmağınızı arzu edirik.",
    },
    gallery: { title: "Kral anlarımız" },
    timeline: { title: "Mərasim" },
    map: { label: "Saray məkanı" },
    final: { message: "Şərəfimizə qatılın" },
  },
  "wed-engagement": {
    cover: { kicker: "nişanlandıq", title: "Aysel & Tural" },
    letter: {
      title: "Bəli dedik",
      body: "Bir sual, bir «bəli» və ömürlük bir söz. Bu xoşbəxt anı sizinlə bölüşürük.",
    },
    gallery: { title: "Nişan anlarımız" },
    map: { label: "Nişan məkanı" },
    final: { message: "Sevgi ilə başladıq" },
  },
  "wed-rsvp": {
    cover: { kicker: "RSVP & Proqram", title: "Toyumuza xoş gəldiniz" },
    letter: { title: "Xoş gəldiniz", body: "İştirakınızı bizə bildirin — bu günü birlikdə unudulmaz edək." },
    timeline: {
      title: "Günün proqramı",
      events: [
        { date: "16:00", title: "Qarşılama", desc: "" },
        { date: "17:00", title: "Nikah", desc: "" },
        { date: "18:00", title: "Kokteyl", desc: "" },
        { date: "19:30", title: "Ziyafət", desc: "" },
      ],
    },
    video: { title: "İştirakınızı təsdiqləyin" },
    map: { label: "Toy məkanı" },
    final: { message: "Cavabınızı gözləyirik" },
  },
  "wed-lovestory": {
    cover: { kicker: "hekayəmiz", title: "Tanışlıqdan toya" },
    letter: {
      title: "Necə başladı",
      body: "Təsadüfi bir tanışlıq, saysız xatirə və indi ömürlük bir qərar. Bizim hekayəmizə xoş gəldiniz.",
    },
    gallery: { title: "Anlarımız" },
    timeline: {
      title: "Yolumuz",
      events: [
        { date: "2021", title: "İlk tanışlıq", desc: "Hər şey bir baxışla başladı." },
        { date: "2023", title: "İlk səyahət", desc: "Birlikdə yeni yerlər." },
        { date: "2026", title: "Bəli!", desc: "Ömürlük söz verdik." },
      ],
    },
    map: { label: "İlk görüş yerimiz" },
    final: { message: "Ən gözəli hələ qabaqdadır" },
  },

  /* ---------------- BAYRAM & TƏDBİR ---------------- */
  "holiday-newyear": {
    cover: { kicker: "Yeni İliniz mübarək", title: "Xoş gəldin, Yeni İl!" },
    letter: {
      title: "Ürəkdən arzular",
      body: "Köhnə il gözəl xatirələr qoyub getdi, yeni il isə yeni ümidlər gətirir. Qoy bu il sənə sağlamlıq, sevgi və uğur gətirsin!",
    },
    gallery: { title: "İlin ən gözəl anları" },
    video: { title: "Bayram melodiyası" },
    final: { message: "Yeni İliniz mübarək!" },
  },
  "holiday-novruz": {
    cover: { kicker: "Bayramınız mübarək", title: "Novruz gəldi!" },
    letter: {
      title: "Novruz təbriki",
      body: "Səməni göyərsin, tonqallar yansın, süfrələr bərəkətli olsun. Novruz bayramınız mübarək — qoy bahar ürəyinizə xoşbəxtlik gətirsin!",
    },
    gallery: { title: "Bayram süfrəmiz" },
    timeline: { title: "Yeddi S" },
    final: { message: "Bayramınız mübarək!" },
  },
  "holiday-ramazan": {
    cover: { kicker: "Ramazan mübarək", title: "Mübarək Ramazan" },
    letter: {
      title: "Dua ilə",
      body: "Bu mübarək ayda dualarınız qəbul, orucunuz məqbul olsun. Qəlbiniz nurla, süfrəniz bərəkətlə dolsun.",
    },
    gallery: { title: "Bərəkət anları" },
    final: { message: "Ramazanınız mübarək" },
  },
  "holiday-missyou": {
    cover: { kicker: "səni düşünürəm", title: "Səni darıxdım" },
    letter: {
      title: "Uzaqdan",
      body: "Aramızda məsafə olsa da, ürəyimdə həmişə yanımdasan. Səni görmək üçün günləri sayıram.",
    },
    gallery: { title: "Xatirəmiz" },
    video: { title: "Səsli mesaj" },
    final: { message: "Tezliklə görüşərik" },
  },
  "holiday-team": {
    cover: { kicker: "Komandaya təşəkkür", title: "Birlikdə güclüyük" },
    letter: {
      title: "Təşəkkür",
      body: "Bu il birlikdə çox işlər gördük. Hər birinizin əməyi, sədaqəti və komandaya töhfəsi üçün təşəkkür edirik.",
    },
    gallery: { title: "Komanda anlarımız" },
    timeline: { title: "İlin nailiyyətləri" },
    final: { message: "Yeni uğurlara doğru!" },
  },
};

export function createDefaultContent(
  templateId: string,
  title: string
): SiteContent {
  const { partnerA, partnerB } = parseCoupleFromTitle(title);
  const theme = getThemeFromTemplateId(templateId);
  const layout = getLayoutFromTemplateId(templateId);

  const isBirthday = theme === "birthday";
  const isDarkElegant = layout === "dark-elegant";

  const base: SiteContent = {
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
      events: isDarkElegant
        ? [
            {
              date: "✦",
              title: "Etibar",
              desc: "Sənin yanında özümü ən təhlükəsiz hiss etdiyim yer — sənin ürəyindir.",
            },
            {
              date: "❦",
              title: "Səmimiyyət",
              desc: "Maska yox, oyun yox — sadəcə biz, olduğumuz kimi, və bu kifayət edir.",
            },
            {
              date: "∞",
              title: "Sonsuzluq",
              desc: "Bu sevginin sonu yoxdur; hər gün yenidən başlayan bir nağıldır.",
            },
          ]
        : [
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

  const preset = TEMPLATE_PRESETS[templateId];
  if (preset) {
    if (preset.couple) base.couple = { ...base.couple, ...preset.couple };
    if (preset.cover) base.cover = { ...base.cover, ...preset.cover };
    if (preset.letter) base.letter = { ...base.letter, ...preset.letter };
    if (preset.gallery) base.gallery = { ...base.gallery, ...preset.gallery };
    if (preset.timeline) base.timeline = { ...base.timeline, ...preset.timeline };
    if (preset.video) base.video = { ...base.video, ...preset.video };
    if (preset.map) base.map = { ...base.map, ...preset.map };
    if (preset.final) base.final = { ...base.final, ...preset.final };
  }

  return base;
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
