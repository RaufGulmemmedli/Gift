"use client";

import type { CSSProperties } from "react";
import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import type { SiteSection } from "@/components/template/LoveSiteView";

/* Birthday palette (design constants — accent flows through the theme) */
const DARK = "#5A4326";
const INK = "#4A3A24";
const INK2 = "#5A4426";
const MUTED = "#8A7250";
const MUTED2 = "#9A8056";
const GOLD2 = "#C98A1E";
const CORAL = "#E5736A";
const SERIF = "var(--font-display), 'Cormorant Garamond', Georgia, serif";
const HAND = "var(--font-hand), 'Caveat', cursive";
const SANS = "var(--font-travel), 'Manrope', sans-serif";
const ACCENT = "var(--t-accent, #E0A12B)";

function sel(ctx: SiteRenderContext, id: SiteSection) {
  return ctx.selectedSection === id;
}

const pad = (n: number) => String(n).padStart(2, "0");

function ET({
  ctx,
  tag: Tag = "div",
  field,
  value,
  className,
  style,
}: {
  ctx: SiteRenderContext;
  tag?: "div" | "h1" | "h2" | "p" | "span";
  field: [keyof SiteRenderContext["content"], string];
  value: string;
  className?: string;
  style?: CSSProperties;
}) {
  if (ctx.editable) {
    return (
      <Tag
        contentEditable
        suppressContentEditableWarning
        onClick={(e) => e.stopPropagation()}
        onBlur={(e) =>
          ctx.patchNested(field[0], {
            [field[1]]: e.currentTarget.textContent || "",
          } as never)
        }
        className={className}
        style={style}
      >
        {value}
      </Tag>
    );
  }
  return (
    <Tag className={className} style={style}>
      {value}
    </Tag>
  );
}

/* Animated birthday cake (pure decoration) */
function Cake() {
  const flame: CSSProperties = {
    position: "absolute",
    left: "50%",
    top: -13,
    width: 9,
    height: 14,
    borderRadius: "50% 50% 50% 50%/60% 60% 40% 40%",
    background:
      "radial-gradient(circle at 50% 75%, #FFE08A, #FF9D2E 60%, #E5736A)",
    boxShadow: "0 0 12px 3px rgba(251,212,90,.7)",
    transformOrigin: "bottom center",
  };
  const candle = (grad: string, h: number): CSSProperties => ({
    position: "relative",
    width: 7,
    height: h,
    borderRadius: 3,
    background: grad,
  });
  return (
    <div
      style={{
        position: "relative",
        width: 172,
        height: 150,
        margin: "0 auto 8px",
      }}
    >
      {/* candles */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          display: "flex",
          justifyContent: "center",
          gap: 20,
        }}
      >
        <div
          style={candle(
            "repeating-linear-gradient(45deg,#E5736A 0 5px,#FFF1E0 5px 10px)",
            34
          )}
        >
          <div className="ag-flame" style={{ ...flame }} />
        </div>
        <div
          style={candle(
            "repeating-linear-gradient(45deg,#8FCBA6 0 5px,#FFF1E0 5px 10px)",
            42
          )}
        >
          <div className="ag-flame" style={{ ...flame, animationDelay: ".35s" }} />
        </div>
        <div
          style={candle(
            "repeating-linear-gradient(45deg,#E0A12B 0 5px,#FFF1E0 5px 10px)",
            34
          )}
        >
          <div className="ag-flame" style={{ ...flame, animationDelay: ".7s" }} />
        </div>
      </div>
      {/* top tier */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          top: 46,
          width: 108,
          height: 40,
          borderRadius: "14px 14px 8px 8px",
          background: "linear-gradient(180deg,#FBEAC2,#F3D89A)",
          boxShadow: "inset 0 -6px 10px rgba(120,82,24,.18)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          top: 44,
          width: 108,
          height: 11,
          borderRadius: 8,
          background: "#FFF6E6",
        }}
      />
      {/* drips */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          top: 50,
          width: 108,
          height: 14,
        }}
      >
        <span style={{ position: "absolute", left: 8, top: 0, width: 14, height: 13, borderRadius: "0 0 8px 8px", background: "#FFF6E6" }} />
        <span style={{ position: "absolute", left: 46, top: 0, width: 16, height: 16, borderRadius: "0 0 8px 8px", background: "#FFF6E6" }} />
        <span style={{ position: "absolute", right: 10, top: 0, width: 13, height: 11, borderRadius: "0 0 8px 8px", background: "#FFF6E6" }} />
      </div>
      {/* bottom tier */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          top: 86,
          width: 150,
          height: 54,
          borderRadius: "16px 16px 10px 10px",
          background: "linear-gradient(180deg,#F7DDA0,#EAC373)",
          boxShadow: "inset 0 -7px 12px rgba(120,82,24,.2)",
        }}
      />
      <span style={{ position: "absolute", left: 34, top: 108, width: 7, height: 7, borderRadius: "50%", background: CORAL }} />
      <span style={{ position: "absolute", left: 84, top: 114, width: 7, height: 7, borderRadius: "50%", background: "#8FCBA6" }} />
      <span style={{ position: "absolute", left: 120, top: 106, width: 7, height: 7, borderRadius: "50%", background: CORAL }} />
      {/* plate */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          top: 138,
          width: 172,
          height: 10,
          borderRadius: "50%",
          background: "linear-gradient(180deg,#E9D3A4,#D8BC82)",
        }}
      />
    </div>
  );
}

export function BirthdayCakeLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;

  return (
    <div
      style={{
        fontFamily: SANS,
        color: INK,
        background: "linear-gradient(180deg,#FFFBF1,#FDF3DC)",
      }}
    >
      {/* ===================== HERO ===================== */}
      <SectionWrap
        id="cover"
        editable={ctx.editable}
        selected={sel(ctx, "cover")}
        onSelect={ctx.onSectionSelect}
        label="Örtük"
        className="relative overflow-hidden"
        style={{ background: DARK }}
      >
        <div
          className="relative w-full overflow-hidden"
          style={{ height: compact ? 320 : 540, background: DARK }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={c.cover.image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            onClick={(e) => {
              if (ctx.editable) {
                e.stopPropagation();
                ctx.triggerUpload("cover");
              }
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(178deg, rgba(74,46,20,.32) 0%, rgba(74,46,20,.08) 30%, rgba(60,38,14,.55) 70%, rgba(52,32,10,.86) 100%)",
            }}
          />

          {/* floating balloons + confetti */}
          <div className="pointer-events-none absolute inset-0">
            <div style={{ position: "absolute", left: "11%", top: "8%", ["--br" as string]: "-5deg", ["--br2" as string]: "4deg", animation: "agBalloon 4.4s ease-in-out infinite" }}>
              <div style={{ width: 38, height: 48, borderRadius: "50% 50% 48% 48%", background: "radial-gradient(circle at 34% 30%, #FF9D6E, #E5736A)", boxShadow: "inset -4px -5px 8px rgba(0,0,0,.18)" }} />
              <div style={{ width: 1, height: 38, background: "rgba(255,247,228,.5)", margin: "0 auto" }} />
            </div>
            <div style={{ position: "absolute", left: "78%", top: "6%", ["--br" as string]: "4deg", ["--br2" as string]: "-4deg", animation: "agBalloon 5s ease-in-out .6s infinite" }}>
              <div style={{ width: 34, height: 44, borderRadius: "50% 50% 48% 48%", background: "radial-gradient(circle at 34% 30%, #FBD45A, #E0A12B)", boxShadow: "inset -4px -5px 8px rgba(0,0,0,.18)" }} />
              <div style={{ width: 1, height: 34, background: "rgba(255,247,228,.5)", margin: "0 auto" }} />
            </div>
            <div style={{ position: "absolute", left: "88%", top: "20%", ["--br" as string]: "-4deg", ["--br2" as string]: "5deg", animation: "agBalloon 4.8s ease-in-out .3s infinite" }}>
              <div style={{ width: 30, height: 38, borderRadius: "50% 50% 48% 48%", background: "radial-gradient(circle at 34% 30%, #A8D8BC, #7FBF98)", boxShadow: "inset -4px -5px 8px rgba(0,0,0,.18)" }} />
              <div style={{ width: 1, height: 30, background: "rgba(255,247,228,.5)", margin: "0 auto" }} />
            </div>
            <span style={{ position: "absolute", left: "24%", top: "26%", width: 8, height: 8, background: "#fff", borderRadius: "50%", animation: "agConf 3.8s ease-in-out .4s infinite" }} />
            <span style={{ position: "absolute", left: "66%", top: "30%", width: 7, height: 13, background: "#FBD45A", borderRadius: 2, ["--r" as string]: "-14deg", animation: "agConf 3.6s ease-in-out .5s infinite" }} />
            <span style={{ position: "absolute", left: "16%", top: "44%", width: 7, height: 7, background: "#FF9D6E", borderRadius: "50%", animation: "agConf 4.2s ease-in-out infinite" }} />
          </div>

          <div
            className="pointer-events-none absolute bottom-0 left-0 right-0 text-center"
            style={{ padding: compact ? "0 24px 30px" : "0 30px 46px" }}
          >
            <ET
              ctx={ctx}
              field={["cover", "kicker"]}
              value={c.cover.kicker}
              style={{
                fontSize: 11,
                letterSpacing: ".42em",
                fontWeight: 700,
                color: "#FBD45A",
                textTransform: "uppercase",
                marginBottom: 16,
                textShadow: "0 1px 8px rgba(0,0,0,.45)",
              }}
            />
            <ET
              ctx={ctx}
              tag="h1"
              field={["cover", "title"]}
              value={c.cover.title}
              style={{
                fontFamily: SERIF,
                fontWeight: 600,
                fontSize: compact ? 36 : 52,
                lineHeight: 0.96,
                margin: 0,
                color: "#FFF7E4",
                letterSpacing: "-.5px",
                textShadow: "0 2px 22px rgba(0,0,0,.45)",
              }}
            />
            <div
              style={{
                fontFamily: HAND,
                fontSize: compact ? 22 : 31,
                color: "#FFF7E4",
                marginTop: 12,
                textShadow: "0 1px 12px rgba(0,0,0,.5)",
              }}
            >
              sevgilim, {c.couple.partnerB}{" "}
              <span style={{ color: "#FF9D6E" }}>♥</span>
            </div>
          </div>

          {!compact && (
            <div
              className="tm-float pointer-events-none absolute"
              style={{ left: "50%", bottom: 18, color: "rgba(255,247,228,.7)", fontSize: 18 }}
            >
              ↓
            </div>
          )}
        </div>
      </SectionWrap>

      {/* ===================== CAKE + COUNTDOWN ===================== */}
      <SectionWrap
        id="counter"
        editable={ctx.editable}
        selected={sel(ctx, "counter")}
        onSelect={ctx.onSectionSelect}
        label="Sayğac"
        className="text-center"
        style={{ padding: "46px 28px 42px" }}
      >
        <div
          style={{
            fontSize: 11,
            letterSpacing: ".4em",
            fontWeight: 700,
            color: ACCENT,
            textTransform: "uppercase",
          }}
        >
          Bir arzu tut
        </div>
        <h2
          style={{
            fontFamily: SERIF,
            fontStyle: "italic",
            fontWeight: 600,
            fontSize: 30,
            margin: "10px 0 28px",
            color: INK,
          }}
        >
          Yeni yaşın mübarək
        </h2>

        <Cake />

        <h2
          style={{
            fontFamily: SERIF,
            fontStyle: "italic",
            fontWeight: 600,
            fontSize: 30,
            margin: "30px 0 26px",
            color: INK,
          }}
        >
          Münasibətimizin {ctx.days + 1}-ci günü
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 11 }}>
          {[
            [ctx.days, "GÜN"],
            [pad(ctx.hours), "SAAT"],
            [pad(ctx.mins), "DƏQ"],
            [pad(ctx.secs), "SAN"],
          ].map(([num, label]) => (
            <div
              key={label}
              style={{
                background: "linear-gradient(180deg,#FFFCF4,#FBEEC9)",
                border: "1px solid rgba(224,161,43,.34)",
                borderRadius: 20,
                padding: "18px 4px 14px",
                boxShadow: "0 8px 18px -10px rgba(120,82,24,.45)",
              }}
            >
              <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 34, lineHeight: 1, color: ACCENT }}>
                {num}
              </div>
              <div style={{ fontSize: 9.5, letterSpacing: ".18em", fontWeight: 700, color: MUTED2, marginTop: 7 }}>
                {label}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 22,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontSize: 13,
            color: MUTED,
            fontWeight: 500,
          }}
        >
          <span style={{ width: 24, height: 1, background: "rgba(224,161,43,.55)" }} />
          İlk günümüz:{" "}
          <strong style={{ color: INK, fontWeight: 700 }}>{ctx.startLabel}</strong>
          <span style={{ width: 24, height: 1, background: "rgba(224,161,43,.55)" }} />
        </div>
      </SectionWrap>

      {/* ===================== GALLERY ===================== */}
      <SectionWrap
        id="gallery"
        editable={ctx.editable}
        selected={sel(ctx, "gallery")}
        onSelect={ctx.onSectionSelect}
        label="Qalereya"
        style={{ padding: "38px 28px 44px" }}
      >
        <div style={{ textAlign: "center", marginBottom: 26 }}>
          <ET
            ctx={ctx}
            tag="h2"
            field={["gallery", "title"]}
            value={c.gallery.title}
            style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 34, margin: 0, color: ACCENT }}
          />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
          {c.gallery.images.map((src, i) => (
            <div
              key={i}
              style={{
                borderRadius: 18,
                overflow: "hidden",
                boxShadow: "0 8px 18px -11px rgba(120,82,24,.5)",
                height: compact ? 70 : 104,
              }}
              onClick={(e) => {
                if (ctx.editable) {
                  e.stopPropagation();
                  ctx.triggerUpload("gallery-replace", i);
                }
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </SectionWrap>

      {/* ===================== MESSAGE ===================== */}
      <SectionWrap
        id="letter"
        editable={ctx.editable}
        selected={sel(ctx, "letter")}
        onSelect={ctx.onSectionSelect}
        label="Məktub"
        style={{ padding: "8px 28px 48px" }}
      >
        <div
          style={{
            position: "relative",
            background: "linear-gradient(165deg,#FBEAC2,#F7DDA0)",
            borderRadius: 26,
            padding: "44px 30px 40px",
            textAlign: "center",
            boxShadow: "0 14px 30px -18px rgba(120,82,24,.5)",
            overflow: "hidden",
          }}
        >
          <div
            className="pointer-events-none"
            style={{
              position: "absolute",
              top: -30,
              right: -30,
              width: 120,
              height: 120,
              borderRadius: "50%",
              background: "radial-gradient(circle,rgba(255,255,255,.5),transparent 70%)",
            }}
          />
          <div style={{ fontFamily: SERIF, fontSize: 44, color: ACCENT, lineHeight: 0, height: 22 }}>
            “
          </div>
          <ET
            ctx={ctx}
            field={["letter", "title"]}
            value={c.letter.title}
            style={{
              fontSize: 11,
              letterSpacing: ".4em",
              fontWeight: 700,
              color: GOLD2,
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          />
          <ET
            ctx={ctx}
            tag="p"
            field={["letter", "body"]}
            value={c.letter.body}
            style={{
              fontFamily: SERIF,
              fontStyle: "italic",
              fontWeight: 500,
              fontSize: 25,
              lineHeight: 1.5,
              margin: "0 auto",
              color: INK2,
              maxWidth: 320,
            }}
          />
          <div style={{ fontFamily: HAND, fontSize: 25, color: GOLD2, marginTop: 18 }}>
            — səni sevən, {c.couple.partnerA}
          </div>
        </div>
      </SectionWrap>

      {/* ===================== TIMELINE ===================== */}
      <SectionWrap
        id="timeline"
        editable={ctx.editable}
        selected={sel(ctx, "timeline")}
        onSelect={ctx.onSectionSelect}
        label="Xatirələr"
        style={{ padding: "8px 32px 50px" }}
      >
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <ET
            ctx={ctx}
            tag="h2"
            field={["timeline", "title"]}
            value={c.timeline.title}
            style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 34, margin: 0, color: ACCENT }}
          />
        </div>

        <div style={{ position: "relative", paddingLeft: 34 }}>
          <div
            style={{
              position: "absolute",
              left: 9,
              top: 6,
              bottom: 6,
              width: 0,
              borderLeft: "2px dotted rgba(224,161,43,.7)",
            }}
          />
          {c.timeline.events.map((ev, i) => {
            const isLast = i === c.timeline.events.length - 1;
            return (
              <div key={i} style={{ position: "relative", marginBottom: isLast ? 0 : 30 }}>
                <div
                  style={{
                    position: "absolute",
                    left: -34,
                    top: 2,
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    background: ACCENT,
                    border: "3px solid #FDF3DC",
                    boxShadow: `0 0 0 2px ${ACCENT}`,
                  }}
                />
                <div style={{ fontSize: 11, letterSpacing: ".14em", fontWeight: 700, color: GOLD2 }}>
                  {ev.date}
                </div>
                <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 23, color: INK, marginTop: 3 }}>
                  {ev.title}
                </div>
                <div style={{ fontSize: 13.5, color: MUTED, marginTop: 4 }}>{ev.desc}</div>
              </div>
            );
          })}
        </div>
      </SectionWrap>

      {/* ===================== FOOTER ===================== */}
      <SectionWrap
        id="final"
        editable={ctx.editable}
        selected={sel(ctx, "final")}
        onSelect={ctx.onSectionSelect}
        label="Son mesaj"
        className="text-center"
        style={{ padding: "46px 34px 44px", background: "linear-gradient(180deg,#FBEAC2,#F6D796)" }}
      >
        <div className="tm-beat" style={{ fontSize: 22, color: CORAL, display: "inline-block" }}>
          ♥
        </div>
        <ET
          ctx={ctx}
          tag="p"
          field={["final", "message"]}
          value={c.final.message}
          style={{
            fontFamily: SERIF,
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: 25,
            lineHeight: 1.45,
            margin: "14px auto 0",
            color: INK2,
            maxWidth: 300,
          }}
        />
        <div style={{ fontFamily: HAND, fontSize: 25, color: GOLD2, marginTop: 14 }}>
          {(c.couple.partnerA?.[0] || "R")} ♥ {(c.couple.partnerB?.[0] || "R")}
        </div>
        {!ctx.editable && (
          <div
            style={{
              marginTop: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 9,
              fontSize: 10.5,
              letterSpacing: ".18em",
              color: "rgba(90,68,38,.6)",
              fontWeight: 600,
            }}
          >
            <span style={{ width: 22, height: 1, background: "rgba(90,68,38,.3)" }} />
            LOVEGIFT.AZ İLƏ YARADILDI
            <span style={{ width: 22, height: 1, background: "rgba(90,68,38,.3)" }} />
          </div>
        )}
      </SectionWrap>
    </div>
  );
}
