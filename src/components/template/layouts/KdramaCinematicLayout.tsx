"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG = "linear-gradient(160deg,#1E101A,#2A1822 35%,#3A1F2C)";
const PINK = "#FFC9D8";
const ROSE = "var(--t-accent, #E78BA6)";
const CREAM = "#FFF4F7";
const CREAM2 = "#FFFFFF";
const MUTED = "#C39DAC";
const LINE = "rgba(255,201,216,.18)";
const LINE2 = "rgba(255,201,216,.42)";

const EpHead = ({ no, title }: { no: string; title: string }) => (
  <>
    <div
      style={{
        fontFamily: SERIF,
        fontStyle: "italic",
        fontSize: 15,
        color: ROSE,
        letterSpacing: 2,
      }}
    >
      {no}
    </div>
    <div style={{ width: 40, height: 2, background: LINE2, margin: "10px 0 12px" }} />
    <h2
      style={{
        fontFamily: SERIF,
        fontWeight: 600,
        fontSize: 30,
        color: CREAM2,
        lineHeight: 1.1,
      }}
    >
      {title}
    </h2>
  </>
);

export function KdramaCinematicLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;

  return (
    <div style={{ fontFamily: SANS, color: CREAM, background: BG }}>
      <div style={{ maxWidth: 440, margin: "0 auto" }}>
        {/* CINEMATIC HERO */}
        <SectionWrap
          id="cover"
          editable={ctx.editable}
          selected={sel(ctx, "cover")}
          onSelect={ctx.onSectionSelect}
          label="Örtük"
          className="relative overflow-hidden text-center"
          style={{
            height: compact ? 360 : 520,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            background:
              "radial-gradient(120% 80% at 50% 30%,rgba(122,43,69,.5),transparent 60%),linear-gradient(160deg,#3A1F2C,#23121C)",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 48,
              background: "#000",
              zIndex: 3,
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 48,
              background: "#000",
              zIndex: 3,
            }}
          />
          <ET
            ctx={ctx}
            field={["cover", "kicker"]}
            value={c.cover.kicker}
            style={{
              zIndex: 2,
              fontSize: 11,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: PINK,
              opacity: 0.85,
            }}
          />
          <h1
            style={{
              zIndex: 2,
              fontFamily: SERIF,
              fontWeight: 700,
              fontSize: compact ? 38 : 46,
              color: CREAM2,
              lineHeight: 1.04,
              marginTop: 10,
              textShadow: "0 4px 26px rgba(0,0,0,.5)",
            }}
          >
            {c.couple.partnerA}
            <span
              style={{
                display: "block",
                fontFamily: HAND,
                fontSize: 40,
                color: ROSE,
                lineHeight: 0.7,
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
              zIndex: 2,
              fontFamily: SERIF,
              fontStyle: "italic",
              fontSize: 18,
              color: PINK,
              marginTop: 16,
            }}
          />
        </SectionWrap>

        {/* EPISODE 01 — letter */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Məktub"
          style={{ padding: "44px 24px", borderBottom: `1px solid ${LINE}` }}
        >
          <EpHead no="Epizod 01" title={c.letter.title} />
          <ET
            ctx={ctx}
            tag="p"
            field={["letter", "body"]}
            value={c.letter.body}
            style={{ fontSize: 14, lineHeight: 1.85, color: MUTED, marginTop: 14 }}
          />
          <div
            style={{
              marginTop: 20,
              background: "rgba(0,0,0,.4)",
              borderLeft: `3px solid ${ROSE}`,
              padding: "14px 16px",
              borderRadius: "0 8px 8px 0",
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: PINK,
                opacity: 0.8,
              }}
            >
              Altyazı
            </div>
            <div
              style={{
                fontFamily: SERIF,
                fontStyle: "italic",
                fontSize: 18,
                color: CREAM,
                marginTop: 6,
                lineHeight: 1.5,
              }}
            >
              &quot;Səni ilk gördüyüm an ürəyim dedi: bax bu odur.&quot;
            </div>
          </div>
        </SectionWrap>

        {/* EPISODE 02 — circular gallery */}
        <SectionWrap
          id="gallery"
          editable={ctx.editable}
          selected={sel(ctx, "gallery")}
          onSelect={ctx.onSectionSelect}
          label="Qalereya"
          style={{ padding: "44px 24px", borderBottom: `1px solid ${LINE}` }}
        >
          <EpHead no="Epizod 02" title={c.gallery.title} />
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 16,
              justifyContent: "center",
              marginTop: 24,
            }}
          >
            {c.gallery.images.slice(0, 4).map((src, i) => (
              <div
                key={i}
                onClick={(e) => {
                  if (ctx.editable) {
                    e.stopPropagation();
                    ctx.triggerUpload("gallery-replace", i);
                  }
                }}
                style={{
                  width: i === 0 ? 160 : 118,
                  height: i === 0 ? 160 : 118,
                  borderRadius: "50%",
                  border: `2px solid ${LINE2}`,
                  overflow: "hidden",
                  boxShadow: "0 14px 30px -14px rgba(0,0,0,.7)",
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

        {/* EPISODE 03 — moments timeline */}
        <SectionWrap
          id="timeline"
          editable={ctx.editable}
          selected={sel(ctx, "timeline")}
          onSelect={ctx.onSectionSelect}
          label="Xatirələr"
          style={{ padding: "44px 24px", borderBottom: `1px solid ${LINE}` }}
        >
          <EpHead no="Epizod 03" title={c.timeline.title} />
          <div style={{ marginTop: 18 }}>
            {c.timeline.events.map((ev, i) => (
              <div
                key={i}
                style={{ display: "flex", gap: 14, padding: "13px 0", alignItems: "flex-start" }}
              >
                <div
                  style={{
                    flex: "0 0 58px",
                    fontFamily: SERIF,
                    fontSize: 17,
                    color: ROSE,
                    textAlign: "right",
                    paddingTop: 2,
                  }}
                >
                  {`S${pad2(i + 1)}`}
                </div>
                <div
                  style={{
                    borderLeft: `1px solid ${LINE2}`,
                    paddingLeft: 16,
                    position: "relative",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      left: -5,
                      top: 7,
                      width: 9,
                      height: 9,
                      borderRadius: "50%",
                      background: ROSE,
                    }}
                  />
                  <div style={{ fontFamily: SERIF, fontSize: 18, color: CREAM }}>
                    {ev.title}
                  </div>
                  <div
                    style={{ fontSize: 12.5, color: MUTED, marginTop: 2, lineHeight: 1.55 }}
                  >
                    {ev.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionWrap>

        {/* OST — music (video slot) */}
        <SectionWrap
          id="video"
          editable={ctx.editable}
          selected={sel(ctx, "video")}
          onSelect={ctx.onSectionSelect}
          label="OST / Musiqi"
          style={{ padding: "44px 24px" }}
        >
          <EpHead no="OST" title="Bizim mahnı" />
          <div
            style={{
              marginTop: 20,
              display: "flex",
              alignItems: "center",
              gap: 14,
              background: "rgba(0,0,0,.35)",
              border: `1px solid ${LINE}`,
              borderRadius: 14,
              padding: "14px 16px",
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                flex: "0 0 46px",
                borderRadius: "50%",
                border: `1px solid ${LINE2}`,
                color: PINK,
                background: "rgba(255,255,255,.03)",
                display: "grid",
                placeItems: "center",
                fontSize: 16,
              }}
            >
              ▶
            </div>
            <div style={{ textAlign: "left" }}>
              <ET
                ctx={ctx}
                field={["video", "title"]}
                value={c.video.title}
                style={{ fontFamily: SERIF, fontSize: 18, color: CREAM }}
              />
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: MUTED,
                  marginTop: 2,
                }}
              >
                {c.couple.partnerA} &amp; {c.couple.partnerB}
              </div>
            </div>
            <div
              style={{
                marginLeft: "auto",
                display: "flex",
                alignItems: "flex-end",
                gap: 3,
                height: 24,
              }}
            >
              {[0, 0.2, 0.4, 0.1, 0.3].map((d, i) => (
                <i
                  key={i}
                  className="lv-eq"
                  style={{
                    width: 3,
                    height: 5,
                    background: ROSE,
                    borderRadius: 2,
                    display: "inline-block",
                    animationDelay: `${d}s`,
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
          style={{ padding: "40px 24px 20px" }}
        >
          <ET
            ctx={ctx}
            tag="p"
            field={["final", "message"]}
            value={c.final.message}
            style={{
              fontFamily: SERIF,
              fontStyle: "italic",
              fontSize: 22,
              color: PINK,
            }}
          />
          {!ctx.editable && (
            <div
              style={{
                fontSize: 10,
                letterSpacing: 2,
                textTransform: "uppercase",
                color: MUTED,
                marginTop: 16,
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

const pad2 = (n: number) => String(n).padStart(2, "0");
