"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG =
  "radial-gradient(680px 440px at 50% -5%,rgba(208,168,142,.3),transparent 62%),linear-gradient(160deg,#F7EEE8,#EADFD3)";
const INK = "#5A4A40";
const INK2 = "#6E5C50";
const PEACH = "#D0A88E";
const PEACH2 = "#C0987C";
const MUTED = "#998578";
const LINE = "rgba(90,74,64,.14)";
const LINE2 = "rgba(208,168,142,.55)";
const CARD = "rgba(255,255,255,.6)";

const MILE_ICONS = ["😊", "🦷", "🧎", "🗣️", "👣", "🎂"];

export function BabyAlbumLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;

  return (
    <div style={{ fontFamily: SANS, color: INK, background: BG }}>
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 20px 50px" }}>
        {/* COVER */}
        <SectionWrap
          id="cover"
          editable={ctx.editable}
          selected={sel(ctx, "cover")}
          onSelect={ctx.onSectionSelect}
          label="Örtük"
          className="text-center"
          style={{ padding: compact ? "44px 22px 24px" : "62px 22px 30px" }}
        >
          <div
            style={{
              width: 108,
              height: 108,
              margin: "0 auto 20px",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontSize: 48,
              background: "radial-gradient(circle at 50% 38%,#fff,#F3E2D4)",
              border: `2px solid ${LINE2}`,
              boxShadow: "0 12px 26px -12px rgba(192,152,124,.6)",
            }}
          >
            👶
          </div>
          <ET
            ctx={ctx}
            field={["cover", "kicker"]}
            value={c.cover.kicker}
            style={{ fontFamily: HAND, fontSize: 24, color: PEACH2 }}
          />
          <ET
            ctx={ctx}
            tag="h1"
            field={["cover", "title"]}
            value={c.cover.title}
            style={{
              fontFamily: SERIF,
              fontWeight: 600,
              fontSize: compact ? 34 : 42,
              color: INK,
              lineHeight: 1,
              marginTop: 4,
            }}
          />
          <div
            style={{
              fontFamily: SERIF,
              fontStyle: "italic",
              fontSize: 18,
              color: INK2,
              marginTop: 8,
            }}
          >
            birinci il
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 24,
              marginTop: 18,
              fontSize: 12,
              color: MUTED,
            }}
          >
            {[
              ["Doğum", "3 Yanvar"],
              ["Çəki", "3.4 kq"],
              ["Boy", "51 sm"],
            ].map(([l, v]) => (
              <div key={l}>
                {l}
                <b
                  style={{
                    display: "block",
                    fontFamily: SERIF,
                    fontSize: 18,
                    color: PEACH2,
                    fontWeight: 600,
                  }}
                >
                  {v}
                </b>
              </div>
            ))}
          </div>
        </SectionWrap>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 18,
            marginTop: 8,
            fontSize: 26,
            opacity: 0.65,
          }}
        >
          <span>👣</span>
          <span style={{ transform: "translateY(8px)" }}>👣</span>
          <span>👣</span>
          <span style={{ transform: "translateY(8px)" }}>👣</span>
        </div>

        {/* GALLERY — 12 monthly cells */}
        <SectionWrap
          id="gallery"
          editable={ctx.editable}
          selected={sel(ctx, "gallery")}
          onSelect={ctx.onSectionSelect}
          label="Qalereya"
          className="text-center"
          style={{ padding: "34px 22px" }}
        >
          <div
            style={{
              fontSize: 10.5,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: PEACH2,
              marginBottom: 8,
            }}
          >
            Ay-ay
          </div>
          <ET
            ctx={ctx}
            tag="h2"
            field={["gallery", "title"]}
            value={c.gallery.title}
            style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: INK }}
          />
          <p style={{ fontSize: 13.5, lineHeight: 1.7, color: MUTED, maxWidth: 330, margin: "14px auto 0" }}>
            Hər ay üçün bir şəkil əlavə et — kiçik möcüzənin böyüməsi.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 10,
              marginTop: 20,
            }}
          >
            {Array.from({ length: 12 }).map((_, i) => {
              const img = c.gallery.images[i];
              return (
                <div
                  key={i}
                  style={{
                    aspectRatio: "3/4",
                    border: `1px solid ${LINE2}`,
                    borderRadius: 14,
                    background: CARD,
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                  }}
                >
                  <div
                    onClick={(e) => {
                      if (ctx.editable) {
                        e.stopPropagation();
                        ctx.triggerUpload("gallery-replace", i);
                      }
                    }}
                    style={{
                      flex: 1,
                      display: "grid",
                      placeItems: "center",
                      color: MUTED,
                      fontSize: 22,
                      cursor: ctx.editable ? "pointer" : "default",
                      background:
                        "repeating-linear-gradient(135deg,rgba(208,168,142,.07) 0 6px,transparent 6px 12px)",
                    }}
                  >
                    {img ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={img}
                        alt=""
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    ) : (
                      "＋"
                    )}
                  </div>
                  <div
                    style={{
                      fontFamily: SERIF,
                      fontWeight: 600,
                      fontSize: 13,
                      color: PEACH2,
                      padding: 6,
                      borderTop: `1px solid ${LINE}`,
                      background: "rgba(255,255,255,.5)",
                    }}
                  >
                    {i + 1} ay
                  </div>
                </div>
              );
            })}
          </div>
        </SectionWrap>

        {/* COUNTER — growth chart */}
        <SectionWrap
          id="counter"
          editable={ctx.editable}
          selected={sel(ctx, "counter")}
          onSelect={ctx.onSectionSelect}
          label="Sayğac"
          className="text-center"
          style={{ padding: "34px 22px" }}
        >
          <div
            style={{
              fontSize: 10.5,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: PEACH2,
              marginBottom: 8,
            }}
          >
            Böyümə
          </div>
          <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: INK }}>
            Boy xətti
          </h2>
          <div
            style={{
              margin: "20px auto 0",
              maxWidth: 340,
              border: `1px solid ${LINE}`,
              borderRadius: 16,
              padding: "18px 16px 12px",
              background: CARD,
            }}
          >
            <svg viewBox="0 0 300 130" preserveAspectRatio="none" style={{ width: "100%", height: 130, display: "block" }}>
              <polyline
                fill="none"
                stroke="rgba(208,168,142,.25)"
                strokeWidth="1"
                points="0,90 300,90"
              />
              <polyline
                fill="none"
                stroke="rgba(208,168,142,.25)"
                strokeWidth="1"
                points="0,60 300,60"
              />
              <polyline
                fill="none"
                stroke="rgba(208,168,142,.25)"
                strokeWidth="1"
                points="0,30 300,30"
              />
              <polyline
                fill="none"
                stroke={PEACH2}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="6,118 30,108 54,98 78,88 102,80 126,70 150,62 174,54 198,46 222,38 246,30 270,22 294,14"
              />
              <g fill={PEACH}>
                <circle cx="6" cy="118" r="3" />
                <circle cx="78" cy="88" r="3" />
                <circle cx="150" cy="62" r="3" />
                <circle cx="222" cy="38" r="3" />
                <circle cx="294" cy="14" r="3.5" />
              </g>
            </svg>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 10,
                color: MUTED,
                marginTop: 6,
              }}
            >
              <span>1 ay</span>
              <span>4 ay</span>
              <span>8 ay</span>
              <span>12 ay</span>
            </div>
            <div style={{ fontSize: 11, color: MUTED, marginTop: 4 }}>
              51 sm → 74 sm · ilk il boyunca
            </div>
          </div>
        </SectionWrap>

        {/* TIMELINE — milestones */}
        <SectionWrap
          id="timeline"
          editable={ctx.editable}
          selected={sel(ctx, "timeline")}
          onSelect={ctx.onSectionSelect}
          label="İlklər"
          className="text-center"
          style={{ padding: "34px 22px" }}
        >
          <div
            style={{
              fontSize: 10.5,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: PEACH2,
              marginBottom: 8,
            }}
          >
            İlklər
          </div>
          <ET
            ctx={ctx}
            tag="h2"
            field={["timeline", "title"]}
            value={c.timeline.title}
            style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: INK }}
          />
          <div
            style={{
              marginTop: 18,
              textAlign: "left",
              maxWidth: 360,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            {c.timeline.events.map((ev, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 14,
                  alignItems: "center",
                  padding: "13px 0",
                  borderBottom:
                    i < c.timeline.events.length - 1 ? `1px solid ${LINE}` : "none",
                }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    flex: "0 0 42px",
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    fontSize: 20,
                    background: "#fff",
                    border: `1px solid ${LINE2}`,
                  }}
                >
                  {MILE_ICONS[i % MILE_ICONS.length]}
                </div>
                <div>
                  <div style={{ fontFamily: SERIF, fontSize: 18, color: INK }}>{ev.title}</div>
                  <div style={{ fontSize: 12, color: MUTED, marginTop: 1 }}>{ev.date}</div>
                </div>
              </div>
            ))}
          </div>
        </SectionWrap>

        {/* FINAL */}
        <SectionWrap
          id="final"
          editable={ctx.editable}
          selected={sel(ctx, "final")}
          onSelect={ctx.onSectionSelect}
          label="Son mesaj"
          className="text-center"
          style={{ padding: "34px 22px 8px" }}
        >
          <ET
            ctx={ctx}
            tag="p"
            field={["final", "message"]}
            value={c.final.message}
            style={{ fontFamily: HAND, fontSize: 25, color: PEACH2 }}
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
              LoveGift.az · {c.couple.partnerA} · 2026
            </div>
          )}
        </SectionWrap>
      </div>
    </div>
  );
}
