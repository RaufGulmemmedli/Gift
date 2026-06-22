"use client";

import type { CSSProperties } from "react";
import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import type { SiteSection } from "@/components/template/LoveSiteView";

/* Postcard palette (design constants — accent flows through the theme) */
const GREEN = "#2A3D34";
const CREAM = "#F6EEDD";
const CARD = "#FBF5E8";
const GOLD = "rgba(192,144,59,.4)";
const MUTED = "#6B5A42";
const MUTED2 = "#7E6A4E";
const SERIF = "var(--font-display), 'Cormorant Garamond', Georgia, serif";
const HAND = "var(--font-hand), 'Caveat', cursive";
const SANS = "var(--font-travel), 'Manrope', sans-serif";
const ACCENT = "var(--t-accent, #C25A38)";

function sel(ctx: SiteRenderContext, id: SiteSection) {
  return ctx.selectedSection === id;
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Inline editable text helper */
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

export function TravelPostcardLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;
  const latLabel = `${c.map.lat.toFixed(4)}° N · ${c.map.lng.toFixed(4)}° E`;
  const latShort = `${c.map.lat.toFixed(2)}°N`;
  const lngShort = `${c.map.lng.toFixed(2)}°E`;
  const cityTag = (c.map.label.split(/[—–-]/)[0] || "BAKI").trim().toUpperCase();

  return (
    <div style={{ fontFamily: SANS, color: GREEN, background: CREAM }}>
      {/* ===================== HERO ===================== */}
      <SectionWrap
        id="cover"
        editable={ctx.editable}
        selected={sel(ctx, "cover")}
        onSelect={ctx.onSectionSelect}
        label="Örtük"
        className="relative overflow-hidden"
        style={{ background: GREEN }}
      >
        <div
          className="relative w-full overflow-hidden"
          style={{ height: compact ? 320 : 560, background: GREEN }}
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
                "linear-gradient(178deg, rgba(28,40,34,.42) 0%, rgba(28,40,34,.12) 32%, rgba(24,34,28,.55) 72%, rgba(22,32,26,.9) 100%)",
            }}
          />

          {/* corner ticket marks */}
          <div
            className="pointer-events-none absolute left-5 right-5 top-5 flex items-center justify-between"
            style={{
              color: "rgba(246,238,221,.82)",
              fontSize: 10,
              letterSpacing: ".32em",
              fontWeight: 700,
            }}
          >
            <span>{latShort}</span>
            <span style={{ letterSpacing: ".4em" }}>✦ {cityTag} ✦</span>
            <span>{lngShort}</span>
          </div>

          <div
            className="pointer-events-none absolute bottom-0 left-0 right-0 text-center"
            style={{ padding: compact ? "0 24px 32px" : "0 32px 52px" }}
          >
            <ET
              ctx={ctx}
              field={["cover", "kicker"]}
              value={c.cover.kicker}
              style={{
                fontSize: 11,
                letterSpacing: ".46em",
                fontWeight: 700,
                color: ACCENT,
                textTransform: "uppercase",
                marginBottom: 18,
                textShadow: "0 1px 8px rgba(0,0,0,.4)",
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
                fontSize: compact ? 38 : 62,
                lineHeight: 0.92,
                margin: 0,
                color: "#FBF4E6",
                letterSpacing: "-.5px",
                textShadow: "0 2px 22px rgba(0,0,0,.45)",
              }}
            />
            <div
              style={{
                fontFamily: HAND,
                fontSize: compact ? 22 : 33,
                color: "#FBF4E6",
                marginTop: 14,
                textShadow: "0 1px 12px rgba(0,0,0,.5)",
              }}
            >
              {c.couple.partnerA}{" "}
              <span style={{ color: ACCENT }}>♥</span> {c.couple.partnerB}
            </div>
          </div>

          {!compact && (
            <div
              className="tm-float pointer-events-none absolute"
              style={{
                left: "50%",
                bottom: 18,
                color: "rgba(246,238,221,.7)",
                fontSize: 18,
              }}
            >
              ↓
            </div>
          )}
        </div>
      </SectionWrap>

      {/* ===================== COUNTDOWN ===================== */}
      <SectionWrap
        id="counter"
        editable={ctx.editable}
        selected={sel(ctx, "counter")}
        onSelect={ctx.onSectionSelect}
        label="Sayğac"
        className="relative text-center"
        style={{
          padding: "48px 30px 44px",
          background: "linear-gradient(180deg,#F6EEDD,#F1E6D0)",
        }}
      >
        <div
          className="pointer-events-none absolute left-[30px] right-[30px] top-0"
          style={{
            height: 1,
            background:
              "repeating-linear-gradient(90deg,rgba(42,61,52,.22) 0 6px,transparent 6px 12px)",
          }}
        />
        <div
          style={{
            fontSize: 11,
            letterSpacing: ".4em",
            fontWeight: 700,
            color: ACCENT,
            textTransform: "uppercase",
          }}
        >
          Birlikdə keçən yol
        </div>
        <h2
          style={{
            fontFamily: SERIF,
            fontStyle: "italic",
            fontWeight: 600,
            fontSize: 30,
            margin: "10px 0 26px",
            color: GREEN,
          }}
        >
          Münasibətimizin {ctx.days + 1}-ci günü
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: 11,
          }}
        >
          {[
            [ctx.days, "GÜN"],
            [pad(ctx.hours), "SAAT"],
            [pad(ctx.mins), "DƏQ"],
            [pad(ctx.secs), "SAN"],
          ].map(([num, label]) => (
            <div
              key={label}
              style={{
                background: CARD,
                border: `1px solid ${GOLD}`,
                borderRadius: 14,
                padding: "16px 4px 12px",
                boxShadow: "0 6px 16px -10px rgba(58,42,24,.5)",
              }}
            >
              <div
                style={{
                  fontFamily: SERIF,
                  fontWeight: 700,
                  fontSize: 34,
                  lineHeight: 1,
                  color: ACCENT,
                }}
              >
                {num}
              </div>
              <div
                style={{
                  fontSize: 9.5,
                  letterSpacing: ".18em",
                  fontWeight: 700,
                  color: MUTED2,
                  marginTop: 7,
                }}
              >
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
          <span style={{ width: 26, height: 1, background: "rgba(192,144,59,.6)" }} />
          İlk günümüz:{" "}
          <strong style={{ color: GREEN, fontWeight: 700 }}>{ctx.startLabel}</strong>
          <span style={{ width: 26, height: 1, background: "rgba(192,144,59,.6)" }} />
        </div>
      </SectionWrap>

      {/* ===================== MESSAGE ===================== */}
      <SectionWrap
        id="letter"
        editable={ctx.editable}
        selected={sel(ctx, "letter")}
        onSelect={ctx.onSectionSelect}
        label="Məktub"
        className="relative overflow-hidden text-center"
        style={{ padding: "52px 34px 56px", background: GREEN, color: CREAM }}
      >
        <div
          className="pointer-events-none absolute"
          style={{
            top: -26,
            right: -26,
            width: 128,
            height: 128,
            border: "2px dashed rgba(192,144,59,.45)",
            borderRadius: "50%",
            transform: "rotate(-12deg)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            color: "rgba(212,200,170,.7)",
            fontSize: 9,
            letterSpacing: ".22em",
            fontWeight: 700,
            lineHeight: 1.5,
          }}
        >
          {cityTag}
          <br />✦ 2021 ✦<br />
          SEVGİ
        </div>
        <div
          style={{
            fontFamily: SERIF,
            fontSize: 46,
            color: ACCENT,
            lineHeight: 0,
            height: 24,
          }}
        >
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
            color: "#D88C5A",
            textTransform: "uppercase",
            marginBottom: 18,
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
            fontSize: 26,
            lineHeight: 1.5,
            margin: "0 auto",
            color: "#F4EAD4",
            maxWidth: 330,
          }}
        />
        <div
          style={{
            fontFamily: HAND,
            fontSize: 26,
            color: "#D88C5A",
            marginTop: 20,
          }}
        >
          — həmişəlik səninki
        </div>
      </SectionWrap>

      {/* ===================== GALLERY ===================== */}
      <SectionWrap
        id="gallery"
        editable={ctx.editable}
        selected={sel(ctx, "gallery")}
        onSelect={ctx.onSectionSelect}
        label="Qalereya"
        style={{
          padding: "50px 28px 44px",
          background: "linear-gradient(180deg,#F1E6D0,#F6EEDD)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <div
            style={{
              fontSize: 11,
              letterSpacing: ".4em",
              fontWeight: 700,
              color: ACCENT,
              textTransform: "uppercase",
            }}
          >
            Birlikdə yaşadıqlarımız
          </div>
          <ET
            ctx={ctx}
            tag="h2"
            field={["gallery", "title"]}
            value={c.gallery.title}
            style={{
              fontFamily: SERIF,
              fontWeight: 600,
              fontSize: 34,
              margin: "8px 0 0",
              color: GREEN,
            }}
          />
        </div>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}
        >
          {c.gallery.images.map((src, i) => {
            const rotations = [-2.2, 1.8, 1.4, -1.9, 2, -1.6];
            const margins = [0, 14, 0, -6, 0, 12];
            const rot = rotations[i % rotations.length];
            const mt = margins[i % margins.length];
            const tapeLeft = i % 3 === 0;
            const tapeRight = i % 4 === 3;
            return (
              <div
                key={i}
                style={{
                  background: "#fff",
                  padding: "9px 9px 30px",
                  borderRadius: 3,
                  boxShadow: "0 10px 22px -12px rgba(58,42,24,.55)",
                  transform: `rotate(${rot}deg)`,
                  position: "relative",
                  marginTop: mt,
                }}
                onClick={(e) => {
                  if (ctx.editable) {
                    e.stopPropagation();
                    ctx.triggerUpload("gallery-replace", i);
                  }
                }}
              >
                {tapeLeft && (
                  <div
                    style={{
                      position: "absolute",
                      top: -9,
                      left: "50%",
                      transform: "translateX(-50%) rotate(2deg)",
                      width: 54,
                      height: 18,
                      background: "rgba(192,144,59,.34)",
                    }}
                  />
                )}
                {tapeRight && (
                  <div
                    style={{
                      position: "absolute",
                      top: -9,
                      right: 14,
                      transform: "rotate(-8deg)",
                      width: 50,
                      height: 18,
                      background: "rgba(126,154,134,.4)",
                    }}
                  />
                )}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt=""
                  className="block w-full object-cover"
                  style={{ height: 140 }}
                />
              </div>
            );
          })}
        </div>
      </SectionWrap>

      {/* ===================== TIMELINE ===================== */}
      <SectionWrap
        id="timeline"
        editable={ctx.editable}
        selected={sel(ctx, "timeline")}
        onSelect={ctx.onSectionSelect}
        label="Xatirələr"
        style={{ padding: "50px 32px 46px", background: CREAM }}
      >
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div
            style={{
              fontSize: 11,
              letterSpacing: ".4em",
              fontWeight: 700,
              color: ACCENT,
              textTransform: "uppercase",
            }}
          >
            Səfərimizin mərhələləri
          </div>
          <ET
            ctx={ctx}
            tag="h2"
            field={["timeline", "title"]}
            value={`${c.timeline.title} ✦`}
            style={{
              fontFamily: SERIF,
              fontWeight: 600,
              fontSize: 34,
              margin: "8px 0 0",
              color: GREEN,
            }}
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
              borderLeft: "2px dashed rgba(192,144,59,.6)",
            }}
          />
          {c.timeline.events.map((ev, i) => {
            const isLast = i === c.timeline.events.length - 1;
            return (
              <div
                key={i}
                style={{
                  position: "relative",
                  marginBottom: isLast ? 0 : 30,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: -34,
                    top: 2,
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    background: isLast ? CREAM : ACCENT,
                    border: isLast
                      ? `2px dashed ${ACCENT}`
                      : "3px solid #F6EEDD",
                    boxShadow: isLast ? undefined : `0 0 0 2px ${ACCENT}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 10,
                    color: ACCENT,
                  }}
                >
                  {isLast ? "♥" : ""}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    letterSpacing: ".16em",
                    fontWeight: 700,
                    color: isLast ? "#7E9A86" : ACCENT,
                    textTransform: "uppercase",
                  }}
                >
                  {ev.date}
                </div>
                <div
                  style={{
                    fontFamily: SERIF,
                    fontWeight: 600,
                    fontSize: 23,
                    color: GREEN,
                    marginTop: 3,
                  }}
                >
                  {ev.title}
                </div>
                <div style={{ fontSize: 13.5, color: MUTED, marginTop: 4 }}>
                  {ev.desc}
                </div>
              </div>
            );
          })}
        </div>
      </SectionWrap>

      {/* ===================== MAP ===================== */}
      <SectionWrap
        id="map"
        editable={ctx.editable}
        selected={sel(ctx, "map")}
        onSelect={ctx.onSectionSelect}
        label="Xəritə"
        style={{ padding: "0 28px 50px", background: CREAM }}
      >
        <div style={{ textAlign: "center", marginBottom: 18 }}>
          <div style={{ fontFamily: HAND, fontSize: 24, color: ACCENT }}>
            {c.map.label}
          </div>
        </div>
        <div
          style={{
            position: "relative",
            height: 228,
            borderRadius: 18,
            overflow: "hidden",
            border: "1px solid rgba(192,144,59,.45)",
            boxShadow:
              "inset 0 0 0 6px rgba(255,255,255,.5), 0 14px 28px -16px rgba(58,42,24,.5)",
            background:
              "repeating-linear-gradient(0deg, rgba(126,154,134,.16) 0 1px, transparent 1px 38px), repeating-linear-gradient(90deg, rgba(126,154,134,.16) 0 1px, transparent 1px 38px), linear-gradient(135deg,#E9E1CC 0%,#DDE6D8 55%,#CFDEDB 100%)",
          }}
        >
          {/* route */}
          <div
            style={{
              position: "absolute",
              left: "14%",
              top: "78%",
              width: "62%",
              height: 0,
              borderTop: `2px dashed ${ACCENT}`,
              transform: "rotate(-26deg)",
              transformOrigin: "left center",
              opacity: 0.8,
            }}
          />
          {/* pin */}
          <div
            style={{
              position: "absolute",
              left: "62%",
              top: "40%",
              transform: "translate(-50%,-100%)",
            }}
          >
            <div
              className="tm-pulse"
              style={{
                position: "absolute",
                left: "50%",
                top: "100%",
                width: 18,
                height: 18,
                borderRadius: "50%",
                background: ACCENT,
              }}
            />
            <div
              style={{
                position: "relative",
                width: 22,
                height: 22,
                borderRadius: "50% 50% 50% 0",
                background: ACCENT,
                transform: "rotate(-45deg)",
                boxShadow: "0 6px 10px -3px rgba(58,42,24,.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  transform: "rotate(45deg)",
                  color: "#FBF4E6",
                  fontSize: 11,
                }}
              >
                ♥
              </span>
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              left: "62%",
              top: "40%",
              transform: "translate(-50%,8px)",
              marginTop: 6,
              background: CARD,
              borderRadius: 8,
              padding: "4px 10px",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: ".1em",
              color: GREEN,
              boxShadow: "0 4px 10px -5px rgba(58,42,24,.5)",
              whiteSpace: "nowrap",
            }}
          >
            {cityTag}
          </div>
          <div
            style={{
              position: "absolute",
              bottom: 9,
              left: 12,
              fontSize: 9.5,
              fontWeight: 700,
              letterSpacing: ".14em",
              color: "rgba(42,61,52,.55)",
            }}
          >
            {latLabel}
          </div>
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
        style={{ padding: "50px 34px 46px", background: GREEN, color: CREAM }}
      >
        <div
          className="tm-beat"
          style={{ fontSize: 22, color: "#D45F44", display: "inline-block" }}
        >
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
            color: "#F4EAD4",
            maxWidth: 300,
          }}
        />
        <div
          style={{
            fontFamily: HAND,
            fontSize: 26,
            color: "#D88C5A",
            marginTop: 16,
          }}
        >
          {(c.couple.partnerA?.[0] || "R")} ♥ {(c.couple.partnerB?.[0] || "R")}
        </div>
        {!ctx.editable && (
          <div
            style={{
              marginTop: 26,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 9,
              fontSize: 10.5,
              letterSpacing: ".18em",
              color: "rgba(246,238,221,.55)",
              fontWeight: 600,
            }}
          >
            <span style={{ width: 24, height: 1, background: "rgba(246,238,221,.3)" }} />
            LOVEGIFT.AZ İLƏ YARADILDI
            <span style={{ width: 24, height: 1, background: "rgba(246,238,221,.3)" }} />
          </div>
        )}
      </SectionWrap>
    </div>
  );
}
