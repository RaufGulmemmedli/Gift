"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG =
  "radial-gradient(700px 460px at 50% -6%,rgba(226,192,121,.16),transparent 62%),linear-gradient(180deg,#100D07,#15120B 30%,#1A150C)";
const GOLD = "#E2C079";
const GOLD2 = "#CBA85C";
const CREAM = "#F6ECCB";
const CREAM2 = "#FBF5E2";
const MUTED = "#A89770";
const CARD = "rgba(255,255,255,.025)";
const LINE = "rgba(226,192,121,.22)";
const LINE2 = "rgba(226,192,121,.5)";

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

const Gilt = () => (
  <div
    style={{
      height: 5,
      background:
        "linear-gradient(90deg,transparent,#CBA85C,#E2C079,#CBA85C,transparent)",
    }}
  />
);

export function BirthdayJubileeLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;
  const events = c.timeline.events;

  return (
    <div style={{ fontFamily: SANS, color: CREAM, background: BG }}>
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
            style={{ padding: compact ? "44px 22px 36px" : "60px 22px 48px", borderBottom: `1px solid ${LINE}` }}
          >
            <div
              style={{
                width: 108,
                height: 108,
                margin: "0 auto 24px",
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                position: "relative",
                background:
                  "radial-gradient(circle at 38% 32%,#F4E2A8,#CBA85C 60%,#9A7B36)",
                boxShadow:
                  "0 12px 30px -10px rgba(0,0,0,.7),inset 0 0 22px rgba(255,255,255,.25)",
              }}
            >
              <span style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 40, color: "#3A2C12" }}>
                50
              </span>
              <span
                style={{
                  position: "absolute",
                  inset: 8,
                  border: "2px solid rgba(58,44,18,.35)",
                  borderRadius: "50%",
                }}
              />
            </div>
            <div style={{ fontSize: 18, color: GOLD, letterSpacing: "8px", opacity: 0.85 }}>
              ✦ ✦ ✦
            </div>
            <ET
              ctx={ctx}
              field={["cover", "kicker"]}
              value={c.cover.kicker}
              style={{
                fontSize: 11,
                letterSpacing: "5px",
                textTransform: "uppercase",
                color: MUTED,
                margin: "20px 0 8px",
                display: "block",
              }}
            />
            <ET
              ctx={ctx}
              tag="h1"
              field={["cover", "title"]}
              value={c.cover.title}
              style={{
                fontFamily: SERIF,
                fontWeight: 700,
                fontSize: compact ? 28 : 34,
                color: CREAM2,
                lineHeight: 1.08,
              }}
            />
            <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 19, color: GOLD, marginTop: 14 }}>
              {c.couple.partnerA}
            </div>
          </SectionWrap>

          {/* LIFE TIMELINE */}
          <SectionWrap
            id="timeline"
            editable={ctx.editable}
            selected={sel(ctx, "timeline")}
            onSelect={ctx.onSectionSelect}
            label="Zaman xətti"
            className="text-center"
            style={{ padding: "42px 22px", borderBottom: `1px solid ${LINE}` }}
          >
            <Eyebrow>Bir ömrün izi</Eyebrow>
            <ET
              ctx={ctx}
              tag="h2"
              field={["timeline", "title"]}
              value={c.timeline.title}
              style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 28, color: CREAM2 }}
            />
            <div style={{ marginTop: 22, textAlign: "left" }}>
              {events.map((ev, i) => (
                <div
                  key={i}
                  style={{ display: "flex", gap: 16, padding: "14px 0", position: "relative" }}
                >
                  <div
                    style={{
                      fontFamily: SERIF,
                      fontWeight: 700,
                      fontSize: 22,
                      color: GOLD,
                      width: 62,
                      flex: "0 0 62px",
                      textAlign: "right",
                    }}
                  >
                    {ev.date}
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      left: 72,
                      top: 18,
                      width: 9,
                      height: 9,
                      borderRadius: "50%",
                      background: GOLD,
                      boxShadow: "0 0 0 4px rgba(226,192,121,.14)",
                    }}
                  />
                  {i < events.length - 1 && (
                    <div
                      style={{
                        position: "absolute",
                        left: 76,
                        top: 22,
                        bottom: -14,
                        width: 1,
                        background: LINE2,
                      }}
                    />
                  )}
                  <div style={{ paddingLeft: 24 }}>
                    <div style={{ fontFamily: SERIF, fontSize: 19, color: CREAM }}>{ev.title}</div>
                    <div style={{ fontSize: 12, color: MUTED, marginTop: 2, lineHeight: 1.5 }}>
                      {ev.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SectionWrap>

          {/* TRIBUTE LETTER */}
          <SectionWrap
            id="letter"
            editable={ctx.editable}
            selected={sel(ctx, "letter")}
            onSelect={ctx.onSectionSelect}
            label="Məktub"
            className="text-center"
            style={{
              padding: "42px 22px",
              borderBottom: `1px solid ${LINE}`,
              background: "linear-gradient(180deg,rgba(226,192,121,.06),transparent)",
            }}
          >
            <Eyebrow>Ailədən</Eyebrow>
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
                borderRadius: 4,
                padding: "28px 24px",
                textAlign: "left",
                background: CARD,
              }}
            >
              <ET
                ctx={ctx}
                tag="p"
                field={["letter", "body"]}
                value={c.letter.body}
                style={{ fontFamily: SERIF, fontSize: 17, lineHeight: 1.75, color: CREAM }}
              />
              <div style={{ fontFamily: HAND, fontSize: 28, color: GOLD, textAlign: "right", marginTop: 16 }}>
                hörmət və sevgi ilə, ailən
              </div>
            </div>
          </SectionWrap>

          {/* FAMILY GALLERY */}
          <SectionWrap
            id="gallery"
            editable={ctx.editable}
            selected={sel(ctx, "gallery")}
            onSelect={ctx.onSectionSelect}
            label="Qalereya"
            className="text-center"
            style={{ padding: "42px 22px", borderBottom: `1px solid ${LINE}` }}
          >
            <Eyebrow>Xatirələr</Eyebrow>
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
                    aspectRatio: i === 0 ? "16/9" : "3/4",
                    border: `1px dashed ${LINE2}`,
                    borderRadius: 6,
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
              style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 20, color: GOLD }}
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
        <Gilt />
      </div>
    </div>
  );
}
