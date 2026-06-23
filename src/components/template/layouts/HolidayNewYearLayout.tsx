"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, pad, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG =
  "radial-gradient(700px 420px at 50% -4%,rgba(226,192,121,.13),transparent 60%)," +
  "radial-gradient(600px 400px at 90% 30%,rgba(27,58,42,.5),transparent 60%)," +
  "linear-gradient(180deg,#08130E,#0C1A14 30%,#102419)";
const GOLD = "#E2C079";
const GOLD2 = "#CBA85C";
const CREAM = "#F4ECCF";
const CREAM2 = "#FBF6E4";
const MUTED = "#9DAE9D";
const CARD = "rgba(255,255,255,.03)";
const LINE = "rgba(226,192,121,.20)";
const LINE2 = "rgba(226,192,121,.5)";

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      fontSize: 10.5,
      letterSpacing: "4px",
      textTransform: "uppercase",
      color: GOLD2,
      textAlign: "center",
      marginBottom: 14,
    }}
  >
    {children}
  </div>
);

const BAUBLES = [
  "radial-gradient(circle at 35% 30%,#f0d28a,#b8902f)",
  "radial-gradient(circle at 35% 30%,#7fd6a6,#1f6b45)",
  "radial-gradient(circle at 35% 30%,#e8b6c0,#9c3a52)",
  "radial-gradient(circle at 35% 30%,#f0d28a,#b8902f)",
];

export function HolidayNewYearLayout({ ctx }: { ctx: SiteRenderContext }) {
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
          style={{ padding: compact ? "44px 14px 30px" : "70px 14px 40px" }}
        >
          <div style={{ fontSize: 46, filter: "drop-shadow(0 6px 14px rgba(226,192,121,.35))" }}>
            🎄
          </div>
          <ET
            ctx={ctx}
            field={["cover", "kicker"]}
            value={c.cover.kicker}
            style={{
              fontFamily: HAND,
              fontSize: 24,
              color: GOLD2,
              display: "block",
              margin: "14px 0 4px",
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
              fontWeight: 600,
              fontSize: compact ? 34 : 42,
              lineHeight: 1.05,
              color: CREAM2,
              textShadow: "0 4px 30px rgba(226,192,121,.25)",
            }}
          />
          <div
            style={{
              fontFamily: SERIF,
              fontWeight: 700,
              fontSize: compact ? 46 : 58,
              letterSpacing: "6px",
              color: GOLD,
              marginTop: 10,
              lineHeight: 1,
            }}
          >
            2026
          </div>
          <div style={{ color: GOLD, letterSpacing: "10px", fontSize: 16, marginTop: 18, opacity: 0.85 }}>
            ✦ ❄ ✦ ❄ ✦
          </div>
        </SectionWrap>

        {/* COUNTDOWN */}
        <SectionWrap
          id="counter"
          editable={ctx.editable}
          selected={sel(ctx, "counter")}
          onSelect={ctx.onSectionSelect}
          label="Sayğac"
          style={{ padding: "40px 6px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Yeni ilə qədər</Eyebrow>
          <h2
            style={{
              fontFamily: SERIF,
              fontWeight: 600,
              fontSize: 27,
              color: CREAM2,
              textAlign: "center",
            }}
          >
            Geri sayım başladı
          </h2>
          <div style={{ display: "flex", justifyContent: "center", gap: 9, marginTop: 8 }}>
            {[
              [ctx.days, "Gün"],
              [pad(ctx.hours), "Saat"],
              [pad(ctx.mins), "Dəqiqə"],
              [pad(ctx.secs), "Saniyə"],
            ].map(([n, l]) => (
              <div
                key={l}
                style={{
                  flex: 1,
                  maxWidth: 80,
                  border: `1px solid ${LINE}`,
                  borderRadius: 16,
                  padding: "16px 6px",
                  background: CARD,
                  boxShadow: "inset 0 0 28px rgba(226,192,121,.06)",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: SERIF,
                    fontWeight: 700,
                    fontSize: 34,
                    color: GOLD,
                    lineHeight: 1,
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
                    marginTop: 7,
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              textAlign: "center",
              fontFamily: HAND,
              fontSize: 20,
              color: GOLD2,
              marginTop: 18,
            }}
          >
            {ctx.startLabel} · yeni başlanğıca doğru
          </div>
        </SectionWrap>

        {/* WISH NOTE */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Mesaj"
          style={{ padding: "40px 6px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Ürəkdən</Eyebrow>
          <div style={{ display: "flex", justifyContent: "center", gap: 22, margin: "6px 0 16px" }}>
            {BAUBLES.map((bg, i) => (
              <span
                key={i}
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  background: bg,
                  boxShadow: "inset -6px -6px 12px rgba(0,0,0,.4),0 6px 14px -6px rgba(0,0,0,.6)",
                }}
              />
            ))}
          </div>
          <div
            style={{
              border: `1px solid ${LINE}`,
              borderRadius: 18,
              padding: "28px 24px",
              background: "linear-gradient(180deg,rgba(226,192,121,.05),rgba(255,255,255,.01))",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -15,
                left: "50%",
                transform: "translateX(-50%)",
                fontSize: 26,
                color: GOLD,
                background: "#0C1A14",
                padding: "0 10px",
              }}
            >
              ❅
            </div>
            <ET
              ctx={ctx}
              tag="p"
              field={["letter", "body"]}
              value={c.letter.body}
              style={{
                fontFamily: SERIF,
                fontSize: 18,
                lineHeight: 1.75,
                color: CREAM,
                textAlign: "center",
              }}
            />
            <div
              style={{
                fontFamily: HAND,
                fontSize: 26,
                color: GOLD,
                textAlign: "right",
                marginTop: 16,
              }}
            >
              Sevgiylə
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
          style={{ padding: "40px 6px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>İlin ən gözəl anları</Eyebrow>
          <ET
            ctx={ctx}
            tag="h2"
            field={["gallery", "title"]}
            value={c.gallery.title}
            style={{
              fontFamily: SERIF,
              fontWeight: 600,
              fontSize: 27,
              color: CREAM2,
              textAlign: "center",
            }}
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 11,
              marginTop: 16,
            }}
          >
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
                  gridColumn: i === 0 ? "1 / -1" : undefined,
                  minHeight: i === 0 ? 150 : 108,
                  border: `1.5px dashed ${LINE2}`,
                  borderRadius: 14,
                  overflow: "hidden",
                  background: CARD,
                  display: "grid",
                  placeItems: "center",
                  color: GOLD2,
                  fontSize: 12,
                  cursor: ctx.editable ? "pointer" : "default",
                }}
              >
                {src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={src}
                    alt=""
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  "＋ Foto"
                )}
              </div>
            ))}
          </div>
        </SectionWrap>

        {/* MUSIC */}
        <SectionWrap
          id="video"
          editable={ctx.editable}
          selected={sel(ctx, "video")}
          onSelect={ctx.onSectionSelect}
          label="Melodiya"
          style={{ padding: "40px 6px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Bayram melodiyası</Eyebrow>
          <h2
            style={{
              fontFamily: SERIF,
              fontWeight: 600,
              fontSize: 27,
              color: CREAM2,
              textAlign: "center",
            }}
          >
            Sənin üçün bir mahnı
          </h2>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              border: `1px solid ${LINE}`,
              borderRadius: 16,
              padding: "14px 18px",
              background: CARD,
              marginTop: 16,
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                flex: "0 0 46px",
                borderRadius: "50%",
                color: "#0C1A14",
                fontSize: 17,
                background: `linear-gradient(135deg,${GOLD},${GOLD2})`,
                display: "grid",
                placeItems: "center",
              }}
            >
              ▶
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 26, flex: 1 }}>
              {[40, 70, 100, 55, 85, 30].map((h, i) => (
                <i
                  key={i}
                  style={{
                    flex: 1,
                    background: `linear-gradient(180deg,${GOLD},${GOLD2})`,
                    borderRadius: 2,
                    height: `${h}%`,
                  }}
                />
              ))}
            </div>
            <div style={{ fontSize: 12, color: MUTED }}>
              <ET
                ctx={ctx}
                tag="span"
                field={["video", "title"]}
                value={c.video.title}
                style={{ display: "block", color: CREAM, fontSize: 13, fontFamily: SERIF }}
              />
              bayram melodiyası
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
          style={{ padding: "38px 6px 6px", borderTop: `1px solid ${LINE}`, marginTop: 10 }}
        >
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
              LoveGift.az · {c.couple.partnerA} &amp; {c.couple.partnerB}
            </div>
          )}
        </SectionWrap>
      </div>
    </div>
  );
}
