"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG =
  "radial-gradient(700px 460px at 50% -5%,rgba(199,182,240,.16),transparent 60%)," +
  "radial-gradient(600px 420px at 100% 60%,rgba(232,166,200,.12),transparent 60%)," +
  "linear-gradient(180deg,#161228,#1C1830 35%,#221C40)";
const LAV = "#C7B6F0";
const LAV2 = "#A892E0";
const CREAM = "#F2EEFB";
const CREAM2 = "#FBF9FF";
const PINK = "#E8A6C8";
const MUTED = "#9A90B8";
const LINE = "rgba(199,182,240,.22)";

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      fontSize: 10.5,
      letterSpacing: "4px",
      textTransform: "uppercase",
      color: LAV2,
      textAlign: "center",
      marginBottom: 12,
    }}
  >
    {children}
  </div>
);

const CHAT = [
  { who: "them", text: "Bu gün köhnə şəkillərimizə baxdım və birdən səni çox darıxdım 🥺" },
  { who: "me", text: "Uzaqlıq sadəcə məsafədir, sən isə həmişə düşüncələrimdəsən 💜" },
  { who: "them", text: "Nə vaxt görüşürük? Çox şey danışmalıyam 🤍" },
];

export function HolidayMissYouLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;

  return (
    <div style={{ fontFamily: SANS, color: CREAM, background: BG }}>
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 22px 50px" }}>
        {/* HERO */}
        <SectionWrap
          id="cover"
          editable={ctx.editable}
          selected={sel(ctx, "cover")}
          onSelect={ctx.onSectionSelect}
          label="Örtük"
          className="text-center"
          style={{ padding: compact ? "48px 10px 30px" : "74px 10px 36px" }}
        >
          <div
            style={{
              display: "inline-grid",
              placeItems: "center",
              width: 84,
              height: 84,
              borderRadius: "50%",
              background: `linear-gradient(150deg,${LAV},${PINK})`,
              fontSize: 38,
              boxShadow: "0 14px 36px -10px rgba(199,182,240,.6)",
            }}
          >
            💜
          </div>
          <ET
            ctx={ctx}
            field={["cover", "kicker"]}
            value={c.cover.kicker}
            style={{
              fontFamily: HAND,
              fontSize: 25,
              color: LAV,
              display: "block",
              margin: "18px 0 2px",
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
              fontSize: compact ? 36 : 46,
              color: CREAM2,
              lineHeight: 1.02,
            }}
          />
        </SectionWrap>

        {/* CHAT */}
        <SectionWrap
          id="timeline"
          editable={ctx.editable}
          selected={sel(ctx, "timeline")}
          onSelect={ctx.onSectionSelect}
          label="Mesajlar"
          style={{ padding: "36px 4px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Sənə dedim ki</Eyebrow>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 6 }}>
            {CHAT.map((m, i) => {
              const me = m.who === "me";
              return (
                <div
                  key={i}
                  style={{
                    maxWidth: "84%",
                    alignSelf: me ? "flex-end" : "flex-start",
                    padding: "14px 18px",
                    fontSize: 14,
                    lineHeight: 1.55,
                    borderRadius: me ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                    background: me
                      ? `linear-gradient(135deg,${LAV},${LAV2})`
                      : "rgba(255,255,255,.05)",
                    border: me ? "none" : `1px solid ${LINE}`,
                    color: me ? "#221C40" : CREAM,
                    fontWeight: me ? 500 : 400,
                  }}
                >
                  {m.text}
                  <span
                    style={{
                      display: "block",
                      fontSize: 9,
                      letterSpacing: "1px",
                      color: me ? "rgba(34,28,64,.55)" : MUTED,
                      marginTop: 6,
                      textTransform: "uppercase",
                    }}
                  >
                    indi
                  </span>
                </div>
              );
            })}
          </div>
        </SectionWrap>

        {/* WARM LETTER */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Məktub"
          style={{ padding: "36px 4px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Ürəkdən</Eyebrow>
          <ET
            ctx={ctx}
            tag="h2"
            field={["letter", "title"]}
            value={c.letter.title}
            style={{
              fontFamily: SERIF,
              fontWeight: 600,
              fontSize: 26,
              color: CREAM2,
              textAlign: "center",
            }}
          />
          <div
            style={{
              border: `1px solid ${LINE}`,
              borderRadius: 20,
              padding: "28px 24px",
              marginTop: 16,
              background: "linear-gradient(180deg,rgba(199,182,240,.06),rgba(232,166,200,.03))",
            }}
          >
            <ET
              ctx={ctx}
              tag="p"
              field={["letter", "body"]}
              value={c.letter.body}
              style={{ fontFamily: SERIF, fontSize: 18, lineHeight: 1.8, color: CREAM }}
            />
            <div
              style={{
                fontFamily: HAND,
                fontSize: 28,
                color: LAV,
                textAlign: "right",
                marginTop: 14,
              }}
            >
              Dostundan
            </div>
          </div>
        </SectionWrap>

        {/* POLAROID */}
        <SectionWrap
          id="gallery"
          editable={ctx.editable}
          selected={sel(ctx, "gallery")}
          onSelect={ctx.onSectionSelect}
          label="Xatirə"
          style={{ padding: "36px 4px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Kiçik bir xatirə</Eyebrow>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 16,
              marginTop: 6,
            }}
          >
            {(c.gallery.images.length ? c.gallery.images : [""]).map((photo, gi) => (
              <div
                key={gi}
                style={{
                  background: "#fff",
                  padding: "12px 12px 28px",
                  borderRadius: 6,
                  transform: `rotate(${gi % 2 === 0 ? -3 : 3}deg)`,
                  boxShadow: "0 18px 40px -16px rgba(0,0,0,.7)",
                  width: 200,
                }}
              >
                <div
                  onClick={(e) => {
                    if (ctx.editable) {
                      e.stopPropagation();
                      ctx.triggerUpload("gallery-replace", gi);
                    }
                  }}
                  style={{
                    border: "1.5px dashed #c9b6e8",
                    borderRadius: 4,
                    minHeight: 180,
                    display: "grid",
                    placeItems: "center",
                    color: "#a892e0",
                    fontSize: 12,
                    background: "#faf7ff",
                    overflow: "hidden",
                    cursor: ctx.editable ? "pointer" : "default",
                  }}
                >
                  {photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={photo}
                      alt=""
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ) : (
                    "＋ Foto əlavə et"
                  )}
                </div>
              </div>
            ))}
          </div>
          <ET
            ctx={ctx}
            field={["gallery", "title"]}
            value={c.gallery.title}
            style={{
              fontFamily: HAND,
              fontSize: 21,
              color: "#6a5a9a",
              textAlign: "center",
              marginTop: 14,
            }}
          />
        </SectionWrap>

        {/* VOICE NOTE */}
        <SectionWrap
          id="video"
          editable={ctx.editable}
          selected={sel(ctx, "video")}
          onSelect={ctx.onSectionSelect}
          label="Səs mesajı"
          style={{ padding: "36px 4px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Sənin üçün səs mesajı</Eyebrow>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              border: `1px solid ${LINE}`,
              borderRadius: 40,
              padding: "12px 18px",
              background: "linear-gradient(135deg,rgba(199,182,240,.12),rgba(232,166,200,.08))",
              marginTop: 6,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                flex: "0 0 48px",
                borderRadius: "50%",
                color: "#221C40",
                fontSize: 18,
                background: `linear-gradient(135deg,${LAV},${PINK})`,
                display: "grid",
                placeItems: "center",
              }}
            >
              ▶
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 3, height: 30, flex: 1 }}>
              {[30, 60, 90, 45, 75, 40, 85, 50, 70, 35].map((h, i) => (
                <i
                  key={i}
                  style={{ flex: 1, background: LAV, borderRadius: 3, height: `${h}%`, opacity: 0.55 }}
                />
              ))}
            </div>
            <div style={{ fontSize: 11, color: MUTED, whiteSpace: "nowrap" }}>
              <ET
                ctx={ctx}
                tag="span"
                field={["video", "title"]}
                value={c.video.title}
                style={{ display: "block", color: CREAM, fontFamily: SERIF, fontSize: 13 }}
              />
              səs mesajı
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
          style={{ padding: "38px 4px 4px", borderTop: `1px solid ${LINE}`, marginTop: 10 }}
        >
          <ET
            ctx={ctx}
            tag="p"
            field={["final", "message"]}
            value={c.final.message}
            style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 19, color: LAV2 }}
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
