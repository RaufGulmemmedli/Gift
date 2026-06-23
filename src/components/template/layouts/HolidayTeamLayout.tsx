"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG =
  "radial-gradient(700px 460px at 50% -6%,rgba(226,192,121,.12),transparent 60%)," +
  "linear-gradient(180deg,#0A0F1A,#0D1320 35%,#101729)";
const GOLD = "#E2C079";
const GOLD2 = "#CBA85C";
const INK = "#EAF0FA";
const INK2 = "#FBFCFE";
const STEEL = "#8FA0C0";
const MUTED = "#7F8DA8";
const CARD = "rgba(255,255,255,.03)";
const LINE = "rgba(226,192,121,.18)";
const LINE2 = "rgba(226,192,121,.45)";

const STATS = [
  ["5", "İl təcrübə"],
  ["28", "Layihə"],
  ["№1", "Komanda"],
];

export function HolidayTeamLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;
  const recipient = c.couple.partnerB || "Aysel Tağıyeva";
  const initials =
    recipient
      .split(/\s+/)
      .map((w) => w[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase() || "AT";

  return (
    <div style={{ fontFamily: SANS, color: INK, background: BG }}>
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 0 50px" }}>
        {/* MASTHEAD */}
        <SectionWrap
          id="cover"
          editable={ctx.editable}
          selected={sel(ctx, "cover")}
          onSelect={ctx.onSectionSelect}
          label="Örtük"
          className="text-center"
          style={{
            padding: compact ? "44px 26px 26px" : "64px 26px 30px",
            borderBottom: `2px solid ${LINE2}`,
            background: "linear-gradient(180deg,rgba(226,192,121,.06),transparent)",
          }}
        >
          <span
            style={{
              display: "inline-block",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "3px",
              color: GOLD,
              border: `1px solid ${LINE2}`,
              borderRadius: 4,
              padding: "6px 14px",
              textTransform: "uppercase",
            }}
          >
            İŞ · Komanda
          </span>
          <div
            style={{
              width: 64,
              height: 64,
              margin: "22px auto 16px",
              border: `1.5px solid ${GOLD}`,
              borderRadius: 10,
              display: "grid",
              placeItems: "center",
              fontFamily: SERIF,
              fontWeight: 700,
              fontSize: 26,
              color: GOLD,
              boxShadow: "0 0 30px rgba(226,192,121,.18)",
              transform: "rotate(45deg)",
            }}
          >
            <span style={{ transform: "rotate(-45deg)" }}>★</span>
          </div>
          <div style={{ fontSize: 11, letterSpacing: "5px", textTransform: "uppercase", color: STEEL }}>
            Şirkət · 2026
          </div>
          <ET
            ctx={ctx}
            tag="h1"
            field={["cover", "title"]}
            value={c.cover.title}
            style={{
              fontFamily: SERIF,
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: compact ? 32 : 40,
              color: INK2,
              margin: "8px 0 0",
              lineHeight: 1.05,
            }}
          />
          <ET
            ctx={ctx}
            field={["cover", "kicker"]}
            value={c.cover.kicker}
            style={{ fontFamily: HAND, fontSize: 21, color: GOLD, marginTop: 8 }}
          />
          <div
            style={{
              height: 2,
              background: `linear-gradient(90deg,transparent,${GOLD},transparent)`,
              margin: "22px auto 0",
              width: "70%",
            }}
          />
        </SectionWrap>

        {/* RECIPIENT + ACHIEVEMENT */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Təbrik"
          style={{ padding: "38px 26px", borderBottom: `1px solid ${LINE}` }}
        >
          <div style={{ fontSize: 10, letterSpacing: "4px", textTransform: "uppercase", color: GOLD2, marginBottom: 12 }}>
            Təbrik ünvanı
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 58,
                height: 58,
                flex: "0 0 58px",
                borderRadius: "50%",
                border: `1px solid ${LINE2}`,
                display: "grid",
                placeItems: "center",
                fontFamily: SERIF,
                fontWeight: 600,
                fontSize: 24,
                color: GOLD,
                background: CARD,
              }}
            >
              {initials}
            </div>
            <div>
              <div style={{ fontSize: 10, letterSpacing: "2px", textTransform: "uppercase", color: MUTED }}>
                Hörmətli
              </div>
              <div style={{ fontFamily: SERIF, fontSize: 24, color: INK2, lineHeight: 1.1, marginTop: 2 }}>
                {recipient}
              </div>
              <div style={{ fontSize: 12, color: STEEL, marginTop: 3 }}>Marketinq Departamenti</div>
            </div>
          </div>

          <div
            style={{
              border: `1px solid ${LINE}`,
              borderLeft: `3px solid ${GOLD}`,
              borderRadius: "0 14px 14px 0",
              padding: "24px 22px",
              background: CARD,
              marginTop: 24,
            }}
          >
            <div style={{ fontSize: 13, color: GOLD, letterSpacing: "2px", textTransform: "uppercase", fontWeight: 600 }}>
              ★ Vəzifə artımı
            </div>
            <ET
              ctx={ctx}
              tag="p"
              field={["letter", "body"]}
              value={c.letter.body}
              style={{ fontFamily: SERIF, fontSize: 18, lineHeight: 1.75, color: INK, marginTop: 12 }}
            />
          </div>
        </SectionWrap>

        {/* STATS */}
        <SectionWrap
          id="counter"
          editable={ctx.editable}
          selected={sel(ctx, "counter")}
          onSelect={ctx.onSectionSelect}
          label="Statistika"
          style={{ padding: "38px 26px", borderBottom: `1px solid ${LINE}` }}
        >
          <div style={{ fontSize: 10, letterSpacing: "4px", textTransform: "uppercase", color: GOLD2, marginBottom: 12 }}>
            Bir baxışda
          </div>
          <div style={{ display: "flex", gap: 11 }}>
            {STATS.map(([n, l]) => (
              <div
                key={l}
                style={{
                  flex: 1,
                  border: `1px solid ${LINE}`,
                  borderRadius: 14,
                  padding: "18px 8px",
                  textAlign: "center",
                  background: CARD,
                }}
              >
                <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 30, color: GOLD, lineHeight: 1 }}>
                  {n}
                </div>
                <div style={{ fontSize: 9.5, letterSpacing: "1.5px", textTransform: "uppercase", color: MUTED, marginTop: 7 }}>
                  {l}
                </div>
              </div>
            ))}
          </div>
        </SectionWrap>

        {/* TIMELINE */}
        <SectionWrap
          id="timeline"
          editable={ctx.editable}
          selected={sel(ctx, "timeline")}
          onSelect={ctx.onSectionSelect}
          label="Dönüm nöqtələri"
          style={{ padding: "38px 26px", borderBottom: `1px solid ${LINE}` }}
        >
          <div style={{ fontSize: 10, letterSpacing: "4px", textTransform: "uppercase", color: GOLD2, marginBottom: 12 }}>
            Birlikdə keçilən yol
          </div>
          <ET
            ctx={ctx}
            tag="h2"
            field={["timeline", "title"]}
            value={c.timeline.title}
            style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 26, color: INK2 }}
          />
          <div style={{ marginTop: 18, position: "relative", paddingLeft: 24 }}>
            <div
              style={{
                position: "absolute",
                left: 6,
                top: 6,
                bottom: 6,
                width: 2,
                background: LINE2,
              }}
            />
            {c.timeline.events.map((ev, i) => (
              <div key={i} style={{ position: "relative", padding: "0 0 22px" }}>
                <div
                  style={{
                    position: "absolute",
                    left: -22,
                    top: 4,
                    width: 11,
                    height: 11,
                    borderRadius: "50%",
                    background: GOLD,
                    boxShadow: "0 0 0 4px rgba(226,192,121,.15)",
                  }}
                />
                <div style={{ fontSize: 11, letterSpacing: "2px", color: GOLD2, fontWeight: 600 }}>
                  {ev.date}
                </div>
                <div style={{ fontFamily: SERIF, fontSize: 18, color: INK, marginTop: 2 }}>
                  {ev.title}
                </div>
                {ev.desc && (
                  <div style={{ fontSize: 12, color: STEEL, marginTop: 3 }}>{ev.desc}</div>
                )}
              </div>
            ))}
          </div>
        </SectionWrap>

        {/* SIGNATURE + FOOT */}
        <SectionWrap
          id="final"
          editable={ctx.editable}
          selected={sel(ctx, "final")}
          onSelect={ctx.onSectionSelect}
          label="Son mesaj"
          style={{ padding: "38px 26px 4px" }}
        >
          <div
            style={{
              border: `1px solid ${LINE2}`,
              borderRadius: 16,
              padding: "26px 22px",
              textAlign: "center",
              background: "linear-gradient(180deg,rgba(226,192,121,.06),transparent)",
            }}
          >
            <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 19, color: INK, lineHeight: 1.6 }}>
              &quot;Böyük işlər heç vaxt bir nəfər tərəfindən görülmür — onlar komanda tərəfindən
              görülür. Sənin liderliyin bizi daha da irəli aparacaq.&quot;
            </div>
            <div style={{ fontFamily: HAND, fontSize: 30, color: GOLD, marginTop: 18 }}>Komandadan</div>
            <div style={{ fontSize: 11, letterSpacing: "2px", textTransform: "uppercase", color: MUTED, marginTop: 4 }}>
              bütün kollektiv adından
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: 26 }}>
            <ET
              ctx={ctx}
              tag="p"
              field={["final", "message"]}
              value={c.final.message}
              style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 19, color: GOLD2 }}
            />
            {!ctx.editable && (
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: MUTED,
                  marginTop: 8,
                }}
              >
                LoveGift.az · {c.couple.partnerA} · Komandadan
              </div>
            )}
          </div>
        </SectionWrap>
      </div>
    </div>
  );
}
