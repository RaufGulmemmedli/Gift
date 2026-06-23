"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, pad, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG =
  "radial-gradient(700px 420px at 80% -5%,rgba(185,139,232,.22),transparent 60%),radial-gradient(600px 400px at 10% 20%,rgba(240,138,194,.16),transparent 55%),linear-gradient(180deg,#150F1E,#1C1426 30%,#221530)";
const GOLD = "#F0B86E";
const PINK = "#F08AC2";
const PURPLE = "#B98BE8";
const CREAM = "#FBEFE0";
const CREAM2 = "#FFF7EC";
const MUTED = "#A593B8";
const CARD = "rgba(255,255,255,.04)";
const LINE = "rgba(240,184,110,.20)";
const LINE2 = "rgba(240,184,110,.45)";

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      fontSize: 10.5,
      letterSpacing: "4px",
      textTransform: "uppercase",
      color: GOLD,
      marginBottom: 8,
    }}
  >
    {children}
  </div>
);

function Balloon({
  left,
  top,
  color,
}: {
  left: string;
  top: number;
  color: string;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width: 34,
        height: 44,
        borderRadius: "50% 50% 48% 48%",
        background: color,
        opacity: 0.85,
      }}
    >
      <span
        style={{
          position: "absolute",
          top: 7,
          left: 8,
          width: 9,
          height: 13,
          borderRadius: "50%",
          background: "rgba(255,255,255,.4)",
        }}
      />
      <span
        style={{
          position: "absolute",
          bottom: -22,
          left: "50%",
          width: 1,
          height: 24,
          background: "rgba(255,255,255,.25)",
        }}
      />
    </div>
  );
}

function Cake() {
  const tier = (
    w: number,
    h: number,
    bottom: number,
    bg: string
  ): React.CSSProperties => ({
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    width: w,
    height: h,
    bottom,
    borderRadius: 10,
    background: bg,
    boxShadow: "inset 0 -6px 0 rgba(0,0,0,.12)",
  });
  const drip: React.CSSProperties = {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 12,
    borderRadius: "10px 10px 50% 50%",
    background: "rgba(255,255,255,.22)",
  };
  return (
    <div style={{ position: "relative", width: 170, height: 160, margin: "22px auto 0" }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 8,
          transform: "translateX(-50%)",
          width: 8,
          height: 34,
          borderRadius: 3,
          background: "linear-gradient(180deg,#FFE9C0,#F0B86E)",
        }}
      >
        <span
          style={{
            position: "absolute",
            left: "50%",
            top: -2,
            transform: "translateX(-50%)",
            width: 12,
            height: 18,
            borderRadius: "50% 50% 50% 50%/60% 60% 40% 40%",
            background:
              "radial-gradient(circle at 50% 70%,#FFF2B0,#F0B86E 50%,#F08AC2)",
          }}
        />
      </div>
      <div style={tier(60, 34, 80, "linear-gradient(180deg,#F0B86E,#D89A4E)")}>
        <div style={drip} />
      </div>
      <div style={tier(90, 38, 42, "linear-gradient(180deg,#B98BE8,#9A6BD0)")}>
        <div style={drip} />
      </div>
      <div style={tier(120, 42, 0, "linear-gradient(180deg,#F08AC2,#D86BA8)")}>
        <div style={drip} />
      </div>
    </div>
  );
}

export function BirthdayBalloonsLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;

  return (
    <div style={{ fontFamily: SANS, color: CREAM, background: BG }}>
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 20px 50px" }}>
        {/* HERO + CAKE */}
        <SectionWrap
          id="cover"
          editable={ctx.editable}
          selected={sel(ctx, "cover")}
          onSelect={ctx.onSectionSelect}
          label="Örtük"
          className="text-center"
          style={{ padding: compact ? "40px 14px 24px" : "60px 14px 30px", position: "relative", overflow: "hidden" }}
        >
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}>
            <Balloon left="8%" top={30} color={PINK} />
            <Balloon left="84%" top={18} color={PURPLE} />
            <Balloon left="22%" top={90} color={GOLD} />
            <Balloon left="72%" top={96} color={PINK} />
          </div>
          <div style={{ position: "relative", zIndex: 1 }}>
            <ET
              ctx={ctx}
              field={["cover", "kicker"]}
              value={c.cover.kicker}
              style={{
                fontFamily: HAND,
                fontSize: 23,
                color: GOLD,
                transform: "rotate(-3deg)",
                display: "inline-block",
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
                fontWeight: 700,
                fontSize: compact ? 36 : 46,
                lineHeight: 1.02,
                margin: "8px 0 6px",
                color: CREAM2,
              }}
            />
            <div style={{ fontFamily: HAND, fontSize: 38, color: PINK, lineHeight: 1 }}>
              {c.couple.partnerA}
            </div>
            <div
              style={{
                display: "inline-block",
                marginTop: 12,
                fontFamily: SERIF,
                fontWeight: 600,
                fontSize: 15,
                color: PURPLE,
                border: `1px solid ${LINE2}`,
                borderRadius: 30,
                padding: "6px 16px",
                letterSpacing: "1px",
              }}
            >
              illər çoxalsın, sevinc azalmasın
            </div>
            <Cake />
            <div
              style={{
                fontSize: 13.5,
                lineHeight: 1.7,
                color: MUTED,
                maxWidth: 330,
                margin: "18px auto 0",
              }}
            >
              Gözlərini yum, ən böyük arzunu tut — bu il hamısı gerçək olsun.
            </div>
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
          style={{ padding: "36px 20px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Növbəti ad günə</Eyebrow>
          <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 28, color: CREAM2 }}>
            Geri sayım
          </h2>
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
                  maxWidth: 74,
                  border: `1px solid ${LINE}`,
                  borderRadius: 16,
                  padding: "14px 4px",
                  background: `linear-gradient(180deg,rgba(185,139,232,.12),${CARD})`,
                }}
              >
                <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 30, color: GOLD, lineHeight: 1 }}>
                  {n}
                </div>
                <div
                  style={{
                    fontSize: 9,
                    letterSpacing: "1.5px",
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
          <div style={{ fontSize: 13.5, lineHeight: 1.7, color: MUTED, maxWidth: 330, margin: "12px auto 0" }}>
            Növbəti ad gününə qədər hər saniyə qeyd olunsun.
          </div>
        </SectionWrap>

        {/* WISH LETTER */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Mesaj"
          className="text-center"
          style={{
            padding: "36px 20px",
            borderTop: `1px solid ${LINE}`,
            background: "linear-gradient(180deg,rgba(240,138,194,.07),transparent)",
          }}
        >
          <Eyebrow>Ürəkdən</Eyebrow>
          <ET
            ctx={ctx}
            tag="h2"
            field={["letter", "title"]}
            value={c.letter.title}
            style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 28, color: CREAM2 }}
          />
          <div
            style={{
              marginTop: 16,
              border: `1px solid ${LINE}`,
              borderRadius: 18,
              padding: "24px 22px",
              textAlign: "left",
              background: CARD,
            }}
          >
            <ET
              ctx={ctx}
              tag="p"
              field={["letter", "body"]}
              value={c.letter.body}
              style={{
                fontFamily: SERIF,
                fontSize: 17,
                lineHeight: 1.7,
                color: CREAM,
                fontStyle: "italic",
              }}
            />
            <div style={{ fontFamily: HAND, fontSize: 26, color: PINK, textAlign: "right", marginTop: 14 }}>
              sevərək, sənin üçün ♥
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
          style={{ padding: "36px 20px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Anlarımız</Eyebrow>
          <ET
            ctx={ctx}
            tag="h2"
            field={["gallery", "title"]}
            value={c.gallery.title}
            style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 28, color: CREAM2 }}
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
              marginTop: 20,
            }}
          >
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
                  border: `1px dashed ${LINE2}`,
                  borderRadius: 14,
                  overflow: "hidden",
                  background: CARD,
                  transform: i === 1 ? "rotate(-2deg)" : i === 2 ? "rotate(2deg)" : undefined,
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

        {/* FOOT */}
        <SectionWrap
          id="final"
          editable={ctx.editable}
          selected={sel(ctx, "final")}
          onSelect={ctx.onSectionSelect}
          label="Son mesaj"
          className="text-center"
          style={{ padding: "34px 20px 8px" }}
        >
          <ET
            ctx={ctx}
            tag="p"
            field={["final", "message"]}
            value={c.final.message}
            style={{ fontFamily: HAND, fontSize: 26, color: GOLD }}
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
