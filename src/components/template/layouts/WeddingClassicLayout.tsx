"use client";

import type { ReactNode } from "react";
import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { WeddingReveal } from "@/components/template/layouts/WeddingReveal";
import { ET, sel, pad, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

/* toy-klassik-devetname palette (dark gilt) */
const BG =
  "radial-gradient(700px 420px at 50% -5%,rgba(203,168,92,.14),transparent 60%),linear-gradient(180deg,#0F0C07,#14110B 30%,#181308)";
const GOLD = "#E2C079";
const GOLD2 = "#CBA85C";
const CREAM = "#F4ECD8";
const CREAM2 = "#FBF6EA";
const MUTED = "#A8997B";
const LINE = "rgba(203,168,92,.22)";
const LINE2 = "rgba(203,168,92,.5)";
const CARD = "rgba(255,255,255,.025)";

const Eyebrow = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      fontSize: 10.5,
      letterSpacing: 4,
      textTransform: "uppercase",
      color: GOLD2,
      marginBottom: 8,
    }}
  >
    {children}
  </div>
);

const Gilt = () => (
  <div
    style={{
      height: 6,
      background: `linear-gradient(90deg,transparent,${GOLD2},${GOLD},${GOLD2},transparent)`,
    }}
  />
);

export function WeddingClassicLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;
  const initials = `${(c.couple.partnerA[0] || "L").toUpperCase()} ${(c.couple.partnerB[0] || "R").toUpperCase()}`;

  return (
    <div style={{ fontFamily: SANS, color: CREAM, background: BG }}>
      {ctx.reveal && (
        <WeddingReveal ctx={ctx} kicker="sizi dəvət edirik" label="Dəvətnaməyə" />
      )}
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 20px 50px" }}>
        <Gilt />
        <div style={{ border: `1px solid ${LINE}`, borderTop: "none" }}>
          {/* COVER */}
          <SectionWrap
            id="cover"
            editable={ctx.editable}
            selected={sel(ctx, "cover")}
            onSelect={ctx.onSectionSelect}
            label="Örtük"
            className="text-center"
            style={{
              padding: compact ? "44px 22px 40px" : "64px 22px 56px",
              borderBottom: `1px solid ${LINE}`,
            }}
          >
            <div
              style={{
                width: 96,
                height: 96,
                margin: "0 auto 26px",
                border: `1px solid ${LINE2}`,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                fontFamily: SERIF,
                fontWeight: 600,
                fontSize: 34,
                color: GOLD,
                boxShadow: "inset 0 0 30px rgba(203,168,92,.12)",
              }}
            >
              {initials}
            </div>
            <div style={{ fontSize: 20, color: GOLD, letterSpacing: 8, opacity: 0.8 }}>
              ✦ ✦ ✦
            </div>
            <ET
              ctx={ctx}
              field={["cover", "kicker"]}
              value={c.cover.kicker}
              style={{
                fontSize: 11,
                letterSpacing: 5,
                textTransform: "uppercase",
                color: MUTED,
                margin: "22px 0 10px",
              }}
            />
            <h1
              style={{
                fontFamily: SERIF,
                fontWeight: 600,
                fontSize: 30,
                color: CREAM2,
                lineHeight: 1.1,
              }}
            >
              {c.couple.partnerA}
            </h1>
            <span
              style={{
                fontFamily: HAND,
                fontSize: 54,
                color: GOLD,
                lineHeight: 0.6,
                margin: "8px 0 4px",
                display: "block",
              }}
            >
              &amp;
            </span>
            <h1
              style={{
                fontFamily: SERIF,
                fontWeight: 600,
                fontSize: 30,
                color: CREAM2,
                lineHeight: 1.1,
              }}
            >
              {c.couple.partnerB}
            </h1>
            <ET
              ctx={ctx}
              field={["cover", "title"]}
              value={c.cover.title}
              style={{
                fontFamily: SERIF,
                fontStyle: "italic",
                fontSize: 18,
                color: GOLD2,
                marginTop: 18,
              }}
            />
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
            <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: CREAM2 }}>
              Geri sayım başladı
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
                    maxWidth: 78,
                    border: `1px solid ${LINE}`,
                    borderRadius: 14,
                    padding: "14px 6px",
                    background: CARD,
                  }}
                >
                  <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 32, color: GOLD, lineHeight: 1 }}>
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
            style={{ padding: "42px 22px", borderBottom: `1px solid ${LINE}` }}
          >
            <div style={{ textAlign: "center" }}>
              <Eyebrow>Bizim hekayə</Eyebrow>
              <ET
                ctx={ctx}
                tag="h2"
                field={["timeline", "title"]}
                value={c.timeline.title}
                style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: CREAM2 }}
              />
            </div>
            <div style={{ marginTop: 18, textAlign: "left" }}>
              {c.timeline.events.map((ev, i) => {
                const isLast = i === c.timeline.events.length - 1;
                return (
                  <div key={i} style={{ display: "flex", gap: 16, padding: "14px 0", position: "relative" }}>
                    <div
                      style={{
                        fontFamily: SERIF,
                        fontSize: 20,
                        color: GOLD,
                        width: 64,
                        flex: "0 0 64px",
                        textAlign: "right",
                      }}
                    >
                      {ev.date}
                    </div>
                    <div style={{ position: "relative", width: 14, flex: "0 0 14px" }}>
                      <div
                        style={{
                          position: "absolute",
                          left: 2,
                          top: 6,
                          width: 9,
                          height: 9,
                          borderRadius: "50%",
                          background: GOLD,
                          boxShadow: "0 0 0 4px rgba(226,192,121,.12)",
                        }}
                      />
                      {!isLast && (
                        <div
                          style={{
                            position: "absolute",
                            left: 6,
                            top: 18,
                            bottom: -14,
                            width: 1,
                            background: LINE,
                          }}
                        />
                      )}
                    </div>
                    <div style={{ paddingLeft: 6 }}>
                      <div style={{ fontFamily: SERIF, fontSize: 18, color: CREAM }}>{ev.title}</div>
                      <div style={{ fontSize: 12, color: MUTED, marginTop: 2 }}>{ev.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionWrap>

          {/* DETAILS + MAP */}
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
              <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: CREAM2 }}>
                Nə vaxt, harada
              </h2>
            </div>
            <div style={{ marginTop: 20 }}>
              {[
                ["📅", "Tarix", ctx.startLabel],
                ["🕖", "Saat", "19:00"],
                ["📍", "Məkan", c.map.label],
              ].map(([ic, k, v], i, arr) => (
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
                      width: 42,
                      height: 42,
                      flex: "0 0 42px",
                      borderRadius: "50%",
                      border: `1px solid ${LINE2}`,
                      display: "grid",
                      placeItems: "center",
                      fontSize: 18,
                      color: GOLD,
                    }}
                  >
                    {ic}
                  </div>
                  <div>
                    <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: MUTED }}>
                      {k}
                    </div>
                    <div style={{ fontFamily: SERIF, fontSize: 19, color: CREAM, marginTop: 2 }}>{v}</div>
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                marginTop: 18,
                border: `1px solid ${LINE}`,
                borderRadius: 14,
                overflow: "hidden",
                height: 160,
                position: "relative",
                background:
                  "repeating-linear-gradient(0deg,rgba(203,168,92,.06) 0 1px,transparent 1px 26px),repeating-linear-gradient(90deg,rgba(203,168,92,.06) 0 1px,transparent 1px 26px),radial-gradient(circle at 60% 45%,rgba(203,168,92,.12),transparent 50%),#15110A",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: "60%",
                  top: "45%",
                  transform: "translate(-50%,-100%)",
                  fontSize: 26,
                  color: GOLD,
                  filter: "drop-shadow(0 4px 6px rgba(0,0,0,.5))",
                }}
              >
                📍
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  bottom: 0,
                  right: 0,
                  padding: "10px 14px",
                  background: "rgba(15,12,7,.8)",
                  fontSize: 12,
                  color: CREAM,
                  textAlign: "left",
                }}
              >
                <b>{c.map.label}</b>
              </div>
            </div>
          </SectionWrap>

          {/* GALLERY */}
          <SectionWrap
            id="gallery"
            editable={ctx.editable}
            selected={sel(ctx, "gallery")}
            onSelect={ctx.onSectionSelect}
            label="Qalereya"
            style={{ padding: "42px 22px", borderBottom: `1px solid ${LINE}` }}
          >
            <div style={{ textAlign: "center" }}>
              <Eyebrow>Anlarımız</Eyebrow>
              <ET
                ctx={ctx}
                tag="h2"
                field={["gallery", "title"]}
                value={c.gallery.title}
                style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: CREAM2 }}
              />
            </div>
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
                    aspectRatio: i === 0 ? "16/9" : "3/4",
                    border: `1px dashed ${LINE2}`,
                    borderRadius: 12,
                    overflow: "hidden",
                    background: CARD,
                    cursor: ctx.editable ? "pointer" : "default",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              ))}
            </div>
          </SectionWrap>

          {/* RSVP — video slot */}
          <SectionWrap
            id="video"
            editable={ctx.editable}
            selected={sel(ctx, "video")}
            onSelect={ctx.onSectionSelect}
            label="RSVP"
            className="text-center"
            style={{
              padding: "42px 22px",
              borderBottom: `1px solid ${LINE}`,
              background: "linear-gradient(180deg,rgba(203,168,92,.08),transparent)",
            }}
          >
            <Eyebrow>İştirakını təsdiqlə</Eyebrow>
            <ET
              ctx={ctx}
              tag="h2"
              field={["video", "title"]}
              value={c.video.title}
              style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: CREAM2 }}
            />
            <p style={{ fontSize: 13.5, lineHeight: 1.7, color: MUTED, maxWidth: 330, margin: "14px auto 0" }}>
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
                  background: `linear-gradient(135deg,${GOLD},${GOLD2})`,
                  color: "#191307",
                }}
              >
                Məmnuniyyətlə ✦
              </div>
              <div
                style={{
                  flex: 1,
                  fontWeight: 600,
                  fontSize: 13,
                  padding: 14,
                  borderRadius: 30,
                  background: "transparent",
                  color: CREAM,
                  border: `1px solid ${LINE2}`,
                }}
              >
                Gələ bilmərəm
              </div>
            </div>
            <div style={{ fontSize: 11.5, color: MUTED, marginTop: 14 }}>
              Sualların var? · +994 55 247 99 60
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
            style={{ padding: "34px 22px 8px" }}
          >
            <ET
              ctx={ctx}
              tag="p"
              field={["final", "message"]}
              value={c.final.message}
              style={{ fontFamily: HAND, fontSize: 24, color: GOLD }}
            />
            {!ctx.editable && (
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: MUTED,
                  marginTop: 14,
                  opacity: 0.7,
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
