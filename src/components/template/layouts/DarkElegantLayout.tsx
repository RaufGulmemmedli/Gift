"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import type { TimelineEvent } from "@/lib/site-content";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, pad, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG = "linear-gradient(160deg,#0E0B06,#14110C 35%,#1B160D)";
const GOLD = "var(--t-accent, #E2C079)";
const GOLD2 = "#CBA85C";
const CREAM = "#F5EFE0";
const CREAM2 = "#FCF8EC";
const MUTED = "#A6987A";
const GLASS = "rgba(255,255,255,.04)";
const LINE = "rgba(226,192,121,.22)";
const LINE2 = "rgba(226,192,121,.5)";

const CARDS = [
  { ic: "✦", t: "Etibar", d: "Sənin yanında özümü ən təhlükəsiz hiss etdiyim yer — sənin ürəyindir." },
  { ic: "❦", t: "Səmimiyyət", d: "Maska yox, oyun yox — sadəcə biz, olduğumuz kimi, və bu kifayət edir." },
  { ic: "∞", t: "Sonsuzluq", d: "Bu sevginin sonu yoxdur; hər gün yenidən başlayan bir nağıldır." },
];

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      fontSize: 10.5,
      letterSpacing: "4px",
      textTransform: "uppercase",
      color: GOLD2,
      marginBottom: 8,
    }}
  >
    {children}
  </div>
);

export function DarkElegantLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;
  const mono = `${c.couple.partnerA?.[0] || "A"} ${c.couple.partnerB?.[0] || "T"}`;

  const cards: TimelineEvent[] =
    c.timeline.events.length > 0
      ? c.timeline.events
      : CARDS.map((cd) => ({ date: cd.ic, title: cd.t, desc: cd.d }));

  const setCard = (i: number, part: Partial<TimelineEvent>) => {
    const events = cards.map((e, j) => (j === i ? { ...e, ...part } : e));
    ctx.patchNested("timeline", { events });
  };

  const editableProps = (i: number, key: keyof TimelineEvent) =>
    ctx.editable
      ? {
          contentEditable: true,
          suppressContentEditableWarning: true,
          onClick: (e: React.MouseEvent) => e.stopPropagation(),
          onBlur: (e: React.FocusEvent<HTMLDivElement>) =>
            setCard(i, { [key]: e.currentTarget.textContent || "" }),
        }
      : {};

  return (
    <div style={{ fontFamily: SANS, color: CREAM, background: BG }}>
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 18px 50px" }}>
        {/* HERO — gold frame */}
        <SectionWrap
          id="cover"
          editable={ctx.editable}
          selected={sel(ctx, "cover")}
          onSelect={ctx.onSectionSelect}
          label="Örtük"
          style={{ marginTop: 24 }}
        >
          <div
            style={{
              border: `1px solid ${LINE2}`,
              borderRadius: 18,
              padding: 2,
              background:
                "linear-gradient(135deg,rgba(226,192,121,.35),rgba(226,192,121,.05),rgba(226,192,121,.3))",
            }}
          >
            <div
              style={{
                borderRadius: 16,
                background: "linear-gradient(160deg,#191309,#12100A)",
                position: "relative",
                overflow: "hidden",
                padding: compact ? "40px 24px" : "54px 24px 48px",
                textAlign: "center",
              }}
            >
              <div
                className="lv-shimmer"
                style={{
                  position: "absolute",
                  top: "-60%",
                  left: "-30%",
                  width: "60%",
                  height: "220%",
                  background:
                    "linear-gradient(90deg,transparent,rgba(255,255,255,.07),transparent)",
                  transform: "rotate(18deg)",
                  pointerEvents: "none",
                }}
              />
              <div style={{ fontSize: 16, color: GOLD, letterSpacing: 10 }}>
                ✦ ✦ ✦
              </div>
              <div
                style={{
                  width: 96,
                  height: 96,
                  margin: "18px auto 14px",
                  border: `1px solid ${LINE2}`,
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  fontFamily: SERIF,
                  fontWeight: 600,
                  fontSize: 34,
                  color: GOLD,
                  background: "rgba(226,192,121,.05)",
                  boxShadow:
                    "inset 0 0 28px rgba(226,192,121,.14),0 0 40px -8px rgba(226,192,121,.3)",
                }}
              >
                {mono}
              </div>
              <ET
                ctx={ctx}
                field={["cover", "kicker"]}
                value={c.cover.kicker}
                style={{ fontFamily: HAND, fontSize: 22, color: GOLD }}
              />
              <h1
                style={{
                  fontFamily: SERIF,
                  fontWeight: 700,
                  fontSize: compact ? 34 : 44,
                  color: CREAM2,
                  lineHeight: 1.02,
                  marginTop: 4,
                }}
              >
                {c.couple.partnerA}
                <span
                  style={{
                    fontFamily: HAND,
                    fontSize: 36,
                    color: GOLD,
                    display: "block",
                    lineHeight: 0.6,
                    margin: "4px 0",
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
                  color: GOLD2,
                  marginTop: 14,
                }}
              />
            </div>
          </div>
        </SectionWrap>

        {/* THREE CARDS — editable (stored in timeline) */}
        <SectionWrap
          id="timeline"
          editable={ctx.editable}
          selected={sel(ctx, "timeline")}
          onSelect={ctx.onSectionSelect}
          label="Üç söz"
          className="text-center"
          style={{ padding: "40px 4px 12px" }}
        >
          <Eyebrow>Bizi tərif edən</Eyebrow>
          <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 28, color: CREAM2 }}>
            Üç söz
          </h2>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              marginTop: 22,
            }}
          >
            {cards.map((card, i) => (
              <div
                key={i}
                style={{
                  border: `1px solid ${LINE}`,
                  borderRadius: 16,
                  padding: "20px 18px",
                  textAlign: "left",
                  background: GLASS,
                  boxShadow:
                    "0 16px 36px -20px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.05)",
                }}
              >
                <div
                  {...editableProps(i, "date")}
                  style={{ fontSize: 22, color: GOLD, outline: "none" }}
                >
                  {card.date}
                </div>
                <div
                  {...editableProps(i, "title")}
                  style={{
                    fontFamily: SERIF,
                    fontSize: 21,
                    color: CREAM2,
                    marginTop: 8,
                    outline: "none",
                  }}
                >
                  {card.title}
                </div>
                <div
                  {...editableProps(i, "desc")}
                  style={{
                    fontSize: 13,
                    lineHeight: 1.7,
                    color: MUTED,
                    marginTop: 5,
                    outline: "none",
                  }}
                >
                  {card.desc}
                </div>
              </div>
            ))}
          </div>
        </SectionWrap>

        {/* QUOTE (letter) */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Məktub"
          className="text-center"
          style={{ padding: "28px 18px 12px" }}
        >
          <ET
            ctx={ctx}
            field={["letter", "title"]}
            value={c.letter.title}
            style={{
              fontSize: 10.5,
              letterSpacing: "4px",
              textTransform: "uppercase",
              color: GOLD2,
              marginBottom: 14,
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
              fontSize: 24,
              lineHeight: 1.45,
              color: CREAM2,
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
          style={{ padding: "40px 4px" }}
        >
          <Eyebrow>Birlikdə keçən vaxt</Eyebrow>
          <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 28, color: CREAM2 }}>
            Sevgi sayğacı
          </h2>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 10,
              marginTop: 22,
            }}
          >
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
                  background: GLASS,
                }}
              >
                <div
                  style={{
                    fontFamily: SERIF,
                    fontWeight: 700,
                    fontSize: 32,
                    color: GOLD,
                    lineHeight: 1,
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
                    marginTop: 6,
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 12, color: MUTED, marginTop: 18 }}>
            İlk günümüz: {ctx.startLabel}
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
          style={{ padding: "40px 4px" }}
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
              marginTop: 22,
            }}
          >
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
                  borderRadius: 14,
                  overflow: "hidden",
                  border: `1px solid ${LINE2}`,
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
          style={{ padding: "36px 8px 6px" }}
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
              LoveGift.az · {c.couple.partnerA} &amp; {c.couple.partnerB} · 2026
            </div>
          )}
        </SectionWrap>
      </div>
    </div>
  );
}
