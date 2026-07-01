"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { WeddingReveal } from "@/components/template/layouts/WeddingReveal";
import { ET, sel, pad, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

/* toy-modern-minimal palette */
const BG = "linear-gradient(180deg,#F7F4EE,#F4F1EB 40%,#EEEAE1)";
const PAPER = "#FCFBF8";
const INK = "#2A2620";
const INK2 = "#16140F";
const ACCENT = "#9A8E76";
const ACCENT2 = "#7E735C";
const MUTED = "#8A8275";
const LINE = "rgba(42,38,32,.12)";
const LINE2 = "rgba(42,38,32,.22)";

export function WeddingMinimalLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;

  return (
    <div style={{ fontFamily: SANS, color: INK, background: BG }}>
      {ctx.reveal && (
        <WeddingReveal
          ctx={ctx}
          kicker="biz evlənirik"
          label="Aç"
          silk1="#ECECEC"
          silk2="#D8D8D8"
          accent="#8A8A8A"
          accent2="#B4B4B4"
          text="#444444"
        />
      )}
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 26px 60px" }}>
        {/* HERO */}
        <SectionWrap
          id="cover"
          editable={ctx.editable}
          selected={sel(ctx, "cover")}
          onSelect={ctx.onSectionSelect}
          label="Örtük"
          className="text-center"
          style={{ padding: compact ? "60px 0 44px" : "96px 0 64px" }}
        >
          <ET
            ctx={ctx}
            field={["cover", "kicker"]}
            value={c.cover.kicker}
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: ACCENT2,
            }}
          />
          <div style={{ width: 40, height: 1, background: LINE2, margin: "20px auto 0" }} />
          <h1
            style={{
              fontFamily: SANS,
              fontWeight: 600,
              fontSize: compact ? 46 : 60,
              letterSpacing: -2,
              color: INK2,
              lineHeight: 0.96,
              marginTop: 40,
              textTransform: "uppercase",
            }}
          >
            {c.couple.partnerA}
            <span
              style={{
                display: "block",
                fontWeight: 400,
                fontSize: 18,
                letterSpacing: 4,
                color: ACCENT,
                margin: "14px 0",
                textTransform: "uppercase",
              }}
            >
              and
            </span>
            {c.couple.partnerB}
          </h1>
          <div
            style={{
              marginTop: 40,
              fontSize: 13,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: MUTED,
            }}
          >
            <b style={{ color: INK2, fontWeight: 600 }}>{ctx.startLabel}</b> · {c.map.label}
          </div>
        </SectionWrap>

        {/* COUNT */}
        <SectionWrap
          id="counter"
          editable={ctx.editable}
          selected={sel(ctx, "counter")}
          onSelect={ctx.onSectionSelect}
          label="Sayğac"
          style={{ padding: "0 0 8px" }}
        >
          <div style={{ display: "flex", justifyContent: "center", margin: "16px 0 56px" }}>
            {[
              [ctx.days, "Gün"],
              [pad(ctx.hours), "Saat"],
              [pad(ctx.mins), "Dəq"],
              [pad(ctx.secs), "San"],
            ].map(([n, l], i) => (
              <div
                key={l}
                style={{
                  flex: 1,
                  textAlign: "center",
                  borderLeft: i === 0 ? "none" : `1px solid ${LINE}`,
                }}
              >
                <div
                  style={{
                    fontFamily: SANS,
                    fontWeight: 600,
                    fontSize: 34,
                    letterSpacing: -1,
                    color: INK2,
                    lineHeight: 1,
                  }}
                >
                  {n}
                </div>
                <div
                  style={{
                    fontSize: 9.5,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    color: MUTED,
                    marginTop: 8,
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
        </SectionWrap>

        {/* QUOTE — letter */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Mesaj"
          className="text-center"
          style={{
            padding: "24px 0",
            borderTop: `1px solid ${LINE}`,
            borderBottom: `1px solid ${LINE}`,
          }}
        >
          <ET
            ctx={ctx}
            tag="p"
            field={["letter", "body"]}
            value={c.letter.body}
            style={{
              fontFamily: SERIF,
              fontStyle: "italic",
              fontSize: 21,
              color: ACCENT2,
              lineHeight: 1.5,
            }}
          />
        </SectionWrap>

        {/* PHOTOS */}
        <SectionWrap
          id="gallery"
          editable={ctx.editable}
          selected={sel(ctx, "gallery")}
          onSelect={ctx.onSectionSelect}
          label="Qalereya"
          style={{ padding: "48px 0 0" }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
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
                  aspectRatio: i === 0 ? "16/9" : "1/1",
                  border: `1.5px dashed ${LINE2}`,
                  borderRadius: 12,
                  overflow: "hidden",
                  background: "rgba(42,38,32,.025)",
                  cursor: ctx.editable ? "pointer" : "default",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            ))}
          </div>
        </SectionWrap>

        {/* DETAILS + MAP */}
        <SectionWrap
          id="map"
          editable={ctx.editable}
          selected={sel(ctx, "map")}
          onSelect={ctx.onSectionSelect}
          label="Ünvan"
          style={{ padding: "56px 0 0" }}
        >
          <div style={{ textAlign: "center", paddingBottom: 28 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: 4,
                textTransform: "uppercase",
                color: ACCENT2,
              }}
            >
              təfərrüatlar
            </div>
            <h2 style={{ fontFamily: SANS, fontWeight: 600, fontSize: 26, letterSpacing: -0.5, color: INK2, marginTop: 8 }}>
              The Details
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 1,
              background: LINE,
              border: `1px solid ${LINE}`,
              borderRadius: 14,
              overflow: "hidden",
            }}
          >
            {[
              ["📅", "Tarix", ctx.startLabel, "2026"],
              ["🕖", "Saat", "19:00", "Qarşılanma 18:30"],
              ["📍", "Məkan", c.map.label, "", true],
              ["👗", "Dress code", "Formal / Minimal", "Krem və neytral tonlar", true],
            ].map(([ic, k, v, x, full]) => (
              <div
                key={k as string}
                style={{
                  gridColumn: full ? "1 / -1" : undefined,
                  background: PAPER,
                  padding: "24px 16px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 20 }}>{ic}</div>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    color: MUTED,
                    marginTop: 10,
                  }}
                >
                  {k}
                </div>
                <div style={{ fontFamily: SERIF, fontSize: 21, color: INK2, marginTop: 4 }}>{v}</div>
                {x ? <div style={{ fontSize: 12, color: MUTED, marginTop: 3 }}>{x}</div> : null}
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 48,
              border: `1px solid ${LINE2}`,
              borderRadius: 14,
              overflow: "hidden",
              height: 150,
              position: "relative",
              background:
                "repeating-linear-gradient(0deg,rgba(42,38,32,.05) 0 1px,transparent 1px 26px),repeating-linear-gradient(90deg,rgba(42,38,32,.05) 0 1px,transparent 1px 26px),linear-gradient(180deg,#FBFAF7,#F0ECE3)",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "54%",
                top: "46%",
                transform: "translate(-50%,-100%)",
                fontSize: 26,
              }}
            >
              📍
            </div>
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                padding: "10px 14px",
                background: "rgba(22,20,15,.8)",
                color: "#F4F1EB",
                fontSize: 12,
                textAlign: "left",
              }}
            >
              <b>{c.map.label}</b>
            </div>
          </div>
        </SectionWrap>

        {/* RSVP — video */}
        <SectionWrap
          id="video"
          editable={ctx.editable}
          selected={sel(ctx, "video")}
          onSelect={ctx.onSectionSelect}
          label="RSVP"
          className="text-center"
          style={{ padding: "56px 0 0" }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: ACCENT2,
            }}
          >
            iştirak
          </div>
          <ET
            ctx={ctx}
            tag="h2"
            field={["video", "title"]}
            value={c.video.title}
            style={{ fontFamily: SANS, fontWeight: 600, fontSize: 24, letterSpacing: -0.5, color: INK2, margin: "8px 0 6px" }}
          />
          <p style={{ fontSize: 13, color: MUTED, marginBottom: 20 }}>
            Bizimlə olacaqsınız? 1 Sentyabra qədər bildirin.
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            <div
              style={{
                flex: 1,
                fontWeight: 600,
                fontSize: 13,
                padding: 15,
                borderRadius: 10,
                background: INK2,
                color: "#F7F4EE",
                border: `1px solid ${INK2}`,
              }}
            >
              Gəlirəm
            </div>
            <div
              style={{
                flex: 1,
                fontWeight: 600,
                fontSize: 13,
                padding: 15,
                borderRadius: 10,
                background: "transparent",
                color: INK,
                border: `1px solid ${LINE2}`,
              }}
            >
              Gələ bilmərəm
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
          style={{ padding: "60px 0 8px" }}
        >
          <ET
            ctx={ctx}
            tag="p"
            field={["final", "message"]}
            value={c.final.message}
            style={{ fontFamily: HAND, fontSize: 24, color: ACCENT2 }}
          />
          {!ctx.editable && (
            <div
              style={{
                fontSize: 10,
                letterSpacing: 2,
                textTransform: "uppercase",
                color: MUTED,
                marginTop: 16,
                opacity: 0.75,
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
