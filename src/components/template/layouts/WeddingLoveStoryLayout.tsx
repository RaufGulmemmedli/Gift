"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { WeddingReveal } from "@/components/template/layouts/WeddingReveal";
import { ET, sel, pad, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

/* toy-sevgi-hekayesi palette (warm gold story) */
const BG =
  "radial-gradient(680px 420px at 50% -6%,rgba(183,154,106,.18),transparent 60%),linear-gradient(180deg,#F7F0E2,#F5EDDE 30%,#EFE2CC)";
const PAPER = "#FBF5E8";
const INK = "#5A4A33";
const INK2 = "#3E3220";
const GOLD = "#B79A6A";
const GOLD2 = "#9C7F4F";
const MUTED = "#8C7A5C";
const LINE = "rgba(183,154,106,.32)";
const LINE2 = "rgba(183,154,106,.55)";

const NODE_ICONS = ["♥", "☕", "✈", "💍", "✦", "❀"];

export function WeddingLoveStoryLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;

  return (
    <div style={{ fontFamily: SANS, color: INK, background: BG }}>
      {ctx.reveal && (
        <WeddingReveal
          ctx={ctx}
          kicker="hekayəmiz"
          label="Başla"
          silk1="#F6E7DE"
          silk2="#EBD3C4"
          accent="#C08A6A"
          accent2="#E0B48C"
          text="#7A4A38"
        />
      )}
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 20px 50px" }}>
        {/* HERO */}
        <SectionWrap
          id="cover"
          editable={ctx.editable}
          selected={sel(ctx, "cover")}
          onSelect={ctx.onSectionSelect}
          label="Örtük"
          className="text-center"
          style={{ padding: compact ? "52px 20px 36px" : "78px 20px 46px" }}
        >
          <ET
            ctx={ctx}
            field={["cover", "kicker"]}
            value={c.cover.kicker}
            style={{ fontFamily: HAND, fontSize: 24, color: GOLD, letterSpacing: 3 }}
          />
          <div
            style={{
              fontSize: 11,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: MUTED,
              margin: "14px 0 8px",
            }}
          >
            Bizim hekayə
          </div>
          <h1 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 38, color: INK2, lineHeight: 1.04 }}>
            {c.couple.partnerA}
          </h1>
          <span style={{ fontFamily: HAND, fontSize: 46, color: GOLD, display: "block", lineHeight: 0.5, margin: "6px 0" }}>
            &amp;
          </span>
          <h1 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 38, color: INK2, lineHeight: 1.04 }}>
            {c.couple.partnerB}
          </h1>
          <ET
            ctx={ctx}
            field={["cover", "title"]}
            value={c.cover.title}
            style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 18, color: GOLD2, marginTop: 16 }}
          />
          <div style={{ fontSize: 16, color: GOLD, letterSpacing: 8, marginTop: 18, opacity: 0.7 }}>✦ ✦ ✦</div>
        </SectionWrap>

        {/* INTRO — letter */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Giriş"
          className="text-center"
          style={{ padding: "6px 8px 30px" }}
        >
          <ET
            ctx={ctx}
            tag="p"
            field={["letter", "body"]}
            value={c.letter.body}
            style={{
              fontFamily: SERIF,
              fontSize: 18,
              lineHeight: 1.65,
              color: INK,
              maxWidth: 340,
              margin: "0 auto",
            }}
          />
        </SectionWrap>

        {/* LOVE-STORY TIMELINE */}
        <SectionWrap
          id="timeline"
          editable={ctx.editable}
          selected={sel(ctx, "timeline")}
          onSelect={ctx.onSectionSelect}
          label="Hekayə"
          style={{ padding: "8px 0 20px" }}
        >
          <div style={{ textAlign: "center", margin: "8px 0 26px" }}>
            <div style={{ fontSize: 10.5, letterSpacing: 4, textTransform: "uppercase", color: GOLD2 }}>
              addım-addım
            </div>
            <ET
              ctx={ctx}
              tag="h2"
              field={["timeline", "title"]}
              value={c.timeline.title}
              style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: INK2, marginTop: 6 }}
            />
          </div>
          <div style={{ position: "relative", paddingLeft: 30 }}>
            <div
              style={{
                position: "absolute",
                left: 9,
                top: 6,
                bottom: 30,
                width: 2,
                background: `linear-gradient(180deg,${GOLD},${LINE2},${GOLD})`,
              }}
            />
            {c.timeline.events.map((ev, i) => {
              const img = c.gallery.images[i];
              return (
                <div key={i} style={{ position: "relative", marginBottom: 30 }}>
                  <div
                    style={{
                      position: "absolute",
                      left: -30,
                      top: 2,
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      background: PAPER,
                      border: `2px solid ${GOLD}`,
                      display: "grid",
                      placeItems: "center",
                      fontSize: 10,
                      color: GOLD2,
                      boxShadow: "0 0 0 5px rgba(183,154,106,.12)",
                    }}
                  >
                    {NODE_ICONS[i % NODE_ICONS.length]}
                  </div>
                  <div style={{ fontFamily: HAND, fontSize: 22, color: GOLD2, lineHeight: 1 }}>{ev.date}</div>
                  <div
                    style={{
                      background: PAPER,
                      border: `1px solid ${LINE}`,
                      borderRadius: 16,
                      padding: 14,
                      marginTop: 8,
                      boxShadow: "0 14px 30px -22px rgba(90,74,51,.5)",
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
                        aspectRatio: "16/10",
                        border: `1.5px dashed ${LINE2}`,
                        borderRadius: 11,
                        overflow: "hidden",
                        background: "rgba(183,154,106,.06)",
                        display: "grid",
                        placeItems: "center",
                        color: MUTED,
                        fontSize: 11,
                        cursor: ctx.editable ? "pointer" : "default",
                      }}
                    >
                      {img ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      ) : (
                        "＋ Foto əlavə et"
                      )}
                    </div>
                    <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 21, color: INK2, marginTop: 12 }}>
                      {ev.title}
                    </div>
                    <div style={{ fontSize: 13, lineHeight: 1.6, color: MUTED, marginTop: 5 }}>{ev.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </SectionWrap>

        {/* FINALE — wedding details (map) */}
        <SectionWrap
          id="map"
          editable={ctx.editable}
          selected={sel(ctx, "map")}
          onSelect={ctx.onSectionSelect}
          label="Mərasim"
          className="text-center"
          style={{ padding: "14px 0 0" }}
        >
          <div
            style={{
              background: `linear-gradient(180deg,${PAPER},#F4EAD6)`,
              border: `1px solid ${LINE2}`,
              borderRadius: 20,
              padding: "30px 22px",
              boxShadow: "0 18px 40px -28px rgba(90,74,51,.6)",
            }}
          >
            <div
              style={{
                width: 62,
                height: 62,
                margin: "0 auto 14px",
                borderRadius: "50%",
                border: `2px solid ${GOLD}`,
                display: "grid",
                placeItems: "center",
                fontSize: 24,
                color: GOLD,
              }}
            >
              ∞
            </div>
            <div style={{ fontSize: 10.5, letterSpacing: 4, textTransform: "uppercase", color: GOLD2 }}>
              {ctx.startLabel}
            </div>
            <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 30, color: INK2, margin: "4px 0 2px" }}>
              Toy mərasimimiz
            </h2>
            <div style={{ fontFamily: HAND, fontSize: 28, color: GOLD }}>
              {c.couple.partnerA} &amp; {c.couple.partnerB}
            </div>
            <div style={{ marginTop: 18, textAlign: "left" }}>
              {[
                ["📅", "Tarix", ctx.startLabel],
                ["🕖", "Saat", "19:00"],
                ["📍", "Məkan", c.map.label],
              ].map(([ic, k, v], i, arr) => (
                <div
                  key={k}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 13,
                    padding: "12px 0",
                    borderBottom: i === arr.length - 1 ? "none" : `1px solid ${LINE}`,
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      flex: "0 0 40px",
                      borderRadius: "50%",
                      border: `1px solid ${LINE2}`,
                      display: "grid",
                      placeItems: "center",
                      fontSize: 17,
                      color: GOLD2,
                      background: "rgba(251,245,232,.6)",
                    }}
                  >
                    {ic}
                  </div>
                  <div>
                    <div style={{ fontSize: 9.5, letterSpacing: 2, textTransform: "uppercase", color: MUTED }}>{k}</div>
                    <div style={{ fontFamily: SERIF, fontSize: 18, color: INK2, marginTop: 1 }}>{v}</div>
                  </div>
                </div>
              ))}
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
          style={{ padding: "22px 0 8px" }}
        >
          <div style={{ display: "flex", justifyContent: "center", gap: 9 }}>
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
                  borderRadius: 13,
                  padding: "12px 5px",
                  background: "rgba(251,245,232,.7)",
                  textAlign: "center",
                }}
              >
                <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 28, color: GOLD2, lineHeight: 1 }}>{n}</div>
                <div
                  style={{
                    fontSize: 9,
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                    color: MUTED,
                    marginTop: 5,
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
          style={{ padding: "36px 22px 8px" }}
        >
          <ET
            ctx={ctx}
            tag="p"
            field={["final", "message"]}
            value={c.final.message}
            style={{ fontFamily: HAND, fontSize: 23, color: GOLD2 }}
          />
          {!ctx.editable && (
            <div
              style={{
                fontSize: 10,
                letterSpacing: 2,
                textTransform: "uppercase",
                color: MUTED,
                marginTop: 14,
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
