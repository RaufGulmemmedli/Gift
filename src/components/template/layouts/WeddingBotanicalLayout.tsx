"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { WeddingReveal } from "@/components/template/layouts/WeddingReveal";
import { ET, sel, pad, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

/* toy-botanika palette (sage garden) */
const BG =
  "radial-gradient(620px 420px at 50% -6%,rgba(126,154,110,.18),transparent 62%),linear-gradient(180deg,#FBFCF7,#F4F6EF 35%,#E7EEDF)";
const INK = "#3A4A38";
const INK2 = "#54664F";
const SAGE = "#7E9A6E";
const SAGE2 = "#5E7A4E";
const GOLD = "#B8A36A";
const MUTED = "#7C8A74";
const LINE = "rgba(126,154,110,.30)";
const LINE2 = "rgba(126,154,110,.55)";

const Eyebrow = ({ children }: { children: string }) => (
  <div
    style={{
      fontSize: 10.5,
      letterSpacing: 4,
      textTransform: "uppercase",
      color: SAGE2,
      marginBottom: 8,
    }}
  >
    <span style={{ color: SAGE, opacity: 0.7, margin: "0 8px" }}>❧</span>
    {children}
    <span style={{ color: SAGE, opacity: 0.7, margin: "0 8px" }}>❧</span>
  </div>
);

const Wreath = () => (
  <div style={{ width: 140, height: 90, margin: "0 auto 18px" }}>
    <svg viewBox="0 0 140 90" style={{ width: "100%", height: "100%" }}>
      <g stroke={SAGE} strokeWidth="1.5" fill="none">
        <path d="M70 80 C30 80 16 50 22 22" />
        <path d="M70 80 C110 80 124 50 118 22" />
      </g>
      <g fill={SAGE} opacity="0.8">
        <ellipse cx="28" cy="44" rx="8" ry="3.6" transform="rotate(60 28 44)" />
        <ellipse cx="34" cy="62" rx="8" ry="3.6" transform="rotate(40 34 62)" />
        <ellipse cx="24" cy="30" rx="7" ry="3.2" transform="rotate(74 24 30)" />
        <ellipse cx="112" cy="44" rx="8" ry="3.6" transform="rotate(-60 112 44)" />
        <ellipse cx="106" cy="62" rx="8" ry="3.6" transform="rotate(-40 106 62)" />
        <ellipse cx="116" cy="30" rx="7" ry="3.2" transform="rotate(-74 116 30)" />
      </g>
      <circle cx="70" cy="20" r="4" fill={GOLD} />
    </svg>
  </div>
);

export function WeddingBotanicalLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;
  const body = c.letter.body || "";
  const firstLetter = body.charAt(0);
  const rest = body.slice(1);

  return (
    <div style={{ fontFamily: SANS, color: INK, background: BG }}>
      {ctx.reveal && (
        <WeddingReveal
          ctx={ctx}
          kicker="təbiətlə bir sevgi"
          label="Dəvətə"
          silk1="#E6EDDD"
          silk2="#CBD8B8"
          accent="#6E8E5A"
          accent2="#9FB884"
          text="#3F5A34"
        />
      )}
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 20px 50px" }}>
        <div style={{ background: "rgba(251,252,247,.5)", border: `1px solid ${LINE}` }}>
          {/* COVER */}
          <SectionWrap
            id="cover"
            editable={ctx.editable}
            selected={sel(ctx, "cover")}
            onSelect={ctx.onSectionSelect}
            label="Örtük"
            className="text-center"
            style={{
              padding: compact ? "44px 22px 40px" : "64px 22px 50px",
              borderBottom: `1px solid ${LINE}`,
            }}
          >
            <Wreath />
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
            <h1 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 34, color: INK, lineHeight: 1.05 }}>
              {c.couple.partnerA}
            </h1>
            <span
              style={{
                fontFamily: HAND,
                fontSize: 42,
                color: SAGE,
                lineHeight: 0.7,
                margin: "2px 0",
                display: "block",
              }}
            >
              &amp;
            </span>
            <h1 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 34, color: INK, lineHeight: 1.05 }}>
              {c.couple.partnerB}
            </h1>
            <ET
              ctx={ctx}
              field={["cover", "title"]}
              value={c.cover.title}
              style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 18, color: SAGE2, marginTop: 16 }}
            />
            <div style={{ fontFamily: HAND, fontSize: 21, color: SAGE, marginTop: 6 }}>
              birlikdə böyüyürük
            </div>
          </SectionWrap>

          {/* LETTER */}
          <SectionWrap
            id="letter"
            editable={ctx.editable}
            selected={sel(ctx, "letter")}
            onSelect={ctx.onSectionSelect}
            label="Məktub"
            className="text-center"
            style={{
              padding: "42px 22px",
              borderBottom: `1px solid ${LINE}`,
              background: "linear-gradient(180deg,rgba(126,154,110,.08),transparent)",
            }}
          >
            <Eyebrow>Bir neçə söz</Eyebrow>
            <ET
              ctx={ctx}
              tag="h2"
              field={["letter", "title"]}
              value={c.letter.title}
              style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: INK }}
            />
            <div
              style={{
                marginTop: 18,
                border: `1px solid ${LINE}`,
                borderRadius: 16,
                padding: "26px 22px",
                textAlign: "left",
                background: "rgba(255,255,255,.5)",
              }}
            >
              <p style={{ fontFamily: SERIF, fontSize: 18, lineHeight: 1.75, color: INK }}>
                <span
                  style={{
                    fontFamily: SERIF,
                    fontSize: 46,
                    float: "left",
                    lineHeight: 0.8,
                    margin: "4px 10px 0 0",
                    color: SAGE2,
                    fontWeight: 600,
                  }}
                >
                  {firstLetter}
                </span>
                {ctx.editable ? (
                  <ET ctx={ctx} tag="span" field={["letter", "body"]} value={rest} />
                ) : (
                  rest
                )}
              </p>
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
            <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: INK }}>Geri sayım</h2>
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
                    maxWidth: 80,
                    border: `1px solid ${LINE}`,
                    borderRadius: 14,
                    padding: "16px 6px",
                    background: "rgba(255,255,255,.45)",
                  }}
                >
                  <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 32, color: SAGE2, lineHeight: 1 }}>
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

          {/* DETAILS — map */}
          <SectionWrap
            id="map"
            editable={ctx.editable}
            selected={sel(ctx, "map")}
            onSelect={ctx.onSectionSelect}
            label="Ünvan"
            style={{ padding: "42px 22px", borderBottom: `1px solid ${LINE}` }}
          >
            <div style={{ textAlign: "center" }}>
              <Eyebrow>Təfərrüatlar</Eyebrow>
              <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: INK }}>Nə vaxt, harada</h2>
            </div>
            <div style={{ marginTop: 20 }}>
              {[
                ["📅", "Tarix", ctx.startLabel, "Şənbə"],
                ["🌿", "Saat", "17:00", "Gün batımı mərasimi"],
                ["📍", "Məkan", c.map.label, "Bağ ərazisi"],
                ["👗", "Geyim", "Garden chic", "Açıq, təbii tonlar"],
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
                      color: SAGE2,
                      background: "rgba(255,255,255,.5)",
                    }}
                  >
                    {ic}
                  </div>
                  <div>
                    <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: MUTED }}>
                      {k}
                    </div>
                    <div style={{ fontFamily: SERIF, fontSize: 19, color: INK, marginTop: 2 }}>{v}</div>
                    <div style={{ fontSize: 12, color: MUTED, marginTop: 1 }}>{x}</div>
                  </div>
                </div>
              ))}
            </div>
          </SectionWrap>

          {/* GALLERY — polaroids */}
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
              style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: INK }}
            />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 22 }}>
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
                    background: "#fff",
                    padding: "8px 8px 26px",
                    borderRadius: 4,
                    boxShadow: "0 8px 20px -12px rgba(60,74,56,.5)",
                    transform: `rotate(${i % 2 === 0 ? -2 : 2}deg)`,
                    cursor: ctx.editable ? "pointer" : "default",
                  }}
                >
                  <div style={{ aspectRatio: "1/1", borderRadius: 3, overflow: "hidden", border: `1px dashed ${LINE2}` }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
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
              style={{ fontFamily: HAND, fontSize: 24, color: SAGE2 }}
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
      </div>
    </div>
  );
}
