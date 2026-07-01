"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { WeddingReveal } from "@/components/template/layouts/WeddingReveal";
import { ET, sel, pad, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

/* toy-nisan palette (blush engagement) */
const BG =
  "radial-gradient(680px 420px at 50% -6%,rgba(201,139,122,.18),transparent 62%),linear-gradient(180deg,#FBF1EE,#F7EBE7 35%,#F2DDD8)";
const ROSE = "#C98B7A";
const ROSE2 = "#B5705F";
const WINE = "#7A4A4A";
const GOLD = "#D9AE8C";
const MUTED = "#A98377";
const LINE = "rgba(201,139,122,.28)";
const LINE2 = "rgba(201,139,122,.5)";

const Gilt = () => (
  <div
    style={{
      height: 5,
      background: `linear-gradient(90deg,transparent,${ROSE},${GOLD},${ROSE},transparent)`,
    }}
  />
);

const Eyebrow = ({ children }: { children: string }) => (
  <div style={{ fontSize: 10.5, letterSpacing: 4, textTransform: "uppercase", color: ROSE2, marginBottom: 8 }}>
    {children}
  </div>
);

const Ring = () => (
  <div style={{ width: 96, height: 96, margin: "0 auto 22px" }}>
    <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%" }}>
      <circle cx="50" cy="60" r="24" fill="none" stroke={ROSE} strokeWidth="3.5" />
      <circle cx="50" cy="60" r="24" fill="none" stroke={GOLD} strokeWidth="1" opacity="0.7" />
      <path d="M42 36 L50 18 L58 36 Z" fill={ROSE2} />
      <path d="M44 36 L50 24 L56 36 Z" fill="#E8C4A0" />
      <circle cx="50" cy="20" r="3.4" fill="#FBE9DC" stroke={ROSE} strokeWidth="1" />
    </svg>
  </div>
);

export function WeddingEngagementLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;

  return (
    <div style={{ fontFamily: SANS, color: WINE, background: BG }}>
      {ctx.reveal && (
        <WeddingReveal
          ctx={ctx}
          kicker="nişanlandıq"
          label="Aç"
          silk1="#F8E3EC"
          silk2="#EFC6D8"
          accent="#C86B90"
          accent2="#E39BB8"
          text="#83415A"
        />
      )}
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 20px 50px" }}>
        <Gilt />
        <div style={{ border: `1px solid ${LINE}`, borderTop: "none", background: "rgba(255,251,249,.45)" }}>
          {/* COVER */}
          <SectionWrap
            id="cover"
            editable={ctx.editable}
            selected={sel(ctx, "cover")}
            onSelect={ctx.onSectionSelect}
            label="Örtük"
            className="text-center"
            style={{
              padding: compact ? "42px 22px 38px" : "58px 22px 50px",
              borderBottom: `1px solid ${LINE}`,
            }}
          >
            <Ring />
            <ET
              ctx={ctx}
              field={["cover", "kicker"]}
              value={c.cover.kicker}
              style={{
                fontSize: 11,
                letterSpacing: 5,
                textTransform: "uppercase",
                color: MUTED,
                marginBottom: 12,
              }}
            />
            <h1 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 34, color: WINE, lineHeight: 1.05 }}>
              {c.couple.partnerA}
            </h1>
            <span style={{ fontFamily: HAND, fontSize: 40, color: ROSE, lineHeight: 0.7, margin: "4px 0", display: "block" }}>
              ♥
            </span>
            <h1 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 34, color: WINE, lineHeight: 1.05 }}>
              {c.couple.partnerB}
            </h1>
            <ET
              ctx={ctx}
              field={["cover", "title"]}
              value={c.cover.title}
              style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 18, color: ROSE2, marginTop: 16 }}
            />
            <div style={{ fontFamily: HAND, fontSize: 22, color: ROSE, marginTop: 6 }}>
              bu xoşbəxt anı bizimlə bölüş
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
            style={{ padding: "40px 22px", borderBottom: `1px solid ${LINE}` }}
          >
            <Eyebrow>Mərasimə qədər</Eyebrow>
            <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 26, color: WINE }}>Geri sayım</h2>
            <div style={{ display: "flex", justifyContent: "center", gap: 9, marginTop: 24 }}>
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
                    maxWidth: 78,
                    border: `1px solid ${LINE}`,
                    borderRadius: "50px 50px 14px 14px",
                    padding: "16px 6px",
                    background: "linear-gradient(180deg,rgba(255,255,255,.6),rgba(247,235,231,.4))",
                  }}
                >
                  <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 32, color: ROSE2, lineHeight: 1 }}>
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

          {/* FAMILY INVITE — letter */}
          <SectionWrap
            id="letter"
            editable={ctx.editable}
            selected={sel(ctx, "letter")}
            onSelect={ctx.onSectionSelect}
            label="Dəvət"
            className="text-center"
            style={{
              padding: "40px 22px",
              borderBottom: `1px solid ${LINE}`,
              background: "linear-gradient(180deg,rgba(201,139,122,.07),transparent)",
            }}
          >
            <Eyebrow>Ailəvi dəvət</Eyebrow>
            <ET
              ctx={ctx}
              tag="h2"
              field={["letter", "title"]}
              value={c.letter.title}
              style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 26, color: WINE }}
            />
            <div
              style={{
                marginTop: 18,
                border: `1px solid ${LINE}`,
                borderRadius: 18,
                padding: "24px 20px",
                background: "rgba(255,251,249,.6)",
              }}
            >
              <ET
                ctx={ctx}
                tag="p"
                field={["letter", "body"]}
                value={c.letter.body}
                style={{ fontFamily: SERIF, fontSize: 18, lineHeight: 1.7, color: WINE }}
              />
            </div>
          </SectionWrap>

          {/* DETAILS — map */}
          <SectionWrap
            id="map"
            editable={ctx.editable}
            selected={sel(ctx, "map")}
            onSelect={ctx.onSectionSelect}
            label="Ünvan"
            style={{ padding: "40px 22px", borderBottom: `1px solid ${LINE}` }}
          >
            <div style={{ textAlign: "center" }}>
              <Eyebrow>Təfərrüatlar</Eyebrow>
              <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 26, color: WINE }}>Nə vaxt, harada</h2>
            </div>
            <div style={{ marginTop: 20 }}>
              {[
                ["📅", "Tarix", ctx.startLabel, "Şənbə"],
                ["🕖", "Saat", "18:00", "Qarşılanma 17:30"],
                ["📍", "Məkan", c.map.label, "Bakı"],
                ["👗", "Geyim", "Zərif / Axşam", "Pudra və krem tonlar"],
              ].map(([ic, k, v, x], i, arr) => (
                <div
                  key={k}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "16px 0",
                    borderBottom: i === arr.length - 1 ? "none" : `1px solid ${LINE}`,
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      flex: "0 0 44px",
                      borderRadius: "50%",
                      border: `1px solid ${LINE2}`,
                      display: "grid",
                      placeItems: "center",
                      fontSize: 18,
                      color: ROSE2,
                      background: "rgba(255,255,255,.5)",
                    }}
                  >
                    {ic}
                  </div>
                  <div>
                    <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: MUTED }}>{k}</div>
                    <div style={{ fontFamily: SERIF, fontSize: 19, color: WINE, marginTop: 2 }}>{v}</div>
                    <div style={{ fontSize: 12, color: MUTED, marginTop: 1 }}>{x}</div>
                  </div>
                </div>
              ))}
            </div>
          </SectionWrap>

          {/* GALLERY */}
          <SectionWrap
            id="gallery"
            editable={ctx.editable}
            selected={sel(ctx, "gallery")}
            onSelect={ctx.onSectionSelect}
            label="Qalereya"
            className="text-center"
            style={{ padding: "40px 22px", borderBottom: `1px solid ${LINE}` }}
          >
            <Eyebrow>Anlarımız</Eyebrow>
            <ET
              ctx={ctx}
              tag="h2"
              field={["gallery", "title"]}
              value={c.gallery.title}
              style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 26, color: WINE }}
            />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 20 }}>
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
                    aspectRatio: i === 0 ? "16/10" : "3/4",
                    border: `1px dashed ${LINE2}`,
                    borderRadius: 14,
                    overflow: "hidden",
                    background: "rgba(255,255,255,.35)",
                    cursor: ctx.editable ? "pointer" : "default",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              ))}
            </div>
          </SectionWrap>

          {/* RSVP — video */}
          <SectionWrap
            id="video"
            editable={ctx.editable}
            selected={sel(ctx, "video")}
            onSelect={ctx.onSectionSelect}
            label="RSVP"
            className="text-center"
            style={{ padding: "40px 22px", borderBottom: `1px solid ${LINE}` }}
          >
            <Eyebrow>İştirakını təsdiqlə</Eyebrow>
            <ET
              ctx={ctx}
              tag="h2"
              field={["video", "title"]}
              value={c.video.title}
              style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 26, color: WINE }}
            />
            <p style={{ fontSize: 13.5, lineHeight: 1.75, color: MUTED, maxWidth: 330, margin: "14px auto 0" }}>
              Zəhmət olmasa 1 Sentyabra qədər cavab ver.
            </p>
            <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
              <div
                style={{
                  flex: 1,
                  fontWeight: 600,
                  fontSize: 13,
                  padding: 14,
                  borderRadius: 30,
                  background: `linear-gradient(135deg,${ROSE},${ROSE2})`,
                  color: "#fff",
                  boxShadow: "0 10px 24px -12px rgba(181,112,95,.8)",
                }}
              >
                Məmnuniyyətlə ♥
              </div>
              <div
                style={{
                  flex: 1,
                  fontWeight: 600,
                  fontSize: 13,
                  padding: 14,
                  borderRadius: 30,
                  background: "transparent",
                  color: WINE,
                  border: `1px solid ${LINE2}`,
                }}
              >
                Gələ bilmərəm
              </div>
            </div>
            <div style={{ fontSize: 11.5, color: MUTED, marginTop: 14 }}>Sualların var? · +994 55 247 99 60</div>
          </SectionWrap>

          {/* FOOT */}
          <SectionWrap
            id="final"
            editable={ctx.editable}
            selected={sel(ctx, "final")}
            onSelect={ctx.onSectionSelect}
            label="Son mesaj"
            className="text-center"
            style={{ padding: "34px 22px 8px" }}
          >
            <ET
              ctx={ctx}
              tag="p"
              field={["final", "message"]}
              value={c.final.message}
              style={{ fontFamily: HAND, fontSize: 24, color: ROSE2 }}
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
