"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG =
  "radial-gradient(700px 440px at 50% -6%,rgba(217,168,142,.18),transparent 62%),linear-gradient(180deg,#F5F1EA,#F1ECE4 30%,#E8E0D2)";
const GOLD = "#B79A6A";
const GOLD2 = "#A8915F";
const INK = "#3A3326";
const INK2 = "#5A5040";
const MUTED = "#8A7E68";
const BLUSH = "#D9A88E";
const CARD = "rgba(58,51,38,.03)";
const PAPER = "#FBF8F2";
const LINE = "rgba(183,154,106,.3)";
const LINE2 = "rgba(183,154,106,.55)";

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      fontSize: 10,
      letterSpacing: "4px",
      textTransform: "uppercase",
      color: GOLD2,
      marginBottom: 8,
    }}
  >
    {children}
  </div>
);

const STATS = [
  { ic: "📅", k: "Doğum tarixi", v: "18 İyun 2026" },
  { ic: "🕐", k: "Saat", v: "07:42" },
  { ic: "⚖️", k: "Çəki", v: "3.4 kq" },
  { ic: "📏", k: "Boy", v: "51 sm" },
];

export function BirthdayAnnounceLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;

  return (
    <div style={{ fontFamily: SANS, color: INK, background: BG }}>
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 22px 50px" }}>
        {/* HERO */}
        <SectionWrap
          id="cover"
          editable={ctx.editable}
          selected={sel(ctx, "cover")}
          onSelect={ctx.onSectionSelect}
          label="Örtük"
          className="text-center"
          style={{ padding: compact ? "44px 16px 28px" : "62px 16px 36px" }}
        >
          <div style={{ fontSize: 18, color: GOLD, letterSpacing: "8px", opacity: 0.8 }}>
            ✦ ✦ ✦
          </div>
          <ET
            ctx={ctx}
            field={["cover", "kicker"]}
            value={c.cover.kicker}
            style={{
              fontFamily: HAND,
              fontSize: 24,
              color: BLUSH,
              marginTop: 14,
              display: "inline-block",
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
              fontSize: compact ? 38 : 46,
              lineHeight: 1.04,
              margin: "8px 0 10px",
              color: INK,
            }}
          />
          <div
            style={{
              fontFamily: SERIF,
              fontWeight: 600,
              fontSize: 24,
              color: GOLD2,
              letterSpacing: "2px",
            }}
          >
            {c.couple.partnerA}
          </div>
          <div style={{ width: 60, height: 1, background: LINE2, margin: "22px auto" }} />
          <p
            style={{
              fontFamily: SERIF,
              fontSize: 14,
              lineHeight: 1.75,
              color: INK2,
              maxWidth: 330,
              margin: "0 auto",
            }}
          >
            Kiçik bir ürək, böyük bir sevinc. Ailəmizə yeni bir ulduz qoşuldu.
          </p>
        </SectionWrap>

        {/* ONE BIG PHOTO */}
        <SectionWrap
          id="gallery"
          editable={ctx.editable}
          selected={sel(ctx, "gallery")}
          onSelect={ctx.onSectionSelect}
          label="Foto"
          className="text-center"
          style={{ padding: "38px 20px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>İlk şəklim</Eyebrow>
          <ET
            ctx={ctx}
            tag="h2"
            field={["gallery", "title"]}
            value={c.gallery.title}
            style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 28, color: INK }}
          />
          {(c.gallery.images.length ? c.gallery.images : [""]).map((photo, gi) => (
          <div
            key={gi}
            style={{
              margin: "20px auto 0",
              maxWidth: 320,
              border: `1px solid ${LINE2}`,
              borderRadius: 6,
              padding: 12,
              background: PAPER,
              boxShadow: "0 18px 40px -22px rgba(58,51,38,.4)",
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
                aspectRatio: "4/5",
                border: `1px dashed ${LINE2}`,
                borderRadius: 3,
                overflow: "hidden",
                display: "grid",
                placeItems: "center",
                color: MUTED,
                fontSize: 12,
                letterSpacing: "1px",
                background: CARD,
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
                "＋ Körpə fotosu əlavə et"
              )}
            </div>
            <div style={{ fontFamily: HAND, fontSize: 22, color: GOLD2, marginTop: 10 }}>
              ilk günümüz ♥
            </div>
          </div>
          ))}
        </SectionWrap>

        {/* BABY STATS */}
        <SectionWrap
          id="counter"
          editable={ctx.editable}
          selected={sel(ctx, "counter")}
          onSelect={ctx.onSectionSelect}
          label="Rəqəmlər"
          className="text-center"
          style={{ padding: "38px 20px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Doğum məlumatı</Eyebrow>
          <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 28, color: INK }}>
            Balaca rəqəmlər
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
              marginTop: 22,
            }}
          >
            <div
              style={{
                gridColumn: "1 / -1",
                border: `1px solid ${LINE}`,
                borderRadius: 14,
                padding: "20px 12px",
                background: PAPER,
              }}
            >
              <div style={{ fontSize: 24 }}>👶</div>
              <div
                style={{
                  fontSize: 9.5,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: MUTED,
                  marginTop: 8,
                }}
              >
                Ad
              </div>
              <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 22, color: GOLD2, marginTop: 2 }}>
                {c.couple.partnerA}
              </div>
            </div>
            {STATS.map((s) => (
              <div
                key={s.k}
                style={{
                  border: `1px solid ${LINE}`,
                  borderRadius: 14,
                  padding: "20px 12px",
                  background: PAPER,
                }}
              >
                <div style={{ fontSize: 24 }}>{s.ic}</div>
                <div
                  style={{
                    fontSize: 9.5,
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: MUTED,
                    marginTop: 8,
                  }}
                >
                  {s.k}
                </div>
                <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 22, color: GOLD2, marginTop: 2 }}>
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </SectionWrap>

        {/* TENDER NOTE */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Mesaj"
          className="text-center"
          style={{ padding: "38px 20px", borderTop: `1px solid ${LINE}` }}
        >
          <Eyebrow>Valideynlərdən</Eyebrow>
          <ET
            ctx={ctx}
            tag="h2"
            field={["letter", "title"]}
            value={c.letter.title}
            style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 28, color: INK }}
          />
          <div
            style={{
              marginTop: 14,
              textAlign: "left",
              border: `1px solid ${LINE}`,
              borderRadius: 6,
              padding: "26px 22px",
              background: PAPER,
            }}
          >
            <ET
              ctx={ctx}
              tag="p"
              field={["letter", "body"]}
              value={c.letter.body}
              style={{
                fontFamily: SERIF,
                fontSize: 17,
                lineHeight: 1.75,
                color: INK,
              }}
            />
            <div style={{ fontFamily: HAND, fontSize: 26, color: BLUSH, textAlign: "right", marginTop: 14 }}>
              sevən ana və atan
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
          style={{ padding: "36px 20px 8px" }}
        >
          <ET
            ctx={ctx}
            tag="p"
            field={["final", "message"]}
            value={c.final.message}
            style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 20, color: GOLD2 }}
          />
          {!ctx.editable && (
            <div
              style={{
                fontSize: 10,
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: MUTED,
                marginTop: 14,
                opacity: 0.75,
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
