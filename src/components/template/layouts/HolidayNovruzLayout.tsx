"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG =
  "radial-gradient(700px 440px at 50% -4%,rgba(240,184,110,.16),transparent 60%)," +
  "radial-gradient(600px 400px at 50% 70%,rgba(255,122,26,.10),transparent 60%)," +
  "linear-gradient(180deg,#1A1006,#201408 35%,#281A0A)";
const GOLD = "#F0B86E";
const GOLD2 = "#D99A4E";
const CREAM = "#FBE6BE";
const CREAM2 = "#FFF3D8";
const GREEN = "#7CA85A";
const MUTED = "#B59A72";
const CARD = "rgba(255,255,255,.03)";
const LINE = "rgba(240,184,110,.22)";
const LINE2 = "rgba(240,184,110,.5)";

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

const SEVEN = [
  ["Səməni", "bərəkət"],
  ["Sumaq", "gün doğuşu"],
  ["Sirkə", "müdriklik"],
  ["Sünbül", "bolluq"],
  ["Səbzi", "təravət"],
  ["Sib (alma)", "sağlamlıq"],
  ["Sir (sarımsaq)", "qoruyucu"],
];

function Bonfire() {
  return (
    <div style={{ margin: "10px auto 0", width: 160, height: 150, position: "relative" }}>
      <div
        style={{
          position: "absolute",
          bottom: 18,
          left: "50%",
          transform: "translateX(-50%)",
          width: 64,
          height: 110,
          borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
          background: "linear-gradient(180deg,#ffd24a,#ff7a1a 55%,#e23d0a)",
          boxShadow: "0 0 50px rgba(255,122,26,.6)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 18,
          left: "50%",
          transform: "translateX(-50%)",
          width: 42,
          height: 80,
          borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
          background: "linear-gradient(180deg,#fff0a0,#ffae3a 60%,#ff7a1a)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 24,
          left: "50%",
          transform: "translateX(-50%)",
          width: 22,
          height: 48,
          borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
          background: "linear-gradient(180deg,#fffbe0,#ffd24a)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%) rotate(12deg)",
          width: 120,
          height: 16,
          borderRadius: 8,
          background: "linear-gradient(180deg,#7a4e1f,#4a2e10)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%) rotate(-12deg)",
          width: 120,
          height: 16,
          borderRadius: 8,
          background: "linear-gradient(180deg,#7a4e1f,#4a2e10)",
        }}
      />
    </div>
  );
}

export function HolidayNovruzLayout({ ctx }: { ctx: SiteRenderContext }) {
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
          style={{ padding: compact ? "44px 12px 24px" : "70px 12px 30px" }}
        >
          <div style={{ fontSize: 40, filter: "drop-shadow(0 4px 10px rgba(124,168,90,.4))" }}>
            🌱
          </div>
          <ET
            ctx={ctx}
            field={["cover", "kicker"]}
            value={c.cover.kicker}
            style={{
              fontFamily: HAND,
              fontSize: 25,
              color: GREEN,
              display: "block",
              margin: "12px 0 2px",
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
              fontSize: compact ? 34 : 44,
              color: CREAM2,
              lineHeight: 1.04,
              textShadow: "0 4px 26px rgba(240,184,110,.25)",
            }}
          />
          <div
            style={{
              display: "inline-block",
              marginTop: 14,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "3px",
              color: GOLD,
              border: `1px solid ${LINE2}`,
              borderRadius: 30,
              padding: "6px 16px",
              textTransform: "uppercase",
            }}
          >
            Milli · Bahar Bayramı
          </div>
          <div style={{ color: GOLD, letterSpacing: "9px", fontSize: 15, marginTop: 16, opacity: 0.85 }}>
            ✦ ❉ ✦ ❉ ✦
          </div>
        </SectionWrap>

        {/* BONFIRE + GREETING */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Təbrik"
          style={{ padding: "38px 4px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Tonqalın işığı ilə</Eyebrow>
          <Bonfire />
          <div
            style={{
              textAlign: "center",
              fontFamily: HAND,
              fontSize: 22,
              color: GOLD,
              margin: "6px 0 24px",
            }}
          >
            &quot;Ağırlığım, uğurluğum bu odda yansın!&quot;
          </div>
          <div
            style={{
              border: `1px solid ${LINE}`,
              borderRadius: 18,
              padding: "28px 24px",
              position: "relative",
              background: "linear-gradient(180deg,rgba(240,184,110,.06),rgba(124,168,90,.03))",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -15,
                left: "50%",
                transform: "translateX(-50%)",
                fontSize: 24,
                color: GREEN,
                background: "#201408",
                padding: "0 10px",
              }}
            >
              ☘
            </div>
            <ET
              ctx={ctx}
              tag="p"
              field={["letter", "body"]}
              value={c.letter.body}
              style={{
                fontFamily: SERIF,
                fontSize: 18,
                lineHeight: 1.8,
                color: CREAM,
                textAlign: "center",
              }}
            />
            <div
              style={{
                fontFamily: HAND,
                fontSize: 26,
                color: GOLD,
                textAlign: "right",
                marginTop: 14,
              }}
            >
              Ailəmizdən
            </div>
          </div>
        </SectionWrap>

        {/* XONÇA — photo grid */}
        <SectionWrap
          id="gallery"
          editable={ctx.editable}
          selected={sel(ctx, "gallery")}
          onSelect={ctx.onSectionSelect}
          label="Qalereya"
          style={{ padding: "38px 4px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Xonçanın bərəkəti</Eyebrow>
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
              gridTemplateColumns: "repeat(2,1fr)",
              gap: 12,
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
                  border: `1px solid ${LINE}`,
                  borderRadius: 16,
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
        </SectionWrap>

        {/* SEVEN S */}
        <SectionWrap
          id="timeline"
          editable={ctx.editable}
          selected={sel(ctx, "timeline")}
          onSelect={ctx.onSectionSelect}
          label="Yeddi bərəkət"
          style={{ padding: "38px 4px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Süfrədəki &quot;S&quot;-lər</Eyebrow>
          <ET
            ctx={ctx}
            tag="h2"
            field={["timeline", "title"]}
            value={c.timeline.title}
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
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 8,
              marginTop: 16,
            }}
          >
            {SEVEN.map(([name, meaning]) => (
              <span
                key={name}
                style={{
                  fontSize: 11,
                  color: CREAM,
                  border: `1px solid ${LINE}`,
                  borderRadius: 30,
                  padding: "7px 13px",
                  background: CARD,
                }}
              >
                <b style={{ color: GOLD }}>{name}</b> · {meaning}
              </span>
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
          style={{ padding: "38px 4px 4px", borderTop: `1px solid ${LINE}`, marginTop: 8 }}
        >
          <ET
            ctx={ctx}
            tag="p"
            field={["final", "message"]}
            value={c.final.message}
            style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 19, color: GOLD2 }}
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
        </SectionWrap>
      </div>
    </div>
  );
}
