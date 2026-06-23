"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG =
  "radial-gradient(600px 380px at 80% 0%,rgba(255,214,107,.2),transparent 60%),radial-gradient(600px 380px at 0% 30%,rgba(143,227,196,.18),transparent 60%),linear-gradient(180deg,#143030,#173A3A 30%,#1F5050)";
const TEAL = "#1F5050";
const YELLOW = "#FFD66B";
const YELLOW2 = "#FFB84D";
const CORAL = "#FF8A7A";
const MINT = "#8FE3C4";
const CREAM = "#FFF6E0";
const CREAM2 = "#FFFCF2";
const MUTED = "#A9D0CB";
const CARD = "rgba(255,255,255,.06)";
const LINE = "rgba(255,214,107,.28)";
const LINE2 = "rgba(255,214,107,.5)";

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      fontSize: 10.5,
      letterSpacing: "3px",
      textTransform: "uppercase",
      color: YELLOW,
      marginBottom: 8,
      fontWeight: 600,
    }}
  >
    {children}
  </div>
);

function Shape({
  size,
  color,
  left,
  right,
  top,
}: {
  size: number;
  color: string;
  left?: string;
  right?: string;
  top: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        opacity: 0.7,
        left,
        right,
        top,
        zIndex: 0,
      }}
    />
  );
}

export function BirthdayKidsLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;

  return (
    <div style={{ fontFamily: SANS, color: CREAM, background: BG }}>
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 20px 50px" }}>
        {/* HERO */}
        <SectionWrap
          id="cover"
          editable={ctx.editable}
          selected={sel(ctx, "cover")}
          onSelect={ctx.onSectionSelect}
          label="Örtük"
          className="text-center"
          style={{ padding: compact ? "40px 16px 22px" : "56px 16px 28px", position: "relative", overflow: "hidden" }}
        >
          <Shape size={40} color={CORAL} left="6%" top={60} />
          <Shape size={26} color={MINT} right="10%" top={40} />
          <Shape size={18} color={YELLOW} left="16%" top={150} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <ET
              ctx={ctx}
              field={["cover", "kicker"]}
              value={c.cover.kicker}
              style={{
                fontFamily: HAND,
                fontSize: 26,
                color: YELLOW,
                transform: "rotate(-3deg)",
                display: "inline-block",
              }}
            />
            <div
              style={{
                width: 120,
                height: 120,
                margin: "8px auto 14px",
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                position: "relative",
                background: `linear-gradient(160deg,${YELLOW},${YELLOW2})`,
                boxShadow: "0 14px 32px -10px rgba(0,0,0,.5)",
              }}
            >
              <b style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 64, color: TEAL }}>1</b>
              <span style={{ position: "absolute", top: -6, right: -2, fontSize: 26, color: MINT }}>
                ★
              </span>
            </div>
            <ET
              ctx={ctx}
              tag="h1"
              field={["cover", "title"]}
              value={c.cover.title}
              style={{
                fontFamily: SERIF,
                fontWeight: 700,
                fontStyle: "italic",
                fontSize: compact ? 40 : 50,
                lineHeight: 0.98,
                margin: "6px 0 4px",
                color: CREAM2,
              }}
            />
            <div style={{ fontFamily: HAND, fontSize: 40, color: CORAL, lineHeight: 1 }}>
              {c.couple.partnerA}
            </div>
          </div>
        </SectionWrap>

        {/* GREETING BUBBLE */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Mesaj"
          className="text-center"
          style={{ padding: "34px 20px" }}
        >
          <div style={{ background: CARD, borderRadius: 26, padding: "28px 22px", border: `1px solid ${LINE}` }}>
            <Eyebrow>Sənə deyirəm</Eyebrow>
            <ET
              ctx={ctx}
              tag="h2"
              field={["letter", "title"]}
              value={c.letter.title}
              style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 30, color: CREAM2 }}
            />
            <ET
              ctx={ctx}
              tag="p"
              field={["letter", "body"]}
              value={c.letter.body}
              style={{ fontSize: 13.5, lineHeight: 1.7, color: MUTED, maxWidth: 320, margin: "12px auto 0" }}
            />
          </div>
        </SectionWrap>

        {/* INVITE DETAILS */}
        <SectionWrap
          id="map"
          editable={ctx.editable}
          selected={sel(ctx, "map")}
          onSelect={ctx.onSectionSelect}
          label="Dəvətnamə"
          className="text-center"
          style={{ padding: "34px 20px" }}
        >
          <Eyebrow>Dəvətnamə</Eyebrow>
          <h2 style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 30, color: CREAM2 }}>
            Party məlumatı
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 18 }}>
            {[
              { ic: "📅", k: "Tarix", v: "5 İyul 2026, Bazar", bg: `linear-gradient(160deg,${MINT},#5EC9A6)` },
              { ic: "🕐", k: "Saat", v: "13:00", bg: `linear-gradient(160deg,${YELLOW},${YELLOW2})` },
            ].map((r) => (
              <div
                key={r.k}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  textAlign: "left",
                  background: CARD,
                  borderRadius: 20,
                  padding: "14px 16px",
                  border: `1px solid ${LINE}`,
                }}
              >
                <div
                  style={{
                    width: 46,
                    height: 46,
                    flex: "0 0 46px",
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    fontSize: 22,
                    background: r.bg,
                  }}
                >
                  {r.ic}
                </div>
                <div>
                  <div style={{ fontSize: 10, letterSpacing: "2px", textTransform: "uppercase", color: MUTED }}>
                    {r.k}
                  </div>
                  <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 20, color: CREAM, marginTop: 1 }}>
                    {r.v}
                  </div>
                </div>
              </div>
            ))}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                textAlign: "left",
                background: CARD,
                borderRadius: 20,
                padding: "14px 16px",
                border: `1px solid ${LINE}`,
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  flex: "0 0 46px",
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 22,
                  background: `linear-gradient(160deg,${CORAL},#E96B5A)`,
                }}
              >
                📍
              </div>
              <div>
                <div style={{ fontSize: 10, letterSpacing: "2px", textTransform: "uppercase", color: MUTED }}>
                  Yer
                </div>
                <ET
                  ctx={ctx}
                  field={["map", "label"]}
                  value={c.map.label}
                  style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 20, color: CREAM, marginTop: 1 }}
                />
              </div>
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
          className="text-center"
          style={{ padding: "34px 20px" }}
        >
          <Eyebrow>İlk ilim</Eyebrow>
          <ET
            ctx={ctx}
            tag="h2"
            field={["gallery", "title"]}
            value={c.gallery.title}
            style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 30, color: CREAM2 }}
          />
          <p style={{ fontSize: 13.5, lineHeight: 1.7, color: MUTED, maxWidth: 320, margin: "12px auto 0" }}>
            İlk təbəssümüm, ilk addımım — hamısı burada!
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 18 }}>
            {c.gallery.images.slice(0, 3).map((src, i) => (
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
                  aspectRatio: i === 0 ? "16/10" : "1",
                  border: `2px dashed ${LINE2}`,
                  borderRadius: 22,
                  overflow: "hidden",
                  background: CARD,
                  cursor: ctx.editable ? "pointer" : "default",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            ))}
          </div>
        </SectionWrap>

        {/* RSVP + FOOT */}
        <SectionWrap
          id="final"
          editable={ctx.editable}
          selected={sel(ctx, "final")}
          onSelect={ctx.onSectionSelect}
          label="Son mesaj"
          className="text-center"
          style={{ padding: "34px 20px 8px" }}
        >
          <div style={{ background: CARD, borderRadius: 26, padding: "28px 22px", border: `1px solid ${LINE}` }}>
            <Eyebrow>Cavab ver</Eyebrow>
            <h2 style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 30, color: CREAM2 }}>
              Gəlirsən?
            </h2>
            <p style={{ fontSize: 13.5, lineHeight: 1.7, color: MUTED, maxWidth: 320, margin: "12px auto 0" }}>
              Tortdan pay var! Zəhmət olmasa 1 İyula qədər xəbər ver.
            </p>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <div
                style={{
                  flex: 1,
                  fontFamily: SANS,
                  fontWeight: 700,
                  fontSize: 14,
                  padding: 15,
                  borderRadius: 30,
                  background: `linear-gradient(135deg,${YELLOW},${YELLOW2})`,
                  color: TEAL,
                  boxShadow: "0 8px 20px -8px rgba(0,0,0,.5)",
                }}
              >
                Gəlirəm 🎈
              </div>
              <div
                style={{
                  flex: 1,
                  fontFamily: SANS,
                  fontWeight: 700,
                  fontSize: 14,
                  padding: 15,
                  borderRadius: 30,
                  background: "transparent",
                  color: CREAM,
                  border: `2px solid ${LINE2}`,
                }}
              >
                Gələ bilmərəm
              </div>
            </div>
            <div style={{ fontSize: 11.5, color: MUTED, marginTop: 14 }}>
              Sual? · +994 50 123 45 67
            </div>
          </div>
          <ET
            ctx={ctx}
            tag="p"
            field={["final", "message"]}
            value={c.final.message}
            style={{ fontFamily: HAND, fontSize: 30, color: YELLOW, marginTop: 28 }}
          />
          {!ctx.editable && (
            <div
              style={{
                fontSize: 10,
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: MUTED,
                marginTop: 14,
                opacity: 0.7,
              }}
            >
              LoveGift.az · {c.couple.partnerA} · 2026
            </div>
          )}
        </SectionWrap>
      </div>
    </div>
  );
}
