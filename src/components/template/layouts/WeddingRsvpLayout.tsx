"use client";

import type { ReactNode } from "react";
import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { WeddingReveal } from "@/components/template/layouts/WeddingReveal";
import { ET, sel, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

/* toy-rsvp-proqram palette (stone) */
const BG =
  "radial-gradient(680px 420px at 50% -6%,rgba(154,142,118,.16),transparent 60%),linear-gradient(180deg,#F3F1EC,#F0EEE9 30%,#E5E1D7)";
const PAPER = "#F8F6F1";
const INK = "#3A382F";
const INK2 = "#26241D";
const STONE = "#9A8E76";
const STONE2 = "#7E735C";
const MUTED = "#857C68";
const LINE = "rgba(154,142,118,.30)";
const LINE2 = "rgba(154,142,118,.5)";

const SecHead = ({ e, h, p }: { e: string; h: ReactNode; p?: string }) => (
  <div style={{ textAlign: "center", marginBottom: 22 }}>
    <div style={{ fontSize: 10.5, letterSpacing: 4, textTransform: "uppercase", color: STONE2 }}>{e}</div>
    {h}
    {p ? <p style={{ fontSize: 13, lineHeight: 1.6, color: MUTED, maxWidth: 320, margin: "10px auto 0" }}>{p}</p> : null}
  </div>
);

export function WeddingRsvpLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;
  const initials = `${(c.couple.partnerA[0] || "L").toUpperCase()} ${(c.couple.partnerB[0] || "R").toUpperCase()}`;

  return (
    <div style={{ fontFamily: SANS, color: INK, background: BG }}>
      {ctx.reveal && (
        <WeddingReveal ctx={ctx} kicker="toyumuza xoş gəldiniz" label="Proqrama" />
      )}
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 20px 50px" }}>
        {/* HERO */}
        <SectionWrap
          id="cover"
          editable={ctx.editable}
          selected={sel(ctx, "cover")}
          onSelect={ctx.onSectionSelect}
          label="Örtük"
          className="text-center"
          style={{ padding: compact ? "56px 22px 32px" : "80px 22px 38px", borderBottom: `1px solid ${LINE}` }}
        >
          <div
            style={{
              width: 58,
              height: 58,
              margin: "0 auto 18px",
              border: `1px solid ${LINE2}`,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontFamily: SERIF,
              fontWeight: 600,
              fontSize: 22,
              color: STONE2,
            }}
          >
            {initials}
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
              marginBottom: 10,
            }}
          />
          <h1 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 33, color: INK2, lineHeight: 1.08 }}>
            {c.couple.partnerA} <span style={{ fontFamily: HAND, color: STONE, fontSize: 30 }}>&amp;</span>{" "}
            {c.couple.partnerB}
          </h1>
          <ET
            ctx={ctx}
            field={["cover", "title"]}
            value={c.cover.title}
            style={{ fontFamily: HAND, fontSize: 23, color: STONE2, marginTop: 10 }}
          />
          <div
            style={{
              marginTop: 16,
              display: "inline-block",
              fontSize: 11,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: STONE2,
              border: `1px solid ${LINE2}`,
              borderRadius: 30,
              padding: "7px 16px",
              background: "rgba(248,246,241,.6)",
            }}
          >
            {ctx.startLabel}
          </div>
        </SectionWrap>

        {/* PROGRAM — timeline */}
        <SectionWrap
          id="timeline"
          editable={ctx.editable}
          selected={sel(ctx, "timeline")}
          onSelect={ctx.onSectionSelect}
          label="Proqram"
          style={{ padding: "38px 4px", borderBottom: `1px solid ${LINE}` }}
        >
          <SecHead
            e="saat-saat"
            h={
              <ET
                ctx={ctx}
                tag="h2"
                field={["timeline", "title"]}
                value={c.timeline.title}
                style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: INK2, marginTop: 6 }}
              />
            }
            p="Günün axışı belə olacaq — heç bir anı qaçırmayın."
          />
          <div>
            {c.timeline.events.map((ev, i, arr) => {
              const isLast = i === arr.length - 1;
              return (
                <div key={i} style={{ display: "flex", alignItems: "stretch", position: "relative" }}>
                  <div
                    style={{
                      flex: "0 0 70px",
                      textAlign: "right",
                      padding: "4px 14px 22px 0",
                      fontFamily: SERIF,
                      fontWeight: 600,
                      fontSize: 21,
                      color: STONE2,
                    }}
                  >
                    {ev.date}
                  </div>
                  <div style={{ flex: "0 0 34px", position: "relative" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: 0,
                        bottom: isLast ? "auto" : 0,
                        height: isLast ? 14 : undefined,
                        width: 2,
                        transform: "translateX(-50%)",
                        background: LINE2,
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: 6,
                        transform: "translate(-50%,0)",
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        background: PAPER,
                        border: `2px solid ${STONE}`,
                        boxShadow: "0 0 0 4px rgba(154,142,118,.12)",
                      }}
                    />
                  </div>
                  <div style={{ flex: 1, padding: "2px 0 22px 6px" }}>
                    <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 19, color: INK2 }}>{ev.title}</div>
                    <div style={{ fontSize: 12.5, lineHeight: 1.5, color: MUTED, marginTop: 3 }}>{ev.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </SectionWrap>

        {/* MAP */}
        <SectionWrap
          id="map"
          editable={ctx.editable}
          selected={sel(ctx, "map")}
          onSelect={ctx.onSectionSelect}
          label="Xəritə"
          style={{ padding: "38px 4px", borderBottom: `1px solid ${LINE}` }}
        >
          <SecHead
            e="ünvan"
            h={<h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: INK2, marginTop: 6 }}>Məkan xəritəsi</h2>}
            p="Pulsuz parkinq mövcuddur."
          />
          <div
            style={{
              border: `1px solid ${LINE2}`,
              borderRadius: 16,
              overflow: "hidden",
              height: 180,
              position: "relative",
              background:
                "repeating-linear-gradient(0deg,rgba(154,142,118,.10) 0 1px,transparent 1px 28px),repeating-linear-gradient(90deg,rgba(154,142,118,.10) 0 1px,transparent 1px 28px),radial-gradient(circle at 58% 42%,rgba(154,142,118,.20),transparent 55%),linear-gradient(180deg,#F4F1EA,#E7E2D6)",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "-10%",
                right: "-10%",
                height: 10,
                top: "30%",
                background: "rgba(154,142,118,.22)",
                transform: "rotate(-18deg)",
              }}
            />
            <div style={{ position: "absolute", left: 0, right: 0, height: 14, top: "64%", background: "rgba(154,142,118,.22)" }} />
            <div style={{ position: "absolute", top: 0, bottom: 0, width: 14, left: "34%", background: "rgba(154,142,118,.22)" }} />
            <div
              style={{
                position: "absolute",
                left: "58%",
                top: "42%",
                transform: "translate(-50%,-100%)",
                fontSize: 30,
                filter: "drop-shadow(0 5px 5px rgba(80,70,50,.35))",
              }}
            >
              📍
            </div>
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                padding: "11px 14px",
                background: "rgba(40,36,29,.78)",
                color: "#F4F1EA",
                fontSize: 12,
                textAlign: "left",
              }}
            >
              <b style={{ color: "#fff" }}>{c.map.label}</b>
            </div>
          </div>
        </SectionWrap>

        {/* RSVP — video */}
        <SectionWrap
          id="video"
          editable={ctx.editable}
          selected={sel(ctx, "video")}
          onSelect={ctx.onSectionSelect}
          label="RSVP"
          style={{ padding: "38px 4px" }}
        >
          <SecHead
            e="iştirakını təsdiqlə"
            h={
              <ET
                ctx={ctx}
                tag="h2"
                field={["video", "title"]}
                value={c.video.title}
                style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: INK2, marginTop: 6 }}
              />
            }
            p="Zəhmət olmasa 1 Sentyabra qədər cavab verin."
          />
          <div
            style={{
              background: "linear-gradient(180deg,rgba(154,142,118,.09),transparent)",
              borderRadius: 18,
              padding: "6px 18px 26px",
            }}
          >
            <div style={{ display: "flex", gap: 10, margin: "6px 0 16px" }}>
              <div
                style={{
                  flex: 1,
                  fontWeight: 600,
                  fontSize: 13,
                  padding: "14px 8px",
                  borderRadius: 14,
                  textAlign: "center",
                  background: `linear-gradient(135deg,${STONE2},#665C46)`,
                  color: PAPER,
                }}
              >
                <span style={{ display: "block", fontSize: 18, marginBottom: 3 }}>✦</span>
                Gəlirəm
              </div>
              <div
                style={{
                  flex: 1,
                  fontWeight: 600,
                  fontSize: 13,
                  padding: "14px 8px",
                  borderRadius: 14,
                  textAlign: "center",
                  background: PAPER,
                  border: `1.5px solid ${LINE2}`,
                  color: INK,
                }}
              >
                <span style={{ display: "block", fontSize: 18, marginBottom: 3 }}>✕</span>
                Gələ bilmərəm
              </div>
            </div>
            <div style={{ textAlign: "left", marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: MUTED, marginBottom: 6 }}>
                Ad və soyad
              </label>
              <div
                style={{
                  fontSize: 14,
                  color: MUTED,
                  padding: "12px 14px",
                  borderRadius: 12,
                  border: `1px solid ${LINE2}`,
                  background: PAPER,
                }}
              >
                Adınızı yazın
              </div>
            </div>
            <div style={{ textAlign: "left", marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: MUTED, marginBottom: 6 }}>
                Qonaq sayı (özünüzlə birlikdə)
              </label>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 42, height: 42, borderRadius: 12, border: `1px solid ${LINE2}`, background: PAPER, fontSize: 20, color: STONE2, display: "grid", placeItems: "center" }}>
                  −
                </div>
                <span style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 26, color: INK2, minWidth: 30, textAlign: "center" }}>1</span>
                <div style={{ width: 42, height: 42, borderRadius: 12, border: `1px solid ${LINE2}`, background: PAPER, fontSize: 20, color: STONE2, display: "grid", placeItems: "center" }}>
                  +
                </div>
              </div>
            </div>
            <div
              style={{
                fontWeight: 600,
                fontSize: 14,
                letterSpacing: 0.5,
                padding: 15,
                borderRadius: 14,
                textAlign: "center",
                color: PAPER,
                background: `linear-gradient(135deg,${STONE2},#5E553F)`,
                boxShadow: "0 14px 28px -14px rgba(94,85,63,.7)",
              }}
            >
              Cavabı göndər
            </div>
            <div style={{ fontSize: 11.5, color: MUTED, textAlign: "center", marginTop: 14 }}>
              Sualların var? · +994 55 247 99 60
            </div>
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
            style={{ fontFamily: HAND, fontSize: 23, color: STONE2 }}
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
  );
}
