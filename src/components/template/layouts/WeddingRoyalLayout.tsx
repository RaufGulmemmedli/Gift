"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { WeddingReveal } from "@/components/template/layouts/WeddingReveal";
import { ET, sel, pad, SERIF, SANS } from "@/components/template/layouts/_shared";

/* toy-royal-mermer palette (marble + gold foil) */
const BG =
  "radial-gradient(120px 600px at 18% 12%,rgba(183,154,94,.08),transparent 60%),radial-gradient(140px 500px at 82% 78%,rgba(160,140,90,.07),transparent 60%),conic-gradient(from 210deg at 30% 25%,rgba(190,185,172,.35),transparent 30%),conic-gradient(from 40deg at 75% 70%,rgba(190,185,172,.30),transparent 28%),repeating-linear-gradient(115deg,rgba(180,172,155,.10) 0 2px,transparent 2px 38px),linear-gradient(160deg,#F8F6F1,#F3F0EB 40%,#E8E3D8)";
const INK = "#3A352B";
const INK2 = "#5A5446";
const GOLD = "#B79A5E";
const GOLD2 = "#9E8447";
const GOLDLT = "#D8C28A";
const MUTED = "#8C8472";
const LINE = "rgba(183,154,94,.32)";
const LINE2 = "rgba(183,154,94,.55)";

const FOIL = {
  background: "linear-gradient(180deg,#8a743f,#c6ab6e 55%,#7a6536)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
} as const;

const Gilt = () => (
  <div
    style={{
      height: 4,
      background: `linear-gradient(90deg,transparent,${GOLD2},${GOLDLT},${GOLD2},transparent)`,
    }}
  />
);

const Eyebrow = ({ children }: { children: string }) => (
  <div
    style={{ fontSize: 10.5, letterSpacing: 5, textTransform: "uppercase", color: GOLD2, marginBottom: 10 }}
  >
    {children}
  </div>
);

export function WeddingRoyalLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;
  const initials = `${(c.couple.partnerA[0] || "L").toUpperCase()}&${(c.couple.partnerB[0] || "R").toUpperCase()}`;

  return (
    <div style={{ fontFamily: SANS, color: INK, background: BG }}>
      {ctx.reveal && (
        <WeddingReveal ctx={ctx} kicker="sizi dəvət edirik" label="Mərasimə" />
      )}
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 18px 50px" }}>
        <Gilt />
        <div
          style={{
            position: "relative",
            background: "rgba(251,249,244,.55)",
            border: `1px solid ${LINE}`,
            boxShadow: "0 0 0 6px rgba(251,249,244,.4),0 30px 60px -40px rgba(90,80,60,.4)",
          }}
        >
          {/* COVER */}
          <SectionWrap
            id="cover"
            editable={ctx.editable}
            selected={sel(ctx, "cover")}
            onSelect={ctx.onSectionSelect}
            label="Örtük"
            className="text-center"
            style={{
              padding: compact ? "44px 22px 40px" : "60px 22px 52px",
              borderBottom: `1px solid ${LINE}`,
            }}
          >
            <div style={{ width: 120, height: 120, margin: "0 auto 24px" }}>
              <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%" }}>
                <g fill="none" stroke={GOLD} strokeWidth="1.6">
                  <path d="M60 8 C40 18 24 18 18 16 C18 60 30 92 60 112 C90 92 102 60 102 16 C96 18 80 18 60 8 Z" />
                  <path
                    d="M60 16 C44 24 30 24 25 22 C25 58 35 86 60 103 C85 86 95 58 95 22 C90 24 76 24 60 16 Z"
                    opacity="0.6"
                  />
                </g>
                <text
                  x="60"
                  y="70"
                  textAnchor="middle"
                  fontFamily="Cormorant Garamond,serif"
                  fontWeight="700"
                  fontSize="34"
                  fill={GOLD2}
                >
                  {initials}
                </text>
              </svg>
            </div>
            <ET
              ctx={ctx}
              field={["cover", "kicker"]}
              value={c.cover.kicker}
              style={{
                fontSize: 11,
                letterSpacing: 6,
                textTransform: "uppercase",
                color: MUTED,
                margin: "6px 0 12px",
              }}
            />
            <h1
              style={{
                fontFamily: SERIF,
                fontWeight: 700,
                fontSize: 38,
                lineHeight: 1,
                letterSpacing: 0.5,
                ...FOIL,
              }}
            >
              {c.couple.partnerA} &amp; {c.couple.partnerB}
            </h1>
            <ET
              ctx={ctx}
              field={["cover", "title"]}
              value={c.cover.title}
              style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 18, color: INK2, marginTop: 18 }}
            />
            <div style={{ margin: "20px auto 0", maxWidth: 240, color: GOLD, borderTop: `1px solid ${LINE2}`, paddingTop: 14 }}>
              ✦
            </div>
          </SectionWrap>

          {/* COUNTDOWN */}
          <SectionWrap
            id="counter"
            editable={ctx.editable}
            selected={sel(ctx, "counter")}
            onSelect={ctx.onSectionSelect}
            label="Sayğac"
            className="text-center"
            style={{ padding: "42px 22px", borderBottom: `1px solid ${LINE}` }}
          >
            <Eyebrow>Mərasimə qədər</Eyebrow>
            <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 28, letterSpacing: 0.3, ...FOIL }}>
              Təntənəli gün yaxınlaşır
            </h2>
            <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 24 }}>
              {[
                [ctx.days, "Gün"],
                [pad(ctx.hours), "Saat"],
                [pad(ctx.mins), "Dəq"],
                [pad(ctx.secs), "San"],
              ].map(([n, l]) => (
                <div
                  key={l}
                  style={{
                    flex: 1,
                    maxWidth: 80,
                    border: `1px solid ${LINE}`,
                    borderRadius: 12,
                    padding: "16px 6px",
                    background: "linear-gradient(180deg,rgba(255,255,255,.55),rgba(228,222,210,.35))",
                  }}
                >
                  <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 32, color: GOLD2, lineHeight: 1 }}>
                    {n}
                  </div>
                  <div
                    style={{
                      fontSize: 9.5,
                      letterSpacing: 1.5,
                      textTransform: "uppercase",
                      color: MUTED,
                      marginTop: 6,
                    }}
                  >
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </SectionWrap>

          {/* PROGRAM — timeline */}
          <SectionWrap
            id="timeline"
            editable={ctx.editable}
            selected={sel(ctx, "timeline")}
            onSelect={ctx.onSectionSelect}
            label="Proqram"
            className="text-center"
            style={{ padding: "42px 22px", borderBottom: `1px solid ${LINE}` }}
          >
            <Eyebrow>Mərasim proqramı</Eyebrow>
            <ET
              ctx={ctx}
              tag="h2"
              field={["timeline", "title"]}
              value={c.timeline.title}
              style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 28, letterSpacing: 0.3, ...FOIL }}
            />
            <div style={{ marginTop: 22, textAlign: "left" }}>
              {c.timeline.events.map((ev, i, arr) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 18,
                    padding: "16px 0",
                    borderBottom: i === arr.length - 1 ? "none" : `1px solid ${LINE}`,
                    alignItems: "baseline",
                  }}
                >
                  <div
                    style={{
                      fontFamily: SERIF,
                      fontWeight: 600,
                      fontSize: 22,
                      color: GOLD2,
                      width: 70,
                      flex: "0 0 70px",
                      textAlign: "right",
                    }}
                  >
                    {ev.date}
                  </div>
                  <div>
                    <div style={{ fontFamily: SERIF, fontSize: 20, color: INK }}>{ev.title}</div>
                    <div style={{ fontSize: 12, color: MUTED, marginTop: 3 }}>{ev.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </SectionWrap>

          {/* DETAILS — map */}
          <SectionWrap
            id="map"
            editable={ctx.editable}
            selected={sel(ctx, "map")}
            onSelect={ctx.onSectionSelect}
            label="Ünvan"
            className="text-center"
            style={{ padding: "42px 22px", borderBottom: `1px solid ${LINE}` }}
          >
            <Eyebrow>Təfərrüatlar</Eyebrow>
            <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 28, letterSpacing: 0.3, ...FOIL }}>
              Nə vaxt, harada
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 22 }}>
              {[
                ["📅", "Tarix", ctx.startLabel],
                ["🕖", "Saat", "18:00"],
                ["📍", "Məkan", c.map.label],
                ["👔", "Geyim", "Black Tie"],
              ].map(([ic, k, v]) => (
                <div
                  key={k}
                  style={{
                    border: `1px solid ${LINE}`,
                    borderRadius: 14,
                    padding: "18px 14px",
                    background: "rgba(255,255,255,.4)",
                  }}
                >
                  <div style={{ fontSize: 20, color: GOLD2 }}>{ic}</div>
                  <div
                    style={{
                      fontSize: 9.5,
                      letterSpacing: 2,
                      textTransform: "uppercase",
                      color: MUTED,
                      marginTop: 8,
                    }}
                  >
                    {k}
                  </div>
                  <div style={{ fontFamily: SERIF, fontSize: 18, color: INK, marginTop: 3 }}>{v}</div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 13.5, lineHeight: 1.8, color: INK2, maxWidth: 330, margin: "14px auto 0" }}>
              {c.map.label} · Mərasim salonunun qarşısında parking xidməti mövcuddur.
            </p>
          </SectionWrap>

          {/* GALLERY */}
          <SectionWrap
            id="gallery"
            editable={ctx.editable}
            selected={sel(ctx, "gallery")}
            onSelect={ctx.onSectionSelect}
            label="Qalereya"
            className="text-center"
            style={{ padding: "42px 22px", borderBottom: `1px solid ${LINE}` }}
          >
            <Eyebrow>Anlarımız</Eyebrow>
            <ET
              ctx={ctx}
              tag="h2"
              field={["gallery", "title"]}
              value={c.gallery.title}
              style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 28, letterSpacing: 0.3, ...FOIL }}
            />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 9, marginTop: 20 }}>
              {c.gallery.images.map((src, i) => (
                <div
                  key={i}
                  onClick={(e) => {
                    if (ctx.editable) {
                      e.stopPropagation();
                      ctx.triggerUpload("gallery-replace", i);
                    }
                  }}
                  style={{
                    gridColumn: i === 0 ? "1 / -1" : undefined,
                    aspectRatio: i === 0 ? "16/9" : "3/4",
                    border: `1px dashed ${LINE2}`,
                    borderRadius: 10,
                    overflow: "hidden",
                    background: "rgba(255,255,255,.3)",
                    cursor: ctx.editable ? "pointer" : "default",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              ))}
            </div>
          </SectionWrap>

          {/* FOOT */}
          <SectionWrap
            id="final"
            editable={ctx.editable}
            selected={sel(ctx, "final")}
            onSelect={ctx.onSectionSelect}
            label="Son mesaj"
            className="text-center"
            style={{ padding: "36px 22px 8px" }}
          >
            <ET
              ctx={ctx}
              tag="p"
              field={["final", "message"]}
              value={c.final.message}
              style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 20, color: GOLD2 }}
            />
            {!ctx.editable && (
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: MUTED,
                  marginTop: 14,
                  opacity: 0.75,
                }}
              >
                LoveGift.az · {c.couple.partnerA} &amp; {c.couple.partnerB}
              </div>
            )}
          </SectionWrap>
        </div>
        <Gilt />
      </div>
    </div>
  );
}
