"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG =
  "radial-gradient(640px 420px at 18% -4%,rgba(143,168,216,.3),transparent 60%),radial-gradient(640px 420px at 88% 4%,rgba(216,159,192,.3),transparent 60%),linear-gradient(160deg,#F2EEF6,#E6EDF6)";
const INK = "#4A4360";
const INK2 = "#5C5476";
const BLUE = "#8FA8D8";
const PINK = "#D89FC0";
const MUTED = "#857E9A";
const LINE2 = "rgba(74,67,96,.28)";
const GRAD = `linear-gradient(90deg,${BLUE},${PINK})`;

export function BabyGenderLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;
  const boyPct = 46;
  const girlPct = 54;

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
          style={{ padding: compact ? "44px 22px 28px" : "64px 22px 36px" }}
        >
          <ET
            ctx={ctx}
            field={["cover", "kicker"]}
            value={c.cover.kicker}
            style={{
              fontFamily: HAND,
              fontSize: 24,
              background: GRAD,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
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
              fontSize: compact ? 32 : 40,
              color: INK,
              lineHeight: 1.05,
              marginTop: 8,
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
            böyük sürpriz qarşıda
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              marginTop: 18,
              fontFamily: SERIF,
              fontSize: 22,
            }}
          >
            <span style={{ color: BLUE, fontWeight: 600 }}>Mavi</span>
            <span style={{ fontFamily: HAND, fontSize: 20, color: MUTED }}>yoxsa</span>
            <span style={{ color: PINK, fontWeight: 600 }}>Çəhrayı</span>
          </div>
          <div
            style={{
              fontFamily: SERIF,
              fontStyle: "italic",
              fontSize: 17,
              color: MUTED,
              marginTop: 16,
            }}
          >
            {c.couple.partnerA} &amp; {c.couple.partnerB}
          </div>
        </SectionWrap>

        {/* LETTER — the gift box reveal */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Mesaj"
          className="text-center"
          style={{ padding: "34px 22px" }}
        >
          <div
            style={{
              fontSize: 10.5,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: INK2,
              marginBottom: 8,
            }}
          >
            Böyük an
          </div>
          <ET
            ctx={ctx}
            tag="h2"
            field={["letter", "title"]}
            value={c.letter.title}
            style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: INK }}
          />
          <div style={{ position: "relative", width: 230, height: 230, margin: "18px auto 0" }}>
            <div
              style={{
                position: "absolute",
                left: 6,
                right: 6,
                top: 58,
                height: 42,
                borderRadius: 8,
                background: "linear-gradient(180deg,#fff,#e7eaf5)",
                border: `2px solid ${LINE2}`,
                zIndex: 4,
                boxShadow: "0 6px 14px -6px rgba(74,67,96,.4)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 15,
                right: 15,
                bottom: 0,
                height: 130,
                borderRadius: 8,
                background: "linear-gradient(180deg,#fff,#eef0f8)",
                border: `2px solid ${LINE2}`,
                boxShadow: "0 16px 30px -14px rgba(74,67,96,.4)",
                display: "grid",
                placeItems: "center",
              }}
            >
              <span
                style={{
                  fontFamily: SERIF,
                  fontSize: 64,
                  fontWeight: 700,
                  background: GRAD,
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                ?
              </span>
            </div>
          </div>
          <ET
            ctx={ctx}
            tag="p"
            field={["letter", "body"]}
            value={c.letter.body}
            style={{
              fontSize: 13.5,
              lineHeight: 1.7,
              color: MUTED,
              maxWidth: 330,
              margin: "28px auto 0",
            }}
          />
        </SectionWrap>

        {/* COUNTER — vote tally */}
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
              color: INK2,
              marginBottom: 8,
            }}
          >
            Sən nə deyirsən?
          </div>
          <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: INK }}>
            Səs ver
          </h2>
          <div style={{ maxWidth: 340, margin: "18px auto 0" }}>
            {[
              { lbl: "Oğlan", color: BLUE, fill: `linear-gradient(90deg,${BLUE},#a9bce4)`, pct: boyPct },
              { lbl: "Qız", color: PINK, fill: `linear-gradient(90deg,${PINK},#e6b6cf)`, pct: girlPct },
            ].map((r) => (
              <div
                key={r.lbl}
                style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 14 }}
              >
                <div
                  style={{
                    width: 64,
                    textAlign: "left",
                    fontFamily: SERIF,
                    fontSize: 17,
                    fontWeight: 600,
                    color: r.color,
                  }}
                >
                  {r.lbl}
                </div>
                <div
                  style={{
                    flex: 1,
                    height: 14,
                    borderRadius: 10,
                    background: "rgba(74,67,96,.08)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{ height: "100%", borderRadius: 10, width: `${r.pct}%`, background: r.fill }}
                  />
                </div>
                <div
                  style={{
                    width: 42,
                    textAlign: "right",
                    fontSize: 13,
                    fontWeight: 600,
                    color: INK2,
                  }}
                >
                  {r.pct}%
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
            style={{
              fontFamily: HAND,
              fontSize: 25,
              background: GRAD,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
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
