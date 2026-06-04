# LoveGift.az — Arxitektura Sənədi

> **Sevdiklərin üçün rəqəmsal xatirə və hədiyyə platforması**  
> İstifadəçi hazır şablon seçir → şəkil, video, musiqi və xatirələr əlavə edir → sistem unikal link və QR kod yaradır.

Bu platforma sadəcə sayt qurucu deyil — **emosional, fərdiləşdirilmiş hədiyyə məhsuludur**.

| Nəticə | Nümunə |
|--------|--------|
| Path URL | `https://lovegift.az/rauf-Rauf` |
| Subdomain | `https://raufRauf.lovegift.az` (Premium) |

Bu sənəd **3 mərhələ** üzrə qurulub: Test mühiti → MVP → Tam platforma.

### Sürətli başlanğıc (Phase 0)

1. **`lovegift-prototype.html`** faylını brauzerdə açın (server lazım deyil).
2. Sağ paneldən şablon, cütlük, media redaktə edin → **Saytı Yarat** → link + QR.
3. Konsolda `exportSiteContent()` — gələcək `Site.content` JSON-un nümunəsi.

---

## 1. Layihənin məqsədi

LoveGift.az texniki bilik tələb etmədən **emosional, fərdiləşdirilmiş veb-hədiyyə** yaratmaq üçün nəzərdə tutulub. Məhsul sadəcə “sayt qurucu” deyil — ad günü, sevgililər günü, ildönümü və s. üçün hazırlanmış **hədiyyə təcrübəsidir**.

**Nəticə nümunələri:**
- `https://lovegift.az/rauf-Rauf`
- `https://raufRauf.lovegift.az` (subdomain, Premium)

---

## 2. İstifadəçi ssenarisi

```mermaid
flowchart LR
  A[Qeydiyyat] --> B[Şablon seç]
  B --> C[Adlar + tarix]
  C --> D[Media əlavə et]
  D --> E[Məktub / xatirələr]
  E --> F[Musiqi]
  F --> G[Saytı yarat]
  G --> H[Link + QR pRaufş]
```

| Addım | İstifadəçi görür | Sistem edir |
|-------|------------------|-------------|
| 1 | Email / Google ilə qeydiyyat | `User` yaradır, JWT/session |
| 2 | Şablon kateqoriyası seçir | `templateId` + default `content` JSON |
| 3 | Adlar, tanışlıq tarixi | `couple` obyekti, counter avtomatik |
| 4 | Foto / video yükləyir | Cloudinary/S3, URL-lər `content`-ə |
| 5 | Məktub, timeline yazır | Block JSON autosave |
| 6 | Musiqi seçir | `music` block |
| 7 | “Saytı yarat” | Slug rezerv, publish, QR |
| 8 | Link / QR göndərir | ISR səhifə, opsional parol |

---

## 3. Əsas funksiyalar → texniki komponentlər

| Funksiya | MVP | Tam platforma |
|----------|-----|-----------------|
| Şəxsi link (`/[slug]`) | ✓ | ✓ + subdomain |
| Foto qalereya (grid/slayd) | ✓ grid | ✓ + slayd animasiya |
| Video mesaj | ✓ embed/upload | ✓ + fon video |
| Musiqi (autoplay) | ✓ | ✓ + Spotify embed |
| Sevgi məktubu | ✓ | ✓ + AI məktub |
| Xatirələr timeline | ✓ | ✓ |
| Birlikdə keçən gün sayğacı | ✓ (client) | ✓ |
| Xəritə (ilk görüş) | ✓ static/OSM | ✓ interaktiv |
| QR kod | ✓ server | ✓ |
| Parol qorunması | ✓ bcrypt hash | ✓ |
| Watermark (Free) | ✓ | ✓ |
| Öz domeni | — | Premium |

---

## 4. Şablon kateqoriyaları

Hər şablon = **layout + tema CSS dəyişənləri + slot-lar** (redaktə olunan sahələr).

| Kateqoriya | ID | Hədəf |
|------------|-----|-------|
| Romantik | `romantic` | Ümumi cütlük |
| Minimal | `minimal` | Sadə, müasir |
| Premium | `premium` | Lüks, qızıl vurğular |
| Vintage | `vintage` | Retro, sepia |
| Anime | `anime` | Gənclər |
| Travel | `travel` | Səyahət xatirələri |
| Ad Günü | `birthday` | Ad günü hədiyyəsi |
| Nişan | `engagement` | Nişan |
| Toy | `wedding` | Toy cütlükləri |
| K-Drama | `kdrama` | Populyar estetika |
| Dark Elegant | `dark` | Tünd, zərif |

**Şablon metadata (DB):**
```json
{
  "id": "romantic",
  "name": "Romantik",
  "category": "couple",
  "tier": "free",
  "slots": ["cover", "counter", "letter", "gallery", "timeline", "video", "map", "final"],
  "themeVars": { "bg": "#fff5f7", "accent": "#e11d48" }
}
```

---

## 5. Premium funksiyalar (faza 2+)

| Funksiya | Texniki həll |
|----------|--------------|
| AI sevgi məktubu | `POST /api/ai/letter` → Claude/OpenAI, input: adlar, tarix, ton |
| AI foto başlıqları | Vision + text API, batch |
| Premium animasiya | Framer Motion / CSS + Lottie |
| Video fonlar | `<video>` background + Cloudinary transform |
| Öz domeni | Vercel domains / Cloudflare DNS |
| Reklamsız | `plan !== FREE` → watermark komponenti gizlənir |

---

## 6. Gəlir modeli → texniki limitlər

| Plan | Qiymət | Sayt sayı | Foto | Musiqi | QR | AI | Watermark |
|------|--------|-----------|------|--------|-----|-----|-----------|
| **Free** | 0 ₼ | 1 | ≤ 5 | ✗ | ✗ | ✗ | Bəli |
| **Standard** | 5–10 ₼ | 3 | 30 | ✓ | ✓ | ✗ | Xeyr |
| **Premium** | 20–30 ₼ | ∞ | ∞ | ✓ | ✓ | ✓ | Xeyr |
| **Custom** | 50+ ₼ | ∞ | ∞ | ✓ | ✓ | ✓ | Xeyr + fərdi dizayn |

**Ödəniş inteqrasiyası:** Payriff / Portmanat webhook → `User.plan` yenilənir → middleware limit yoxlayır.

---

## 7. Texniki arxitektura

### 7.1 Stack (tövsiyə olunan)

```
┌─────────────────────────────────────────────────────────┐
│  Client (Next.js 15 + React + Tailwind)                 │
│  Landing · Dashboard · Editor · Public /[slug]          │
└──────────────────────────┬──────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────┐
│  API (Next.js Route Handlers → gələcəkdə ASP.NET/Node)  │
│  Auth · Sites · Upload · Publish · Payment · AI       │
└──────────────────────────┬──────────────────────────────┘
                           │
     ┌─────────────────────┼─────────────────────┐
     ▼                     ▼                     ▼
 PostgreSQL          Cloudinary/S3         Payriff
 (Prisma)            (media CDN)           (webhook)
```

| Qat | Texnologiya | Qeyd |
|-----|-------------|------|
| Frontend | Next.js 15, React 19, Tailwind | App Router, ISR public səhifələr |
| Auth | NextAuth (Auth.js) | Email + Google |
| DB | PostgreSQL + Prisma | İlişkili: User → Site → Blocks |
| Media | Cloudinary | Resize, WebP, signed upload |
| QR | `qrcode` npm | Publish zamanı |
| Deploy | Vercel + managed Postgres | MVP üçün kifayət |

### 7.2 URL strategiyası

| Format | Nümunə | Tətbiq |
|--------|--------|--------|
| Path | `lovegift.az/rauf-Rauf` | MVP, hamı üçün |
| Subdomain | `raufRauf.lovegift.az` | Premium, wildcard DNS |
| Custom domain | `bizimhekaye.com` | Custom paket |

### 7.3 Data modeli (Prisma — məğz)

```prisma
enum Plan { FREE STANDARD PREMIUM CUSTOM }
enum SiteStatus { DRAFT PUBLISHED ARCHIVED }

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String?  // email auth
  name      String
  plan      Plan     @default(FREE)
  sites     Site[]
  createdAt DateTime @default(now())
}

model Template {
  id          String   @id
  name        String
  category    String   // romantic, wedding, ...
  tier        Plan     @default(FREE)
  structure   Json     // slot layout
  previewUrl  String?
}

model Site {
  id           String     @id @default(cuid())
  userId       String
  user         User       @relation(...)
  templateId   String
  slug         String     @unique
  subdomain    String?    @unique  // raufRauf
  passwordHash String?
  status       SiteStatus @default(DRAFT)
  content      Json       // ↓ aşağıda
  viewCount    Int        @default(0)
  publishedAt  DateTime?
  createdAt    DateTime   @default(now())
  updatedAt    DateTime   @updatedAt
}
```

### 7.4 `Site.content` JSON (əsas müqavilə)

Bu struktur **demo HTML-dəki `state` obyektinin** server tərəfi versiyasıdır.

```jsonc
{
  "version": 1,
  "theme": "romantic",
  "couple": {
    "partnerA": "Rauf",
    "partnerB": "Rauf",
    "startDate": "2021-09-14"
  },
  "music": {
    "trackId": "ambient-1",
    "url": "https://cdn.../track.mp3",
    "autoplay": true
  },
  "settings": {
    "password": null,
    "urlStyle": "path",
    "showWatermark": true
  },
  "blocks": [
    { "id": "cover", "type": "hero", "data": {
        "kicker": "SEVGİ HEKAYƏMİZ",
        "title": "Sənə, sevgilim",
        "image": "https://res.cloudinary.com/..."
    }},
    { "id": "counter", "type": "counter", "data": {} },
    { "id": "letter", "type": "letter", "data": {
        "title": "Sənə bir neçə söz...",
        "body": "..."
    }},
    { "id": "gallery", "type": "gallery", "data": {
        "title": "Anlarımız",
        "layout": "grid",
        "images": ["url1", "url2"]
    }},
    { "id": "video", "type": "video", "data": {
        "title": "Sənə video mesajım",
        "url": "https://...",
        "poster": "https://..."
    }},
    { "id": "timeline", "type": "timeline", "data": {
        "title": "Yol xəritəmiz",
        "events": [
          { "date": "14 Sentyabr 2021", "title": "İlk tanışlıq", "desc": "..." }
        ]
    }},
    { "id": "map", "type": "map", "data": {
        "lat": 40.4093, "lng": 49.8671,
        "label": "İlk görüş — Bakı",
        "zoom": 14
    }},
    { "id": "final", "type": "text", "data": { "message": "Səni sevirəm..." }}
  ]
}
```

### 7.5 Redaktor arxitekturası

```
┌──────────────┬────────────────────────────┬──────────────────┐
│  Toolbar     │  Canvas (şablon + slotlar)  │  Inspector       │
│  Önizləmə    │  contenteditable mətn      │  Şablon, cütlük  │
│  Saytı yarat │  klik → şəkil/video        │  Qalereya, AI    │
└──────────────┴────────────────────────────┴──────────────────┘
```

- **Slot modeli:** İstifadəçi layout-u dəyişmir, yalnız slot məzmununu.
- **Autosave:** `PATCH /api/sites/:id` — debounce 800ms.
- **Block registry:** Hər `type` üçün `Renderer` + `Inspector` komponenti.

### 7.6 Public səhifə axını

```
GET /[slug]
  → slug tapılır, status === PUBLISHED
  → passwordHash varsa → cookie / modal
  → Site.content → BlockRenderer
  → ISR revalidate: 3600
  → viewCount++
```

### 7.7 API (MVP)

| Method | Endpoint | Məqsəd |
|--------|----------|--------|
| POST | `/api/auth/signup` | Qeydiyyat |
| POST | `/api/auth/login` | Giriş |
| GET | `/api/sites` | İstifadəçinin saytları |
| POST | `/api/sites` | Yeni draft |
| PATCH | `/api/sites/:id` | Autosave content |
| POST | `/api/sites/:id/publish` | Slug + QR + PUBLISHED |
| POST | `/api/upload` | Signed Cloudinary |
| GET | `/api/sites/public/[slug]` | Public data (ISR) |
| POST | `/api/ai/letter` | Premium AI məktub |

---

## 8. Test mühiti (Phase 0 — indi)

| Fayl | Təsvir |
|------|--------|
| **`lovegift-prototype.html`** | Tam funksional demo: bütün şablonlar, video, xəritə, parol, QR, planlar, AI mock |
| `lovegift-demo.html` | Əvvəlki sadələşdirilmiş demo |

**İstifadə:** Faylı brauzerdə ikiqat kliklə aç — server, npm, DB lazım deyil.

**Məqsəd:** Investor / dizayn / komanda ilə “necə hiss olunacaq”ı göstərmək; `state` obyekti gələcək `Site.content` JSON-un prototipidir.

---

## 9. Qovluq strukturu (MVP — Next.js)

```
lovegift/
├── lovegift-prototype.html    # Phase 0 demo
├── ARCHITECTURE.md
├── prisma/schema.prisma
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Landing + marketinq
│   │   ├── auth/login|signup/
│   │   ├── dashboard/               # Saytlar siyahısı
│   │   ├── editor/[siteId]/       # Vizual redaktor
│   │   ├── [slug]/page.tsx          # Public ISR səhifə
│   │   └── api/
│   │       ├── auth/
│   │       ├── sites/
│   │       ├── upload/
│   │       └── ai/
│   ├── components/
│   │   ├── editor/                  # Canvas, Toolbar, Inspector
│   │   ├── blocks/                  # hero, gallery, timeline, map, video...
│   │   └── templates/               # ThemeProvider
│   └── lib/
│       ├── prisma.ts
│       ├── auth.ts
│       ├── cloudinary.ts
│       └── qr.ts
└── package.json
```

---

## 10. Uzunmüddətli vizyon

Platforma yalnız cütlüklərdən genişlənir:

- Ad günü səhifələri  
- Toy / nişan səhifələri  
- Məzuniyyət, körpə elanı, ailə albomu, xatirə səhifələri  

**Məqsəd:** İnsanların ən dəyərli anlarını pRaufşdığı emosional rəqəmsal ekosistem.

---

## 11. İnkişaf yol xəritəsi

| Faza | Müddət (təxmini) | Çıxış |
|------|------------------|-------|
| **0 — Prototype** | 1 həftə | HTML demo, arxitektura |
| **1 — MVP** | 4–8 həftə | Auth, editor, publish, 4 şablon, ödəniş Standard |
| **2 — Growth** | 2–3 ay | Bütün şablonlar, AI, subdomain, analitika |
| **3 — Scale** | 6+ ay | Custom domain, mobil app, B2B (toy planerları) |

---

## 12. Marketinq (texniki dəstək)

| Kanal | Texniki |
|-------|---------|
| TikTok / Reels | OG image generator (`/[slug]/og`) |
| Mövsəmi kampaniya | Landing A/B, kupon kodu (`COUPON` table) |
| Influencer | Referral `?ref=code` → analytics |

---

**Növbəti addım:** `lovegift-prototype.html` aç → redaktoru sına → razı qalsanız, eyni `state` / block modelini Next.js + PostgreSQL-ə köçürün.
