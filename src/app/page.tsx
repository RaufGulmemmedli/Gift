"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { CATEGORIES } from "@/lib/categories";
import { countTemplatesByGroup } from "@/lib/templates";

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

const categories = CATEGORIES.map((c) => {
  const n = countTemplatesByGroup(c.id);
  return { ...c, count: n > 0 ? `${n} şablon` : "tezliklə", available: n > 0 };
});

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

          <div className="lg-phone" style={{ position: "relative", width: 300, margin: "0 auto", padding: 12, borderRadius: 52, background: "linear-gradient(160deg,#3a2c30,#171012)", boxShadow: "0 50px 90px -34px rgba(58,28,38,0.75), inset 0 1px 2px rgba(255,255,255,0.16), inset 0 0 0 2px rgba(0,0,0,0.4)" }}>
            {/* Side buttons */}
            <div style={{ position: "absolute", left: -3, top: 118, width: 3, height: 30, borderRadius: 3, background: "linear-gradient(180deg,#4a3b3f,#241a1d)" }} />
            <div style={{ position: "absolute", left: -3, top: 158, width: 3, height: 52, borderRadius: 3, background: "linear-gradient(180deg,#4a3b3f,#241a1d)" }} />
            <div style={{ position: "absolute", left: -3, top: 222, width: 3, height: 52, borderRadius: 3, background: "linear-gradient(180deg,#4a3b3f,#241a1d)" }} />
            <div style={{ position: "absolute", right: -3, top: 178, width: 3, height: 70, borderRadius: 3, background: "linear-gradient(180deg,#4a3b3f,#241a1d)" }} />

            <div style={{ position: "relative", borderRadius: 42, overflow: "hidden", background: "#fff", aspectRatio: "9/19", boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.06)" }}>
              {/* Dynamic island */}
              <div style={{ position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)", width: 86, height: 26, background: "#0c0809", borderRadius: 999, zIndex: 5 }} />

              {/* Status bar */}
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 44, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 22px", zIndex: 4 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#fff" }}>9:41</span>
                <span style={{ display: "flex", alignItems: "center", gap: 5, color: "#fff", fontSize: 10 }}>
                  <span>📶</span>
                  <span style={{ width: 17, height: 9, borderRadius: 2, border: "1px solid rgba(255,255,255,0.85)", position: "relative", display: "inline-block" }}>
                    <span style={{ position: "absolute", inset: 1, width: "75%", borderRadius: 1, background: "#fff" }} />
                  </span>
                </span>
              </div>

              {/* Cover */}
              <div style={{ position: "relative", height: "34%", background: "linear-gradient(150deg,#f7a8c0,#d9436a 65%,#9d1b3d)", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, background: "radial-gradient(70% 60% at 72% 18%, rgba(255,235,225,0.55), transparent 60%)" }} />
                <span className="lg-float" style={{ position: "absolute", left: 24, top: "46%", color: "rgba(255,255,255,0.55)", fontSize: 11 }}>♥</span>
                <span style={{ position: "absolute", right: 18, bottom: 16, display: "inline-flex", width: 34, height: 34, alignItems: "center", justifyContent: "center", borderRadius: "50%", background: "rgba(255,255,255,0.22)", backdropFilter: "blur(4px)", color: "#fff", fontSize: 16 }}>♥</span>
              </div>

              {/* Avatar */}
              <div style={{ position: "relative", marginTop: -28, textAlign: "center", zIndex: 2 }}>
                <span style={{ display: "inline-flex", width: 58, height: 58, alignItems: "center", justifyContent: "center", borderRadius: "50%", background: "linear-gradient(135deg,#f7c0d2,#d9436a)", border: "3px solid #fff", boxShadow: "0 8px 18px -8px rgba(157,27,61,0.5)", color: "#fff", fontFamily: serif, fontWeight: 700, fontSize: 22 }}>A&amp;T</span>
              </div>

              <div style={{ padding: "8px 18px 0", textAlign: "center" }}>
                <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 21, lineHeight: 1.1, color: "#2a1c20" }}>Aysel &amp; Tural</div>
                <div style={{ fontSize: 10.5, color: "#c12a4f", marginTop: 4, letterSpacing: ".06em", textTransform: "uppercase" }}>Sevgi hekayəmiz</div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 7, marginTop: 14 }}>
                  {[["482", "GÜN"], ["15", "AY"], ["1", "İL"]].map(([num, label]) => (
                    <div key={label} style={{ textAlign: "center", padding: "9px 4px", borderRadius: 12, background: "#fdeef2", border: "1px solid rgba(193,42,79,0.08)" }}>
                      <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 18, color: "#c12a4f", lineHeight: 1 }}>{num}</div>
                      <div style={{ fontSize: 7.5, letterSpacing: ".16em", color: "#b3909a", marginTop: 3 }}>{label}</div>
                    </div>
                  ))}
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 6, marginTop: 10 }}>
                  <div style={{ aspectRatio: "1", borderRadius: 10, background: "linear-gradient(140deg,#f7d0da,#eeb0c0)" }} />
                  <div style={{ aspectRatio: "1", borderRadius: 10, background: "linear-gradient(140deg,#f7e2c8,#eccba0)" }} />
                  <div style={{ aspectRatio: "1", borderRadius: 10, background: "linear-gradient(140deg,#e6d0f0,#cbb0e6)" }} />
                </div>

                {/* Mini music player */}
                <div style={{ display: "flex", alignItems: "center", gap: 9, marginTop: 11, padding: "8px 10px", borderRadius: 12, background: "#faf3f5", border: "1px solid rgba(42,28,32,0.06)" }}>
                  <span style={{ display: "inline-flex", flexShrink: 0, width: 26, height: 26, alignItems: "center", justifyContent: "center", borderRadius: "50%", background: "linear-gradient(135deg,#c12a4f,#9d1b3d)", color: "#fff", fontSize: 11 }}>▶</span>
                  <div style={{ flex: 1, textAlign: "left", minWidth: 0 }}>
                    <div style={{ fontSize: 9.5, fontWeight: 600, color: "#43323a", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>Bizim mahnımız</div>
                    <div style={{ height: 3, marginTop: 4, borderRadius: 3, background: "rgba(193,42,79,0.18)" }}>
                      <div style={{ width: "42%", height: "100%", borderRadius: 3, background: "#c12a4f" }} />
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: 10, fontSize: 8.5, color: "#bfa6ab", letterSpacing: ".04em" }}>lovegift.az/aysel-tural</div>
              </div>
            </div>
          </div>

          <div className="lg-bob" style={{ position: "absolute", top: "22%", left: -14, display: "flex", alignItems: "center", gap: 8, padding: "9px 13px", background: "#fff", borderRadius: 13, boxShadow: "0 16px 30px -14px rgba(58,28,38,0.4)", fontSize: 12, fontWeight: 500 }}>
            <span style={{ display: "inline-flex", width: 24, height: 24, alignItems: "center", justifyContent: "center", borderRadius: 8, background: "#fdeef2", color: "#c12a4f" }}>♪</span>
            Musiqi əlavə et
          </div>
          <div className="lg-bob" style={{ position: "absolute", bottom: "16%", right: -10, display: "flex", alignItems: "center", gap: 8, padding: "9px 13px", background: "#fff", borderRadius: 13, boxShadow: "0 16px 30px -14px rgba(58,28,38,0.4)", fontSize: 12, fontWeight: 500, animationDelay: ".8s", animationDuration: "4.6s" }}>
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
              <Link
                key={c.id}
                href={c.available ? `/admin/templates?category=${c.id}` : "#templates"}
                className="lg-card"
                style={{ display: "flex", alignItems: "center", gap: 16, padding: 18, borderRadius: 18, background: "#fff", border: "1px solid rgba(42,28,32,0.07)", cursor: "pointer", textDecoration: "none", opacity: c.available ? 1 : 0.6 }}
              >
                <div style={{ flexShrink: 0, width: 52, height: 52, borderRadius: 14, background: c.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, boxShadow: `0 12px 24px -14px ${c.shadow}` }}>{c.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 style={{ fontFamily: serif, fontWeight: 600, fontSize: 19, margin: 0, color: "#2a1c20" }}>{c.name}</h3>
                  <p style={{ fontSize: 13, color: "#8d767b", margin: "3px 0 0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {c.desc} · <span style={{ color: c.color, fontWeight: 600 }}>{c.count}</span>
                  </p>
                </div>
                <span style={{ flexShrink: 0, color: "#c9b6bb", fontSize: 18 }}>›</span>
              </Link>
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
