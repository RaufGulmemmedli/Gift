"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const serif = "var(--font-display), Georgia, serif";

/* Scroll-reveal wrapper */
function Reveal({
  children,
  delay = 0,
  style,
}: {
  children: ReactNode;
  delay?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("lg-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("lg-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="lg-reveal" style={{ transitionDelay: `${delay}s`, ...style }}>
      {children}
    </div>
  );
}

const steps = [
  { n: 1, title: "Şablon seçin", desc: "6 kateqoriyadan birini seçin: sevgi, toy, ad günü və s." },
  { n: 2, title: "Media yükləyin", desc: "Foto, video və sevdiyiniz musiqini əlavə edin." },
  { n: 3, title: "Məktub yazın", desc: "Hisslərinizi sözlərlə ifadə edin, xatirələr əlavə edin." },
  { n: 4, title: "Paylaşın", desc: "Unikal link və QR kodu sevdiyinizə göndərin." },
];

const features = [
  { icon: "✶", bg: "linear-gradient(140deg,#fbd3df,#f3a8be)", color: "#9d1b3d", title: "Hazır şablonlar", desc: "Romantik, Minimal, Premium, Vintage, K-Drama və daha çox seçim." },
  { icon: "▷", bg: "linear-gradient(140deg,#cfdcf3,#a8bef3)", color: "#3a5bb0", title: "Foto & Video", desc: "Albom, slayd və video mesajlar əlavə edin." },
  { icon: "♪", bg: "linear-gradient(140deg,#f7e2c2,#eccb95)", color: "#9a6f1f", title: "Musiqi", desc: "Sevdiklərinizə xüsusi musiqi seçimi və avtomatik çalma." },
  { icon: "✉", bg: "linear-gradient(140deg,#fbd3df,#f3a8be)", color: "#9d1b3d", title: "Sevgi məktubu", desc: "Duyğularınızı sözlərlə ifadə edin, AI dəstəyi ilə (Premium)." },
  { icon: "◷", bg: "linear-gradient(140deg,#c8ebd9,#a0dcbf)", color: "#2f8f63", title: "Zaman sayğacı", desc: "Birlikdə keçən günləri avtomatik hesablayıb göstərin." },
  { icon: "⚿", bg: "linear-gradient(140deg,#f7e2c2,#eccb95)", color: "#9a6f1f", title: "Parol qoruması", desc: "Səhifəyə yalnız xüsusi şəxslərin baxmasını təmin edin." },
];

const categories = [
  { icon: "💝", name: "Sevgi & Münasibət", desc: "Sevgiliyə, ildönümünə", count: "4 şablon", color: "#9d1b3d", bg: "linear-gradient(155deg,#f78fae,#d61f55)", shadow: "rgba(214,31,85,0.6)" },
  { icon: "🎂", name: "Doğum & Ad Günü", desc: "Yaş təbriki, sürpriz", count: "1 şablon", color: "#9a6f1f", bg: "linear-gradient(155deg,#f7c98e,#d99a3a)", shadow: "rgba(217,154,58,0.6)" },
  { icon: "👶", name: "Körpə & Ailə", desc: "Hamiləlik, ailə bayramları", count: "2 şablon", color: "#3a5bb0", bg: "linear-gradient(155deg,#a8c5f3,#5a7ad9)", shadow: "rgba(90,122,217,0.6)" },
  { icon: "💍", name: "Toy & Nişan", desc: "Mərasim dəvətləri, RSVP", count: "1 şablon", color: "#2f8f63", bg: "linear-gradient(155deg,#7accb6,#3f9b78)", shadow: "rgba(63,155,120,0.6)" },
  { icon: "🎉", name: "Bayram & Tədbir", desc: "Yeni il, iş, sürpriz", count: "3 şablon", color: "#7a4fc4", bg: "linear-gradient(155deg,#9be0a8,#3f9b78)", shadow: "rgba(63,155,120,0.6)" },
  { icon: "✈️", name: "Travel", desc: "Səyahət, macəra", count: "1 şablon", color: "#2f8f63", bg: "linear-gradient(155deg,#7acccc,#3f8f9b)", shadow: "rgba(63,143,155,0.6)" },
];

const testimonials = [
  { text: "Sevgilimə ildönümü hədiyyəsi üçün yaratdım, çox sadə və gözəl çıxdı. Tam istədiyim kimi oldu.", name: "Nigar A.", city: "Bakı", initial: "N", av: "linear-gradient(135deg,#f3a8be,#d9436a)" },
  { text: "QR kod xüsusiyyəti möhtəşəmdir — kart üzərinə çap etdim, sevgilim skan edəndə çox təsirləndi.", name: "Elvin M.", city: "Gəncə", initial: "E", av: "linear-gradient(135deg,#a8bef3,#5a7ad9)" },
  { text: "Toyumuz üçün xatirə səhifəsi düzəltdik, qonaqlar linkə baxıb çox bəyəndi. Təşəkkürlər!", name: "Leyla & Rəşad", city: "Sumqayıt", initial: "L", av: "linear-gradient(135deg,#f7c98e,#d99a3a)" },
];

const faqs = [
  { q: "Sayt yaratmaq pulludur?", a: "Xeyr, Azad planla pulsuz başlaya bilərsiniz. Daha çox imkan üçün Standart və Premium planlarımız var." },
  { q: "Link nə qədər müddətə aktiv qalır?", a: "Saytınız dərc olunduqdan sonra aktiv qalır. Standart və Premium planlarda uzunmüddətli aktivlik təmin olunur." },
  { q: "Parol qoruması necə işləyir?", a: "Səhifəyə parol təyin edə bilərsiniz — yalnız parolu bilən şəxslər məzmunu görə bilər, beləcə hədiyyəniz tamamilə şəxsi qalır." },
  { q: "Ödəniş üsulları hansılardır?", a: "Yerli kart və onlayn ödəniş üsulları ilə təhlükəsiz şəkildə ödəniş edə bilərsiniz." },
];

const sectionPad = "clamp(70px,9vw,110px) clamp(20px,5vw,64px)";

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div style={{ fontFamily: "var(--font-sans), sans-serif", color: "#2a1c20", background: "#fbf3ee", overflow: "hidden" }}>
      {/* ====================== NAV ====================== */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
          padding: "16px clamp(20px,5vw,64px)",
          background: "rgba(251,243,238,0.82)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderBottom: "1px solid rgba(42,28,32,0.07)",
        }}
      >
        <a href="#top" style={{ display: "flex", alignItems: "center", gap: 9, textDecoration: "none", color: "#2a1c20" }}>
          <span style={{ display: "inline-flex", width: 30, height: 30, alignItems: "center", justifyContent: "center", borderRadius: 9, background: "linear-gradient(135deg,#c12a4f,#9d1b3d)", color: "#fff", fontSize: 15 }}>♥</span>
          <span style={{ fontFamily: serif, fontWeight: 700, fontSize: 23, letterSpacing: ".2px" }}>
            LoveGift<span style={{ color: "#c12a4f" }}>.az</span>
          </span>
        </a>
        <div className="hidden md:flex" style={{ alignItems: "center", gap: 34, fontSize: 15, color: "#6f5b60" }}>
          <a href="#features" className="lg-link" style={{ textDecoration: "none", color: "inherit" }}>Xüsusiyyətlər</a>
          <a href="#templates" className="lg-link" style={{ textDecoration: "none", color: "inherit" }}>Şablonlar</a>
          <a href="#pricing" className="lg-link" style={{ textDecoration: "none", color: "inherit" }}>Qiymətlər</a>
          <a href="#faq" className="lg-link" style={{ textDecoration: "none", color: "inherit" }}>Suallar</a>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Link href="/auth/login" className="lg-btn-login" style={{ textDecoration: "none", fontSize: 15, color: "#2a1c20", padding: "9px 16px", borderRadius: 10 }}>Daxil ol</Link>
          <Link href="/auth/signup" className="lg-nav-cta" style={{ textDecoration: "none", fontSize: 15, color: "#fff", padding: "10px 20px", borderRadius: 10, background: "linear-gradient(135deg,#c12a4f,#9d1b3d)", boxShadow: "0 8px 20px -8px rgba(157,27,61,0.7)" }}>Qeydiyyat</Link>
        </div>
      </nav>

      {/* ====================== HERO ====================== */}
      <header id="top" style={{ position: "relative", textAlign: "center", padding: "clamp(54px,8vw,96px) clamp(20px,5vw,64px) 90px", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(80% 55% at 50% 0%, rgba(247,205,217,0.7), transparent 60%), radial-gradient(60% 50% at 88% 22%, rgba(255,232,205,0.55), transparent 55%)" }} />
        <span className="lg-float" style={{ position: "absolute", left: "11%", top: "42%", color: "#e3a6b6", fontSize: 15, animationDelay: "1s" }}>♥</span>
        <span className="lg-float" style={{ position: "absolute", left: "85%", top: "50%", color: "#e8c98e", fontSize: 12, animationDelay: "3s", animationDuration: "12s" }}>✦</span>
        <span className="lg-float" style={{ position: "absolute", left: "22%", top: "64%", color: "#e3a6b6", fontSize: 11, animationDelay: "5s", animationDuration: "9s" }}>♥</span>

        <div style={{ position: "relative", maxWidth: 760, margin: "0 auto" }}>
          <div className="lg-rise" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "7px 15px", borderRadius: 999, background: "rgba(255,255,255,0.7)", border: "1px solid rgba(193,42,79,0.18)", color: "#9d1b3d", fontSize: 13, fontWeight: 500, boxShadow: "0 4px 14px -8px rgba(157,27,61,0.4)" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#c12a4f" }} />
            Yeni: 6 fərqli şablon kateqoriyası
          </div>
          <h1 className="lg-rise" style={{ fontFamily: serif, fontWeight: 600, fontSize: "clamp(46px,7.6vw,84px)", lineHeight: 1.02, margin: "24px 0 0", letterSpacing: "-0.5px", animationDelay: ".05s" }}>
            Sevdikləriniz üçün
            <br />
            <span style={{ fontStyle: "italic", fontWeight: 500, background: "linear-gradient(100deg,#c12a4f,#d9436a 60%,#9d1b3d)", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>rəqəmsal xatirə</span> yaradın
          </h1>
          <p className="lg-rise" style={{ maxWidth: 520, margin: "26px auto 0", fontSize: "clamp(16px,2vw,18px)", lineHeight: 1.65, color: "#6f5b60", animationDelay: ".12s" }}>
            Foto, video, musiqi və sevgi məktublarını bir yerə yığın — saniyələr içində özünüzə məxsus hədiyyə linki və QR kod əldə edin.
          </p>
          <div className="lg-rise" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, flexWrap: "wrap", marginTop: 34, animationDelay: ".18s" }}>
            <Link href="/auth/signup" className="lg-btn-cta" style={{ textDecoration: "none", fontSize: 16, color: "#fff", padding: "15px 30px", borderRadius: 13, background: "linear-gradient(135deg,#c12a4f,#9d1b3d)", boxShadow: "0 14px 30px -12px rgba(157,27,61,0.85)" }}>Başlayın</Link>
            <a href="#templates" className="lg-btn-ghost" style={{ textDecoration: "none", fontSize: 16, color: "#2a1c20", padding: "15px 28px", borderRadius: 13, background: "#fff", border: "1px solid rgba(42,28,32,0.12)" }}>Şablonlara bax</a>
          </div>
          <div className="lg-rise" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginTop: 24, fontSize: 14, color: "#9d8388", animationDelay: ".24s" }}>
            <span style={{ display: "inline-flex" }}>
              <span style={{ width: 22, height: 22, borderRadius: "50%", background: "linear-gradient(135deg,#f3a8be,#d9436a)", border: "2px solid #fbf3ee" }} />
              <span style={{ width: 22, height: 22, borderRadius: "50%", background: "linear-gradient(135deg,#f7c98e,#d99a3a)", border: "2px solid #fbf3ee", marginLeft: -8 }} />
              <span style={{ width: 22, height: 22, borderRadius: "50%", background: "linear-gradient(135deg,#c4a8f3,#8a5ad9)", border: "2px solid #fbf3ee", marginLeft: -8 }} />
            </span>
            <span>
              <b style={{ color: "#c12a4f", fontWeight: 600 }}>2,400+</b> cütlük artıq öz hekayəsini yaratdı
            </span>
          </div>
        </div>

        {/* PHONE MOCKUP */}
        <div className="lg-rise" style={{ position: "relative", maxWidth: 340, margin: "64px auto 0", animationDelay: ".3s" }}>
          <div style={{ position: "absolute", inset: "-14% -8% 4%", background: "radial-gradient(60% 55% at 50% 38%, rgba(217,67,106,0.34), transparent 70%)", filter: "blur(8px)" }} />
          <div className="lg-phone" style={{ position: "relative", width: 300, margin: "0 auto", padding: 11, borderRadius: 46, background: "linear-gradient(160deg,#2c2024,#191215)", boxShadow: "0 40px 80px -30px rgba(58,28,38,0.7), inset 0 1px 2px rgba(255,255,255,0.12)" }}>
            <div style={{ position: "absolute", top: 22, left: "50%", transform: "translateX(-50%)", width: 96, height: 26, background: "#191215", borderRadius: "0 0 16px 16px", zIndex: 3 }} />
            <div style={{ position: "relative", borderRadius: 36, overflow: "hidden", background: "#fff", aspectRatio: "9/18.5" }}>
              <div style={{ position: "relative", height: "38%", background: "linear-gradient(150deg,#f7a8c0,#d9436a 70%,#9d1b3d)", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, background: "radial-gradient(70% 60% at 70% 20%, rgba(255,235,225,0.5), transparent 60%)" }} />
                <span style={{ position: "absolute", right: 16, bottom: 14, color: "rgba(255,255,255,0.92)", fontSize: 26 }}>♥</span>
              </div>
              <div style={{ padding: "16px 16px 0" }}>
                <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 22, lineHeight: 1, color: "#2a1c20" }}>Aysel &amp; Tural</div>
                <div style={{ fontSize: 11, color: "#c12a4f", marginTop: 4, letterSpacing: ".04em" }}>Sevgi hekayəmiz</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 7, marginTop: 13 }}>
                  {[["482", "GÜN"], ["14", "AY"], ["1", "İL"]].map(([num, label]) => (
                    <div key={label} style={{ textAlign: "center", padding: "10px 4px", borderRadius: 11, background: "#fdeef2" }}>
                      <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 19, color: "#c12a4f" }}>{num}</div>
                      <div style={{ fontSize: 8, letterSpacing: ".14em", color: "#b3909a", marginTop: 2 }}>{label}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 7, marginTop: 9 }}>
                  <div style={{ aspectRatio: "1", borderRadius: 9, background: "linear-gradient(140deg,#f7d0da,#eeb0c0)" }} />
                  <div style={{ aspectRatio: "1", borderRadius: 9, background: "linear-gradient(140deg,#f7e2c8,#eccba0)" }} />
                  <div style={{ aspectRatio: "1", borderRadius: 9, background: "linear-gradient(140deg,#e6d0f0,#cbb0e6)" }} />
                </div>
                <div style={{ textAlign: "center", marginTop: 13, fontSize: 9, color: "#bfa6ab", letterSpacing: ".03em" }}>lovegift.az/aysel-tural</div>
              </div>
            </div>
          </div>
          <div className="lg-bob" style={{ position: "absolute", top: "24%", left: -10, display: "flex", alignItems: "center", gap: 8, padding: "9px 13px", background: "#fff", borderRadius: 13, boxShadow: "0 16px 30px -14px rgba(58,28,38,0.4)", fontSize: 12, fontWeight: 500 }}>
            <span style={{ display: "inline-flex", width: 24, height: 24, alignItems: "center", justifyContent: "center", borderRadius: 8, background: "#fdeef2", color: "#c12a4f" }}>♪</span>
            Musiqi əlavə et
          </div>
          <div className="lg-bob" style={{ position: "absolute", bottom: "18%", right: -6, display: "flex", alignItems: "center", gap: 8, padding: "9px 13px", background: "#fff", borderRadius: 13, boxShadow: "0 16px 30px -14px rgba(58,28,38,0.4)", fontSize: 12, fontWeight: 500, animationDelay: ".8s", animationDuration: "4.6s" }}>
            <span style={{ display: "inline-flex", width: 24, height: 24, alignItems: "center", justifyContent: "center", borderRadius: 8, background: "#e8f3ee", color: "#2f8f63" }}>✓</span>
            QR kod hazırdır
          </div>
        </div>
      </header>

      {/* ====================== HOW IT WORKS ====================== */}
      <section style={{ position: "relative", padding: sectionPad, textAlign: "center", background: "#fbf3ee" }}>
        <Reveal>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: ".34em", color: "#c12a4f", textTransform: "uppercase", marginBottom: 14 }}>Necə işləyir</div>
          <h2 style={{ fontFamily: serif, fontWeight: 600, fontSize: "clamp(34px,5vw,52px)", margin: 0 }}>4 addımda hazır hədiyyə</h2>
          <p style={{ maxWidth: 480, margin: "16px auto 0", color: "#6f5b60", fontSize: 16, lineHeight: 1.6 }}>Texniki bilik tələb olunmur — hər addım 2 dəqiqədən az çəkir.</p>
        </Reveal>
        <Reveal delay={0.1} style={{ position: "relative", maxWidth: 960, margin: "56px auto 0" }}>
          <div className="grid grid-cols-2 md:grid-cols-4" style={{ gap: 26 }}>
            <div className="hidden md:block" style={{ position: "absolute", top: 27, left: "12%", right: "12%", height: 1, background: "repeating-linear-gradient(90deg,rgba(193,42,79,0.3) 0 6px, transparent 6px 12px)" }} />
            {steps.map((s) => (
              <div key={s.n} style={{ position: "relative" }}>
                <div
                  style={{
                    width: 54,
                    height: 54,
                    margin: "0 auto",
                    borderRadius: "50%",
                    background: s.n === 4 ? "linear-gradient(135deg,#c12a4f,#9d1b3d)" : "#fff",
                    border: s.n === 4 ? "none" : "1px solid rgba(193,42,79,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: serif,
                    fontWeight: 700,
                    fontSize: 22,
                    color: s.n === 4 ? "#fff" : "#c12a4f",
                    boxShadow: s.n === 4 ? "0 10px 24px -10px rgba(157,27,61,0.8)" : "0 8px 20px -12px rgba(157,27,61,0.5)",
                  }}
                >
                  {s.n}
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 600, margin: "18px 0 8px" }}>{s.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.55, color: "#8d767b", margin: 0 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ====================== FEATURES ====================== */}
      <section id="features" style={{ position: "relative", padding: sectionPad, background: "#fdf3ec", borderTop: "1px solid rgba(42,28,32,0.05)" }}>
        <Reveal style={{ textAlign: "center" }}>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: ".34em", color: "#c12a4f", textTransform: "uppercase", marginBottom: 14 }}>Xüsusiyyətlər</div>
          <h2 style={{ fontFamily: serif, fontWeight: 600, fontSize: "clamp(34px,5vw,52px)", margin: 0 }}>Hər detal düşünülüb</h2>
          <p style={{ maxWidth: 500, margin: "16px auto 0", color: "#6f5b60", fontSize: 16, lineHeight: 1.6 }}>Sadə hədiyyədən tam fərdiləşdirilmiş təcrübəyə qədər hər şey bir platformada.</p>
        </Reveal>
        <Reveal delay={0.08} style={{ maxWidth: 1040, margin: "56px auto 0" }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: 20 }}>
            {features.map((f) => (
              <div key={f.title} className="lg-card" style={{ padding: 28, borderRadius: 20, background: "#fff", border: "1px solid rgba(42,28,32,0.07)" }}>
                <div style={{ width: 46, height: 46, borderRadius: 13, background: f.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, color: f.color }}>{f.icon}</div>
                <h3 style={{ fontFamily: serif, fontWeight: 600, fontSize: 23, margin: "18px 0 8px" }}>{f.title}</h3>
                <p style={{ fontSize: 14.5, lineHeight: 1.6, color: "#8d767b", margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ====================== TEMPLATES ====================== */}
      <section id="templates" style={{ position: "relative", padding: sectionPad, textAlign: "center", background: "#fef7f8" }}>
        <Reveal>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: ".34em", color: "#c12a4f", textTransform: "uppercase", marginBottom: 14 }}>Kateqoriyalar</div>
          <h2 style={{ fontFamily: serif, fontWeight: 600, fontSize: "clamp(34px,5vw,52px)", margin: 0 }}>Hər an üçün uyğun dizayn</h2>
          <p style={{ maxWidth: 520, margin: "16px auto 0", color: "#6f5b60", fontSize: 16, lineHeight: 1.6 }}>6 kateqoriyadan seçin, rəngləri və düzülüşü öz zövqünüzə uyğunlaşdırın.</p>
        </Reveal>
        <Reveal delay={0.08} style={{ maxWidth: 1000, margin: "54px auto 0" }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: 16, textAlign: "left" }}>
            {categories.map((c) => (
              <div key={c.name} className="lg-card" style={{ display: "flex", alignItems: "center", gap: 16, padding: 18, borderRadius: 18, background: "#fff", border: "1px solid rgba(42,28,32,0.07)", cursor: "pointer" }}>
                <div style={{ flexShrink: 0, width: 52, height: 52, borderRadius: 14, background: c.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, boxShadow: `0 12px 24px -14px ${c.shadow}` }}>{c.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 style={{ fontFamily: serif, fontWeight: 600, fontSize: 19, margin: 0, color: "#2a1c20" }}>{c.name}</h3>
                  <p style={{ fontSize: 13, color: "#8d767b", margin: "3px 0 0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {c.desc} · <span style={{ color: c.color, fontWeight: 600 }}>{c.count}</span>
                  </p>
                </div>
                <span style={{ flexShrink: 0, color: "#c9b6bb", fontSize: 18 }}>›</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ====================== TESTIMONIALS ====================== */}
      <section style={{ position: "relative", padding: sectionPad, textAlign: "center", background: "#fdf3ec", borderTop: "1px solid rgba(42,28,32,0.05)" }}>
        <Reveal>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: ".34em", color: "#c12a4f", textTransform: "uppercase", marginBottom: 14 }}>Rəylər</div>
          <h2 style={{ fontFamily: serif, fontWeight: 600, fontSize: "clamp(34px,5vw,52px)", margin: 0 }}>İstifadəçilərimiz nə deyir</h2>
        </Reveal>
        <Reveal delay={0.08} style={{ maxWidth: 1020, margin: "52px auto 0" }}>
          <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 20, textAlign: "left" }}>
            {testimonials.map((t) => (
              <div key={t.name} style={{ padding: 30, borderRadius: 20, background: "#fff", border: "1px solid rgba(42,28,32,0.07)" }}>
                <div style={{ color: "#e0a23a", fontSize: 15, letterSpacing: 2 }}>★★★★★</div>
                <p style={{ fontFamily: serif, fontStyle: "italic", fontSize: 19, lineHeight: 1.55, color: "#43323a", margin: "16px 0 22px" }}>“{t.text}”</p>
                <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                  <span style={{ width: 38, height: 38, borderRadius: "50%", background: t.av, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 600, fontSize: 15 }}>{t.initial}</span>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: "#9d8388" }}>{t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ====================== PRICING ====================== */}
      <section id="pricing" style={{ position: "relative", padding: sectionPad, textAlign: "center", background: "#fef7f8" }}>
        <Reveal>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: ".34em", color: "#c12a4f", textTransform: "uppercase", marginBottom: 14 }}>Planlar</div>
          <h2 style={{ fontFamily: serif, fontWeight: 600, fontSize: "clamp(34px,5vw,52px)", margin: 0 }}>Sizə uyğun planı seçin</h2>
          <p style={{ maxWidth: 460, margin: "16px auto 0", color: "#6f5b60", fontSize: 16, lineHeight: 1.6 }}>İstənilən vaxt planınızı yüksəldə bilərsiniz.</p>
        </Reveal>
        <Reveal delay={0.08} style={{ maxWidth: 980, margin: "54px auto 0" }}>
          <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 20, alignItems: "start", textAlign: "left" }}>
            {/* Free */}
            <div style={{ padding: "32px 28px", borderRadius: 22, background: "#fff", border: "1px solid rgba(42,28,32,0.09)" }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#6f5b60" }}>Azad</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, margin: "14px 0 6px" }}>
                <span style={{ fontFamily: serif, fontWeight: 700, fontSize: 46, lineHeight: 1 }}>0</span>
                <span style={{ fontSize: 22, color: "#8d767b" }}>₼</span>
              </div>
              <div style={{ fontSize: 13.5, color: "#9d1b3d", marginBottom: 22 }}>Sınamaq üçün ideal başlanğıc</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 13, fontSize: 14.5, color: "#5a474c", marginBottom: 26 }}>
                {["1 sayt", "Məhdud foto (5)", "Platform watermarkı"].map((x) => (
                  <div key={x} style={{ display: "flex", gap: 10, alignItems: "center" }}><span style={{ color: "#c12a4f" }}>✓</span>{x}</div>
                ))}
              </div>
              <Link href="/auth/signup" className="lg-plan-btn" style={{ display: "block", textAlign: "center", textDecoration: "none", fontSize: 15, fontWeight: 500, color: "#2a1c20", padding: 13, borderRadius: 12, border: "1px solid rgba(42,28,32,0.16)" }}>Pulsuz başla</Link>
            </div>
            {/* Standard (popular) */}
            <div style={{ position: "relative", padding: "34px 28px", borderRadius: 22, background: "#fff", border: "1.5px solid #c12a4f", boxShadow: "0 30px 60px -30px rgba(157,27,61,0.5)", transform: "translateY(-8px)" }}>
              <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", padding: "6px 16px", borderRadius: 999, background: "linear-gradient(135deg,#c12a4f,#9d1b3d)", color: "#fff", fontSize: 12, fontWeight: 600, letterSpacing: ".04em", boxShadow: "0 8px 18px -8px rgba(157,27,61,0.8)" }}>ən populyar</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#c12a4f" }}>Standart</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, margin: "14px 0 6px" }}>
                <span style={{ fontFamily: serif, fontWeight: 700, fontSize: 46, lineHeight: 1 }}>5–10</span>
                <span style={{ fontSize: 22, color: "#8d767b" }}>₼</span>
              </div>
              <div style={{ fontSize: 13.5, color: "#9d1b3d", marginBottom: 22 }}>Əksər istifadəçilər üçün uyğun</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 13, fontSize: 14.5, color: "#5a474c", marginBottom: 26 }}>
                {["Çoxlu sayt", "Musiqi əlavə etmə", "QR kod", "Bütün şablonlar"].map((x) => (
                  <div key={x} style={{ display: "flex", gap: 10, alignItems: "center" }}><span style={{ color: "#c12a4f" }}>✓</span>{x}</div>
                ))}
              </div>
              <Link href="/auth/signup" className="lg-plan-cta" style={{ display: "block", textAlign: "center", textDecoration: "none", fontSize: 15, fontWeight: 500, color: "#fff", padding: 13, borderRadius: 12, background: "linear-gradient(135deg,#c12a4f,#9d1b3d)", boxShadow: "0 12px 26px -10px rgba(157,27,61,0.8)" }}>Standartı seç</Link>
            </div>
            {/* Premium */}
            <div style={{ padding: "32px 28px", borderRadius: 22, background: "#fff", border: "1px solid rgba(42,28,32,0.09)" }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#6f5b60" }}>Premium</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, margin: "14px 0 6px" }}>
                <span style={{ fontFamily: serif, fontWeight: 700, fontSize: 46, lineHeight: 1 }}>20–30</span>
                <span style={{ fontSize: 22, color: "#8d767b" }}>₼</span>
              </div>
              <div style={{ fontSize: 13.5, color: "#9d1b3d", marginBottom: 22 }}>Limitsiz imkanlar və AI</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 13, fontSize: 14.5, color: "#5a474c", marginBottom: 26 }}>
                {["Limitsiz media", "AI funksiyalar", "Reklamsız", "Premium şablonlar"].map((x) => (
                  <div key={x} style={{ display: "flex", gap: 10, alignItems: "center" }}><span style={{ color: "#c12a4f" }}>✓</span>{x}</div>
                ))}
              </div>
              <Link href="/auth/signup" className="lg-plan-btn" style={{ display: "block", textAlign: "center", textDecoration: "none", fontSize: 15, fontWeight: 500, color: "#2a1c20", padding: 13, borderRadius: 12, border: "1px solid rgba(42,28,32,0.16)" }}>Premiuma keç</Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ====================== FAQ ====================== */}
      <section id="faq" style={{ position: "relative", padding: sectionPad, background: "#fdf3ec", borderTop: "1px solid rgba(42,28,32,0.05)" }}>
        <Reveal style={{ textAlign: "center" }}>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: ".34em", color: "#c12a4f", textTransform: "uppercase", marginBottom: 14 }}>Suallar</div>
          <h2 style={{ fontFamily: serif, fontWeight: 600, fontSize: "clamp(34px,5vw,52px)", margin: 0 }}>Tez-tez verilən suallar</h2>
        </Reveal>
        <Reveal delay={0.08} style={{ maxWidth: 720, margin: "48px auto 0" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} style={{ background: "#fff", border: "1px solid rgba(42,28,32,0.08)", borderRadius: 16, overflow: "hidden" }}>
                  <button
                    onClick={() => setOpenFaq(open ? -1 : i)}
                    style={{ display: "flex", width: "100%", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "20px 24px", cursor: "pointer", fontSize: 16.5, fontWeight: 500, background: "transparent", border: "none", textAlign: "left", color: "inherit", fontFamily: "inherit" }}
                  >
                    <span>{f.q}</span>
                    <span style={{ color: "#c12a4f", fontSize: 20, transition: "transform .3s", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}>⌄</span>
                  </button>
                  {open && (
                    <div style={{ padding: "0 24px 22px", fontSize: 15, lineHeight: 1.65, color: "#8d767b" }}>{f.a}</div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* ====================== CTA ====================== */}
      {/* <section style={{ padding: "clamp(40px,6vw,72px) clamp(20px,5vw,64px) 0", background: "#fdf3ec" }}>
        <Reveal style={{ position: "relative", maxWidth: 1080, margin: "0 auto" }}>
          <div style={{ position: "relative", padding: "clamp(54px,7vw,86px) 32px", borderRadius: 30, overflow: "hidden", textAlign: "center", background: "linear-gradient(125deg,#c12a4f,#9d1b3d)" }}>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(60% 80% at 80% 10%, rgba(255,255,255,0.16), transparent 60%)" }} />
            <span className="lg-float" style={{ position: "absolute", left: "12%", top: "30%", color: "rgba(255,255,255,0.4)", fontSize: 16, animationDelay: "1s", animationDuration: "11s" }}>♥</span>
            <span className="lg-float" style={{ position: "absolute", right: "14%", top: "60%", color: "rgba(255,255,255,0.3)", fontSize: 13, animationDelay: "4s", animationDuration: "9s" }}>♥</span>
            <div style={{ position: "relative" }}>
              <h2 style={{ fontFamily: serif, fontWeight: 600, fontSize: "clamp(32px,5vw,52px)", color: "#fff", margin: 0, lineHeight: 1.1 }}>Sevdiyiniz şəxsi bu gün təəccübləndirin</h2>
              <p style={{ maxWidth: 480, margin: "18px auto 0", color: "rgba(255,255,255,0.86)", fontSize: 17, lineHeight: 1.6 }}>Qeydiyyatdan keçin və 2 dəqiqəyə ilk hədiyyə saytınızı yaradın.</p>
              <Link href="/auth/signup" className="lg-cta-white" style={{ display: "inline-block", marginTop: 32, textDecoration: "none", fontSize: 16, fontWeight: 600, color: "#9d1b3d", padding: "15px 36px", borderRadius: 13, background: "#fff", boxShadow: "0 16px 36px -14px rgba(0,0,0,0.4)" }}>İndi başla — pulsuz</Link>
            </div>
          </div>
        </Reveal>
      </section> */}

      {/* ====================== FOOTER ====================== */}
      <footer style={{ background: "#fdf3ec", padding: "54px clamp(20px,5vw,64px) 40px" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, flexWrap: "wrap", paddingTop: 36, borderTop: "1px solid rgba(42,28,32,0.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <span style={{ display: "inline-flex", width: 28, height: 28, alignItems: "center", justifyContent: "center", borderRadius: 8, background: "linear-gradient(135deg,#c12a4f,#9d1b3d)", color: "#fff", fontSize: 14 }}>♥</span>
            <span style={{ fontFamily: serif, fontWeight: 700, fontSize: 21 }}>LoveGift<span style={{ color: "#c12a4f" }}>.az</span></span>
          </div>
          <div style={{ display: "flex", gap: 26, fontSize: 14, color: "#8d767b" }}>
            <a href="#features" style={{ textDecoration: "none", color: "inherit" }}>Xüsusiyyətlər</a>
            <a href="#templates" style={{ textDecoration: "none", color: "inherit" }}>Şablonlar</a>
            <a href="#pricing" style={{ textDecoration: "none", color: "inherit" }}>Qiymətlər</a>
            <a href="#faq" style={{ textDecoration: "none", color: "inherit" }}>Suallar</a>
          </div>
          <div style={{ fontSize: 13, color: "#a9979c" }}>© 2026 LoveGift.az — Sevgi ilə ♥</div>
        </div>
      </footer>
    </div>
  );
}
