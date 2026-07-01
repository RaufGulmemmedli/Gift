"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG =
  "radial-gradient(700px 440px at 50% -6%,rgba(224,160,122,.16),transparent 60%),linear-gradient(180deg,#23150F,#2A1A14 32%,#321E16)";
const TERRA = "#E0A07A";
const TERRA2 = "#C9805C";
const CREAM = "#FBEEE2";
const CREAM2 = "#FFF7EF";
const MUTED = "#B89684";
const LINE = "rgba(224,160,122,.2)";
const LINE2 = "rgba(224,160,122,.42)";
const CARD = "rgba(255,255,255,.03)";

const CHIPS = [
  "səbrin üçün",
  "isti yeməklərin üçün",
  "dualar üçün",
  "qucağın üçün",
  "nağılların üçün",
  "sonsuz sevgin üçün",
];
const GAL_CAPS = ["uşaqlıq", "bayram günü", "birlikdə", "ən sevimlim"];
const GAL_ROT = [-3, 2.5, 2, -2.5];

export function BabyParentsLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;

  return (
    <div style={{ fontFamily: SANS, color: CREAM, background: BG }}>
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 20px 50px" }}>
        {/* COVER */}
        <SectionWrap
          id="cover"
          editable={ctx.editable}
          selected={sel(ctx, "cover")}
          onSelect={ctx.onSectionSelect}
          label="Örtük"
          className="text-center"
          style={{ padding: compact ? "44px 22px 26px" : "64px 22px 34px" }}
        >
          <div
            style={{
              width: 104,
              height: 104,
              margin: "0 auto 20px",
              border: `1px solid ${LINE2}`,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontSize: 44,
              background: "rgba(36,21,16,.5)",
              boxShadow: "inset 0 0 34px rgba(224,160,122,.16)",
            }}
          >
            💝
          </div>
          <ET
            ctx={ctx}
            field={["cover", "kicker"]}
            value={c.cover.kicker}
            style={{ fontFamily: HAND, fontSize: 24, color: TERRA }}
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
              color: CREAM2,
              lineHeight: 1.05,
              marginTop: 4,
            }}
          />
          <div
            style={{
              fontFamily: SERIF,
              fontStyle: "italic",
              fontSize: 18,
              color: TERRA2,
              marginTop: 8,
            }}
          >
            əziz anam, hər şey üçün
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
            sənin balandan
          </div>
        </SectionWrap>

        {/* LETTER — letter + gratitude chips */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Məktub"
          className="text-center"
          style={{ padding: "36px 22px" }}
        >
          <div
            style={{
              fontSize: 10.5,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: TERRA2,
              marginBottom: 8,
            }}
          >
            Ürəkdən
          </div>
          <ET
            ctx={ctx}
            tag="h2"
            field={["letter", "title"]}
            value={c.letter.title}
            style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: CREAM2 }}
          />
          <div
            style={{
              margin: "22px auto 0",
              maxWidth: 360,
              textAlign: "left",
              border: `1px solid ${LINE}`,
              borderRadius: 18,
              padding: "26px 24px",
              background: "linear-gradient(180deg,rgba(224,160,122,.06),transparent)",
            }}
          >
            <ET
              ctx={ctx}
              tag="p"
              field={["letter", "body"]}
              value={c.letter.body}
              style={{
                fontFamily: SERIF,
                fontSize: 18,
                lineHeight: 1.7,
                color: CREAM,
              }}
            />
            <div
              style={{
                fontFamily: HAND,
                fontSize: 26,
                color: TERRA,
                marginTop: 20,
                textAlign: "right",
              }}
            >
              — balanın
            </div>
          </div>

          {/* gratitude chips */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              justifyContent: "center",
              marginTop: 24,
            }}
          >
            {CHIPS.map((t) => (
              <div
                key={t}
                style={{
                  fontFamily: SERIF,
                  fontSize: 16,
                  color: CREAM,
                  padding: "9px 16px",
                  borderRadius: 30,
                  border: `1px solid ${LINE2}`,
                  background: CARD,
                }}
              >
                <span style={{ color: TERRA, marginRight: 4 }}>♥</span>
                {t}
              </div>
            ))}
          </div>
        </SectionWrap>

        {/* GALLERY — family polaroids */}
        <SectionWrap
          id="gallery"
          editable={ctx.editable}
          selected={sel(ctx, "gallery")}
          onSelect={ctx.onSectionSelect}
          label="Qalereya"
          className="text-center"
          style={{ padding: "36px 22px" }}
        >
          <div
            style={{
              fontSize: 10.5,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: TERRA2,
              marginBottom: 8,
            }}
          >
            Birlikdə
          </div>
          <ET
            ctx={ctx}
            tag="h2"
            field={["gallery", "title"]}
            value={c.gallery.title}
            style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: CREAM2 }}
          />
          <p style={{ fontSize: 13.5, lineHeight: 1.7, color: MUTED, maxWidth: 330, margin: "14px auto 0" }}>
            Ailə şəkillərini əlavə et — xatirələr divarımız.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
              marginTop: 22,
            }}
          >
            {Array.from({
              length: Math.max(GAL_CAPS.length, c.gallery.images.length),
            }).map((_, i) => {
              const img = c.gallery.images[i];
              const cap = GAL_CAPS[i % GAL_CAPS.length];
              return (
                <div
                  key={i}
                  style={{
                    background: "#fff",
                    padding: "8px 8px 26px",
                    borderRadius: 4,
                    boxShadow: "0 10px 24px -10px rgba(0,0,0,.6)",
                    transform: `rotate(${GAL_ROT[i % GAL_ROT.length]}deg)`,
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
                      aspectRatio: "1",
                      borderRadius: 2,
                      display: "grid",
                      placeItems: "center",
                      color: "#b79a87",
                      fontSize: 12,
                      cursor: ctx.editable ? "pointer" : "default",
                      overflow: "hidden",
                      background:
                        "repeating-linear-gradient(135deg,rgba(201,128,92,.08) 0 6px,#f4ece4 6px 12px)",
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
                      "＋ Foto"
                    )}
                  </div>
                  <div
                    style={{
                      fontFamily: HAND,
                      fontSize: 17,
                      color: "#7a5a46",
                      textAlign: "center",
                      marginTop: 8,
                    }}
                  >
                    {cap}
                  </div>
                </div>
              );
            })}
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
          style={{ padding: "36px 22px 8px" }}
        >
          <ET
            ctx={ctx}
            tag="p"
            field={["final", "message"]}
            value={c.final.message}
            style={{ fontFamily: HAND, fontSize: 25, color: TERRA }}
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
              LoveGift.az · 2026
            </div>
          )}
        </SectionWrap>
      </div>
    </div>
  );
}
