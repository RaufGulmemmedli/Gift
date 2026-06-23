"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, pad, HAND, SANS } from "@/components/template/layouts/_shared";

const BG =
  "radial-gradient(600px 400px at 85% 0%,rgba(255,122,208,.18),transparent 60%),radial-gradient(600px 400px at 0% 30%,rgba(63,214,255,.16),transparent 60%),linear-gradient(180deg,#0A0C1A,#0E1020 30%,#12152E)";
const CYAN = "#9FE8FF";
const CYAN_GLOW = "#3FD6FF";
const PINK = "#FF7AD0";
const PINK_GLOW = "#FF3FB0";
const YELLOW = "#FFE15A";
const CREAM = "#EAF2FF";
const MUTED = "#8A93C8";
const CARD = "rgba(255,255,255,.04)";
const LINE = "rgba(159,232,255,.18)";
const LINE2 = "rgba(255,122,208,.4)";

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      fontSize: 10.5,
      letterSpacing: "4px",
      textTransform: "uppercase",
      color: PINK,
      marginBottom: 8,
      textShadow: "0 0 10px rgba(255,63,176,.5)",
    }}
  >
    {children}
  </div>
);

const DETAILS = [
  { ic: "📅", k: "Tarix", v: "23 İyun", pink: false },
  { ic: "🕘", k: "Vaxt", v: "21:00", pink: true },
  { ic: "📍", k: "Yer", v: "Skybar Rooftop · Bakı", pink: false, full: true },
  { ic: "👗", k: "Dress code", v: "Neon / Parlaq", pink: true },
  { ic: "🎵", k: "DJ", v: "Canlı set", pink: false },
];

export function BirthdayNeonLayout({ ctx }: { ctx: SiteRenderContext }) {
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
          style={{ padding: compact ? "46px 14px 22px" : "64px 14px 34px", position: "relative", overflow: "hidden" }}
        >
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 280,
              height: 280,
              transform: "translate(-50%,-50%)",
              border: "1px solid rgba(159,232,255,.12)",
              borderRadius: "50%",
              zIndex: 0,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 200,
              height: 200,
              transform: "translate(-50%,-50%)",
              border: "1px solid rgba(255,122,208,.12)",
              borderRadius: "50%",
              zIndex: 0,
            }}
          />
          <div style={{ position: "relative", zIndex: 1 }}>
            <ET
              ctx={ctx}
              field={["cover", "kicker"]}
              value={c.cover.kicker}
              style={{
                fontFamily: HAND,
                fontSize: 30,
                color: YELLOW,
                transform: "rotate(-4deg)",
                display: "inline-block",
                textShadow: "0 0 14px rgba(255,225,90,.6)",
              }}
            />
            <ET
              ctx={ctx}
              tag="h1"
              field={["cover", "title"]}
              value={c.cover.title}
              style={{
                fontFamily: SANS,
                fontWeight: 600,
                fontSize: compact ? 36 : 44,
                lineHeight: 1,
                letterSpacing: "-1px",
                margin: "10px 0 4px",
                color: "#fff",
                textShadow:
                  "0 0 8px #3FD6FF,0 0 22px #3FD6FF,0 0 40px rgba(63,214,255,.5)",
              }}
            />
            <div
              style={{
                fontFamily: SANS,
                fontWeight: 600,
                fontSize: 22,
                color: PINK,
                letterSpacing: "3px",
                marginTop: 8,
                textShadow: "0 0 10px #FF3FB0,0 0 24px rgba(255,63,176,.5)",
              }}
            >
              {c.couple.partnerA}
            </div>
          </div>
        </SectionWrap>

        {/* MARQUEE STRIP */}
        <div
          style={{
            borderTop: `1px solid ${LINE}`,
            borderBottom: `1px solid ${LINE}`,
            overflow: "hidden",
            whiteSpace: "nowrap",
            padding: "10px 0",
            background: "rgba(255,255,255,.02)",
          }}
        >
          <span
            style={{
              display: "inline-block",
              fontWeight: 600,
              fontSize: 13,
              letterSpacing: "3px",
              color: CYAN,
              textTransform: "uppercase",
              textShadow: "0 0 10px #3FD6FF",
            }}
          >
            🎉 ad günün mübarək · let&apos;s party · gəlirsən? · 🎉 ad günün mübarək · let&apos;s party · gəlirsən?
          </span>
        </div>

        {/* PARTY DETAILS */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Detallar"
          className="text-center"
          style={{ padding: "36px 20px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Detallar</Eyebrow>
          <ET
            ctx={ctx}
            tag="h2"
            field={["letter", "title"]}
            value={c.letter.title}
            style={{
              fontFamily: SANS,
              fontWeight: 600,
              fontSize: 26,
              color: "#fff",
              letterSpacing: "-.5px",
              textShadow: "0 0 8px #3FD6FF,0 0 18px rgba(63,214,255,.5)",
            }}
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 22 }}>
            {DETAILS.map((d) => (
              <div
                key={d.k}
                style={{
                  gridColumn: d.full ? "1 / -1" : undefined,
                  border: `1px solid ${LINE}`,
                  borderRadius: 18,
                  padding: "20px 12px",
                  background: CARD,
                  overflow: "hidden",
                }}
              >
                <div style={{ fontSize: 26 }}>{d.ic}</div>
                <div
                  style={{
                    fontSize: 9.5,
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: MUTED,
                    marginTop: 8,
                  }}
                >
                  {d.k}
                </div>
                <div
                  style={{
                    fontFamily: SANS,
                    fontWeight: 600,
                    fontSize: 18,
                    marginTop: 3,
                    color: d.pink ? PINK : CYAN,
                    textShadow: d.pink
                      ? "0 0 10px rgba(255,63,176,.4)"
                      : "0 0 10px rgba(63,214,255,.4)",
                  }}
                >
                  {d.v}
                </div>
              </div>
            ))}
          </div>
          <ET
            ctx={ctx}
            tag="p"
            field={["letter", "body"]}
            value={c.letter.body}
            style={{ fontSize: 13.5, lineHeight: 1.7, color: MUTED, maxWidth: 330, margin: "18px auto 0" }}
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
          style={{ padding: "36px 20px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Geri sayım</Eyebrow>
          <h2
            style={{
              fontFamily: SANS,
              fontWeight: 600,
              fontSize: 26,
              color: "#fff",
              letterSpacing: "-.5px",
              textShadow: "0 0 8px #3FD6FF,0 0 18px rgba(63,214,255,.5)",
            }}
          >
            Party-ə nə qalıb?
          </h2>
          <div style={{ display: "flex", justifyContent: "center", gap: 9, marginTop: 22 }}>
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
                  border: `1px solid ${LINE2}`,
                  borderRadius: 14,
                  padding: "14px 4px",
                  background: `linear-gradient(180deg,rgba(255,122,208,.1),${CARD})`,
                  boxShadow: "0 0 24px -8px rgba(255,63,176,.4)",
                }}
              >
                <div
                  style={{
                    fontFamily: SANS,
                    fontWeight: 600,
                    fontSize: 30,
                    color: "#fff",
                    lineHeight: 1,
                    textShadow: "0 0 10px #FF3FB0",
                  }}
                >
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
            style={{ fontFamily: SANS, fontWeight: 600, fontSize: 26, color: "#fff", letterSpacing: "-.5px" }}
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 9, marginTop: 20 }}>
            {c.gallery.images.slice(0, 5).map((src, i) => (
              <div
                key={i}
                onClick={(e) => {
                  if (ctx.editable) {
                    e.stopPropagation();
                    ctx.triggerUpload("gallery-replace", i);
                  }
                }}
                style={{
                  gridColumn: i === 0 ? "span 2" : undefined,
                  gridRow: i === 0 ? "span 2" : undefined,
                  aspectRatio: "1",
                  border: `1px dashed ${LINE2}`,
                  borderRadius: 14,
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

        {/* MUSIC PLAYLIST */}
        <SectionWrap
          id="video"
          editable={ctx.editable}
          selected={sel(ctx, "video")}
          onSelect={ctx.onSectionSelect}
          label="Musiqi"
          className="text-center"
          style={{ padding: "36px 20px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Səs sistemi açıq</Eyebrow>
          <ET
            ctx={ctx}
            tag="h2"
            field={["video", "title"]}
            value={c.video.title}
            style={{
              fontFamily: SANS,
              fontWeight: 600,
              fontSize: 26,
              color: "#fff",
              letterSpacing: "-.5px",
              textShadow: "0 0 8px #3FD6FF,0 0 18px rgba(63,214,255,.5)",
            }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: 14, justifyContent: "center", marginTop: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                border: `1px solid ${LINE2}`,
                background: CARD,
                color: PINK,
                fontSize: 16,
                display: "grid",
                placeItems: "center",
                boxShadow: "0 0 18px -4px #FF3FB0",
              }}
            >
              ▶
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 26 }}>
              {[16, 22, 10, 24, 14, 20].map((h, i) => (
                <span
                  key={i}
                  style={{
                    width: 4,
                    height: h,
                    background: "linear-gradient(180deg,#9FE8FF,#FF7AD0)",
                    borderRadius: 2,
                    boxShadow: "0 0 8px rgba(63,214,255,.5)",
                  }}
                />
              ))}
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
          style={{ padding: "34px 20px 8px" }}
        >
          <ET
            ctx={ctx}
            tag="p"
            field={["final", "message"]}
            value={c.final.message}
            style={{ fontFamily: HAND, fontSize: 28, color: YELLOW, textShadow: "0 0 14px rgba(255,225,90,.5)" }}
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
