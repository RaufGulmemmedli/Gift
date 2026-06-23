"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG =
  "radial-gradient(700px 440px at 50% -4%,rgba(217,190,126,.14),transparent 60%)," +
  "radial-gradient(600px 400px at 50% 50%,rgba(30,74,60,.45),transparent 60%)," +
  "linear-gradient(180deg,#081410,#0B1A16 35%,#0E2219)";
const GOLD = "#D9BE7E";
const GOLD2 = "#C0A560";
const CREAM = "#F1E8CC";
const CREAM2 = "#FBF4DC";
const MUTED = "#9AA899";
const CARD = "rgba(255,255,255,.03)";
const LINE = "rgba(217,190,126,.22)";
const LINE2 = "rgba(217,190,126,.5)";

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      fontSize: 10.5,
      letterSpacing: "4px",
      textTransform: "uppercase",
      color: GOLD2,
      textAlign: "center",
      marginBottom: 14,
    }}
  >
    {children}
  </div>
);

const Arab = ({ di = "۞ ✦ ۞" }: { di?: string }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 14,
      color: GOLD,
      margin: "0 auto",
    }}
  >
    <span
      style={{ height: 1, width: 60, background: `linear-gradient(90deg,transparent,${GOLD2})` }}
    />
    <span style={{ fontSize: 16, letterSpacing: "6px", opacity: 0.9 }}>{di}</span>
    <span
      style={{ height: 1, width: 60, background: `linear-gradient(90deg,${GOLD2},transparent)` }}
    />
  </div>
);

function CrescentStar() {
  return (
    <div style={{ width: 100, height: 100, margin: "0 auto", position: "relative" }}>
      <span
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          boxShadow: `18px 8px 0 0 ${GOLD}`,
          filter: "drop-shadow(0 0 24px rgba(217,190,126,.5))",
        }}
      />
      <span
        style={{
          position: "absolute",
          top: 14,
          left: 8,
          color: GOLD,
          fontSize: 26,
          textShadow: "0 0 14px rgba(217,190,126,.7)",
        }}
      >
        ✦
      </span>
    </div>
  );
}

export function HolidayRamazanLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;

  return (
    <div style={{ fontFamily: SANS, color: CREAM, background: BG }}>
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 22px 50px" }}>
        {/* HERO */}
        <SectionWrap
          id="cover"
          editable={ctx.editable}
          selected={sel(ctx, "cover")}
          onSelect={ctx.onSectionSelect}
          label="Örtük"
          className="text-center"
          style={{ padding: compact ? "46px 12px 24px" : "72px 12px 30px" }}
        >
          <CrescentStar />
          <ET
            ctx={ctx}
            field={["cover", "kicker"]}
            value={c.cover.kicker}
            style={{
              fontFamily: HAND,
              fontSize: 25,
              color: GOLD2,
              display: "block",
              margin: "20px 0 2px",
            }}
          />
          <ET
            ctx={ctx}
            tag="h1"
            field={["cover", "title"]}
            value={c.cover.title}
            style={{
              fontFamily: SERIF,
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: compact ? 34 : 42,
              color: CREAM2,
              lineHeight: 1.05,
              textShadow: "0 4px 26px rgba(217,190,126,.25)",
            }}
          />
          <div style={{ marginTop: 18 }}>
            <Arab />
          </div>
        </SectionWrap>

        {/* GREETING + ORNAMENT */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Təbrik"
          style={{ padding: "40px 4px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Bərəkət və nur</Eyebrow>
          <div
            style={{
              width: 160,
              height: 160,
              margin: "6px auto 24px",
              position: "relative",
              display: "grid",
              placeItems: "center",
            }}
          >
            <span style={{ position: "absolute", inset: 0, border: `1px solid ${LINE2}`, borderRadius: "50%" }} />
            <span style={{ position: "absolute", inset: 18, border: `1px solid ${LINE2}`, borderRadius: "50%" }} />
            <span style={{ position: "absolute", inset: 40, border: `1px solid ${LINE2}`, borderRadius: "50%" }} />
            <span
              style={{
                position: "absolute",
                inset: 34,
                borderRadius: 6,
                background:
                  "repeating-conic-gradient(from 22.5deg," + LINE2 + " 0 1deg,transparent 1deg 45deg)",
              }}
            />
            <span style={{ fontSize: 30, color: GOLD, zIndex: 2 }}>☾</span>
          </div>
          <div
            style={{
              border: `1px solid ${LINE}`,
              borderRadius: 18,
              padding: "30px 24px",
              position: "relative",
              background: "linear-gradient(180deg,rgba(217,190,126,.06),rgba(30,74,60,.04))",
            }}
          >
            <div style={{ marginBottom: 14 }}>
              <Arab di="✦" />
            </div>
            <ET
              ctx={ctx}
              tag="p"
              field={["letter", "body"]}
              value={c.letter.body}
              style={{
                fontFamily: SERIF,
                fontSize: 18,
                lineHeight: 1.85,
                color: CREAM,
                textAlign: "center",
              }}
            />
            <div
              style={{
                fontFamily: HAND,
                fontSize: 26,
                color: GOLD,
                textAlign: "center",
                marginTop: 16,
              }}
            >
              Hörmətlə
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
          style={{ padding: "40px 4px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Bayram anları</Eyebrow>
          <ET
            ctx={ctx}
            tag="h2"
            field={["gallery", "title"]}
            value={c.gallery.title}
            style={{
              fontFamily: SERIF,
              fontWeight: 600,
              fontSize: 27,
              color: CREAM2,
              textAlign: "center",
            }}
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 11,
              marginTop: 16,
            }}
          >
            {c.gallery.images.slice(0, 4).map((src, i) => (
              <div
                key={i}
                onClick={(e) => {
                  if (ctx.editable) {
                    e.stopPropagation();
                    ctx.triggerUpload("gallery-replace", i);
                  }
                }}
                style={{
                  border: `1px solid ${LINE2}`,
                  borderRadius: 14,
                  overflow: "hidden",
                  aspectRatio: "1/1",
                  background: CARD,
                  display: "grid",
                  placeItems: "center",
                  color: GOLD2,
                  fontSize: 12,
                  cursor: ctx.editable ? "pointer" : "default",
                }}
              >
                {src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={src}
                    alt=""
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  "＋ Foto"
                )}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 30, marginTop: 22 }}>
            <span style={{ fontSize: 30 }}>🏮</span>
            <span style={{ fontSize: 30 }}>🕌</span>
            <span style={{ fontSize: 30 }}>🏮</span>
          </div>
        </SectionWrap>

        {/* DUA + FOOT */}
        <SectionWrap
          id="final"
          editable={ctx.editable}
          selected={sel(ctx, "final")}
          onSelect={ctx.onSectionSelect}
          label="Son mesaj"
          style={{ padding: "40px 4px 4px", borderTop: `1px solid ${LINE}`, marginTop: 8 }}
        >
          <Eyebrow>Xeyir-dua</Eyebrow>
          <div
            style={{
              border: `1px solid ${LINE2}`,
              borderRadius: 18,
              padding: "26px 22px",
              textAlign: "center",
              background: "linear-gradient(180deg,rgba(30,74,60,.25),transparent)",
            }}
          >
            <div style={{ fontFamily: SERIF, fontSize: 24, color: GOLD, direction: "rtl", letterSpacing: "1px" }}>
              رَبَّنَا تَقَبَّلْ مِنَّا
            </div>
            <div
              style={{
                fontFamily: SERIF,
                fontStyle: "italic",
                fontSize: 16,
                color: CREAM,
                marginTop: 12,
                lineHeight: 1.6,
              }}
            >
              &quot;Ey Rəbbimiz, bizdən qəbul et.&quot;
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: 26 }}>
            <Arab />
            <ET
              ctx={ctx}
              tag="p"
              field={["final", "message"]}
              value={c.final.message}
              style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 19, color: GOLD2, marginTop: 14 }}
            />
            {!ctx.editable && (
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: MUTED,
                  marginTop: 8,
                }}
              >
                LoveGift.az · {c.couple.partnerA} &amp; {c.couple.partnerB}
              </div>
            )}
          </div>
        </SectionWrap>
      </div>
    </div>
  );
}
