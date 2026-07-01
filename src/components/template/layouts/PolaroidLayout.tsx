"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG = "linear-gradient(160deg,#1C141A,#241B22 35%,#2E2129)";
const PLUM = "var(--t-accent, #E8A6BE)";
const PLUM2 = "#C97E9B";
const CREAM = "#FBEFF3";
const CREAM2 = "#FFFFFF";
const MUTED = "#B89AA6";
const PAPER = "#F6ECEF";
const LINE = "rgba(232,166,190,.2)";
const CARD = "rgba(255,255,255,.03)";

const POL_CAP = ["ilk gün", "o gülüş ♥", "səyahət", "biz"];

export function PolaroidLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;
  const sig = c.couple.partnerA || "Aysel";

  return (
    <div style={{ fontFamily: SANS, color: CREAM, background: BG }}>
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 18px 50px" }}>
        {/* HERO + string lights */}
        <SectionWrap
          id="cover"
          editable={ctx.editable}
          selected={sel(ctx, "cover")}
          onSelect={ctx.onSectionSelect}
          label="Örtük"
          className="text-center"
          style={{ padding: compact ? "30px 16px 8px" : "40px 16px 8px" }}
        >
          <div style={{ position: "relative", height: 40, marginBottom: 8 }}>
            <div
              style={{
                position: "absolute",
                top: 8,
                left: -10,
                right: -10,
                height: 24,
                borderTop: "2px solid rgba(232,166,190,.3)",
                borderRadius: "0 0 50% 50% / 0 0 16px 16px",
              }}
            />
            {Array.from({ length: 11 }).map((_, i) => {
              const dip = Math.sin((i / 10) * Math.PI) * 10;
              return (
                <span
                  key={i}
                  className="lv-glow"
                  style={{
                    position: "absolute",
                    top: 14 + dip,
                    left: `${(i / 10) * 100}%`,
                    width: 11,
                    height: 15,
                    borderRadius: "50% 50% 45% 45%",
                    background:
                      "radial-gradient(circle at 40% 35%,#fff7c8,#ffd96b)",
                    animationDelay: `${i * 0.18}s`,
                  }}
                />
              );
            })}
          </div>
          <ET
            ctx={ctx}
            field={["cover", "kicker"]}
            value={c.cover.kicker}
            style={{ fontFamily: HAND, fontSize: 26, color: PLUM }}
          />
          <h1
            style={{
              fontFamily: SERIF,
              fontWeight: 700,
              fontSize: compact ? 36 : 42,
              color: CREAM2,
              lineHeight: 1.02,
              marginTop: 2,
            }}
          >
            {c.couple.partnerA}
            <span
              style={{
                fontFamily: HAND,
                fontSize: 34,
                color: PLUM,
                display: "block",
                lineHeight: 0.55,
                margin: "2px 0",
              }}
            >
              &amp;
            </span>
            {c.couple.partnerB}
          </h1>
          <ET
            ctx={ctx}
            field={["cover", "title"]}
            value={c.cover.title}
            style={{
              fontFamily: SERIF,
              fontStyle: "italic",
              fontSize: 17,
              color: PLUM2,
              marginTop: 12,
            }}
          />
        </SectionWrap>

        {/* POLAROID WALL */}
        <SectionWrap
          id="gallery"
          editable={ctx.editable}
          selected={sel(ctx, "gallery")}
          onSelect={ctx.onSectionSelect}
          label="Qalereya"
          style={{ padding: "34px 4px" }}
        >
          <div style={{ fontFamily: HAND, fontSize: 24, color: PLUM, textAlign: "center" }}>
            foto divarı
          </div>
          <ET
            ctx={ctx}
            tag="h2"
            field={["gallery", "title"]}
            value={c.gallery.title}
            style={{
              fontFamily: SERIF,
              fontWeight: 600,
              fontSize: 26,
              color: CREAM2,
              textAlign: "center",
              marginTop: 2,
            }}
          />
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 18,
              marginTop: 28,
            }}
          >
            {(c.gallery.images.length ? c.gallery.images : [""]).map((src, i) => {
              const rot = [-6, 5, 4, -7, 3, -4, 6][i % 7];
              const mt = i % 2 === 0 ? 0 : 16;
              return (
                <div
                  key={i}
                  onClick={(e) => {
                    if (ctx.editable) {
                      e.stopPropagation();
                      ctx.triggerUpload("gallery-replace", i);
                    }
                  }}
                  style={{
                    transform: `rotate(${rot}deg)`,
                    marginTop: mt,
                    background: PAPER,
                    padding: "10px 10px 38px",
                    borderRadius: 3,
                    width: 150,
                    position: "relative",
                    boxShadow: "0 16px 32px -12px rgba(0,0,0,.7)",
                    cursor: ctx.editable ? "pointer" : "default",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: -9,
                      left: "50%",
                      transform: "translateX(-50%) rotate(-5deg)",
                      width: 58,
                      height: 20,
                      background: "rgba(232,166,190,.5)",
                      border: "1px dashed rgba(140,80,110,.35)",
                    }}
                  />
                  <div
                    style={{
                      aspectRatio: "1",
                      borderRadius: 2,
                      overflow: "hidden",
                      background: "#ece0e4",
                      display: "grid",
                      placeItems: "center",
                      color: "#a07d8e",
                      fontSize: 11,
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
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: 9,
                      textAlign: "center",
                      fontFamily: HAND,
                      fontSize: 18,
                      color: "#6a4a57",
                    }}
                  >
                    {POL_CAP[i % POL_CAP.length]}
                  </div>
                </div>
              );
            })}
          </div>
        </SectionWrap>

        {/* HANDWRITTEN NOTE — letter */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Məktub"
          style={{ padding: "34px 4px" }}
        >
          <div style={{ fontFamily: HAND, fontSize: 24, color: PLUM, textAlign: "center" }}>
            sənə bir qeyd
          </div>
          <ET
            ctx={ctx}
            tag="h2"
            field={["letter", "title"]}
            value={c.letter.title}
            style={{
              fontFamily: SERIF,
              fontWeight: 600,
              fontSize: 26,
              color: CREAM2,
              textAlign: "center",
              marginTop: 2,
            }}
          />
          <div
            style={{
              marginTop: 24,
              background: PAPER,
              color: "#5a3f49",
              borderRadius: 6,
              padding: "24px 22px",
              position: "relative",
              boxShadow: "0 16px 36px -16px rgba(0,0,0,.6)",
              transform: "rotate(-1deg)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -10,
                left: "50%",
                transform: "translateX(-50%) rotate(3deg)",
                width: 80,
                height: 24,
                background: "rgba(232,166,190,.55)",
                border: "1px dashed rgba(140,80,110,.3)",
              }}
            />
            <ET
              ctx={ctx}
              tag="p"
              field={["letter", "body"]}
              value={c.letter.body}
              style={{
                fontFamily: HAND,
                fontSize: 23,
                lineHeight: 1.55,
                color: "#5a3f49",
              }}
            />
            <div
              style={{
                fontFamily: HAND,
                fontSize: 26,
                color: PLUM2,
                textAlign: "right",
                marginTop: 10,
              }}
            >
              sevgiylə, {sig}
            </div>
          </div>
        </SectionWrap>

        {/* COUNTER STRIP */}
        <SectionWrap
          id="counter"
          editable={ctx.editable}
          selected={sel(ctx, "counter")}
          onSelect={ctx.onSectionSelect}
          label="Sayğac"
          style={{ padding: "34px 4px" }}
        >
          <div style={{ fontFamily: HAND, fontSize: 24, color: PLUM, textAlign: "center" }}>
            rəqəmlərlə biz
          </div>
          <div
            style={{
              display: "flex",
              gap: 10,
              marginTop: 24,
              justifyContent: "center",
            }}
          >
            {[
              [ctx.days.toLocaleString("az"), "gün"],
              ["∞", "gülüş"],
              ["1", "ürək"],
            ].map(([n, l]) => (
              <div
                key={l}
                style={{
                  background: CARD,
                  border: `1px solid ${LINE}`,
                  borderRadius: 14,
                  padding: "14px 10px",
                  textAlign: "center",
                  flex: 1,
                  maxWidth: 96,
                }}
              >
                <div
                  style={{
                    fontFamily: SERIF,
                    fontWeight: 700,
                    fontSize: 28,
                    color: PLUM,
                  }}
                >
                  {n}
                </div>
                <div
                  style={{
                    fontSize: 9.5,
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                    color: MUTED,
                    marginTop: 4,
                  }}
                >
                  {l}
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
          style={{ padding: "36px 8px 6px" }}
        >
          <ET
            ctx={ctx}
            tag="p"
            field={["final", "message"]}
            value={c.final.message}
            style={{ fontFamily: HAND, fontSize: 26, color: PLUM }}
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
              LoveGift.az · {c.couple.partnerA} &amp; {c.couple.partnerB} · 2026
            </div>
          )}
        </SectionWrap>
      </div>
    </div>
  );
}
