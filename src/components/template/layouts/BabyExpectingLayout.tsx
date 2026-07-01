"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, pad, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG =
  "radial-gradient(720px 440px at 50% -6%,rgba(156,198,166,.13),transparent 60%),linear-gradient(180deg,#0F1B17,#13211C 32%,#172821)";
const SAGE = "#9CC6A6";
const SAGE2 = "#7FB293";
const CREAM = "#EFF6EE";
const CREAM2 = "#FBFEFB";
const MUTED = "#8FAE97";
const LINE = "rgba(156,198,166,.2)";
const LINE2 = "rgba(156,198,166,.42)";
const CARD = "rgba(255,255,255,.03)";

const Leaf = () => (
  <div
    style={{
      textAlign: "center",
      color: SAGE2,
      fontSize: 15,
      letterSpacing: 10,
      opacity: 0.65,
      padding: "6px 0",
    }}
  >
    🌿 ✦ 🌿
  </div>
);

export function BabyExpectingLayout({ ctx }: { ctx: SiteRenderContext }) {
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
          style={{ padding: compact ? "44px 22px 36px" : "66px 22px 48px" }}
        >
          <div
            style={{
              width: 104,
              height: 104,
              margin: "0 auto 22px",
              border: `1px solid ${LINE2}`,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontSize: 46,
              background: "rgba(20,36,32,.5)",
              boxShadow: "inset 0 0 34px rgba(156,198,166,.14)",
            }}
          >
            🕊️
          </div>
          <ET
            ctx={ctx}
            field={["cover", "kicker"]}
            value={c.cover.kicker}
            style={{ fontFamily: HAND, fontSize: 23, color: SAGE }}
          />
          <div
            style={{
              display: "inline-block",
              margin: "14px 0 18px",
              fontSize: 10,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#13211C",
              background: `linear-gradient(135deg,${SAGE},${SAGE2})`,
              padding: "5px 14px",
              borderRadius: 30,
              fontWeight: 600,
            }}
          >
            İnteraktiv
          </div>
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
            }}
          />
          <div
            style={{
              fontFamily: SERIF,
              fontStyle: "italic",
              fontSize: 18,
              color: SAGE2,
              marginTop: 10,
            }}
          >
            ailəmiz böyüyür
          </div>
          <div
            style={{
              fontFamily: SERIF,
              fontStyle: "italic",
              fontSize: 17,
              color: MUTED,
              marginTop: 20,
            }}
          >
            {c.couple.partnerA} &amp; {c.couple.partnerB}
          </div>

          {/* announcement card (static reveal) */}
          <div
            style={{
              margin: "28px auto 0",
              width: 240,
              maxWidth: "100%",
              borderRadius: 20,
              border: `1px solid ${LINE2}`,
              padding: 24,
              background:
                "radial-gradient(circle at 50% 35%,rgba(156,198,166,.22),transparent 60%),linear-gradient(160deg,#22392F,#2C463A)",
            }}
          >
            <div style={{ fontSize: 56 }}>👶💚</div>
            <div
              style={{
                fontFamily: SERIF,
                fontWeight: 600,
                fontSize: 28,
                color: CREAM2,
                marginTop: 8,
              }}
            >
              Ana &amp; Ata oluruq
            </div>
            <div style={{ fontFamily: HAND, fontSize: 22, color: SAGE, marginTop: 8 }}>
              artıq üç nəfərik
            </div>
          </div>
        </SectionWrap>

        <Leaf />

        {/* COUNTER — due-date countdown */}
        <SectionWrap
          id="counter"
          editable={ctx.editable}
          selected={sel(ctx, "counter")}
          onSelect={ctx.onSectionSelect}
          label="Sayğac"
          className="text-center"
          style={{ padding: "40px 22px" }}
        >
          <div
            style={{
              fontSize: 10.5,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: SAGE2,
              marginBottom: 8,
            }}
          >
            Görüşə qədər
          </div>
          <h2 style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: CREAM2 }}>
            Geri sayım
          </h2>
          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 24 }}>
            {[
              [ctx.days.toLocaleString("az"), "Gün"],
              [pad(ctx.hours), "Saat"],
              [pad(ctx.mins), "Dəq"],
              [pad(ctx.secs), "San"],
            ].map(([n, l]) => (
              <div
                key={l}
                style={{
                  flex: 1,
                  maxWidth: 78,
                  border: `1px solid ${LINE}`,
                  borderRadius: 16,
                  padding: "16px 6px",
                  background: CARD,
                }}
              >
                <div
                  style={{
                    fontFamily: SERIF,
                    fontWeight: 600,
                    fontSize: 32,
                    color: SAGE,
                    lineHeight: 1,
                  }}
                >
                  {n}
                </div>
                <div
                  style={{
                    fontSize: 9.5,
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                    color: MUTED,
                    marginTop: 6,
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              fontSize: 13.5,
              lineHeight: 1.7,
              color: MUTED,
              maxWidth: 330,
              margin: "14px auto 0",
            }}
          >
            Təxmini doğum tarixi: <b style={{ color: SAGE }}>{ctx.startLabel}</b>
          </div>
        </SectionWrap>

        {/* GALLERY — first USG photo */}
        <SectionWrap
          id="gallery"
          editable={ctx.editable}
          selected={sel(ctx, "gallery")}
          onSelect={ctx.onSectionSelect}
          label="Foto"
          className="text-center"
          style={{ padding: "40px 22px" }}
        >
          <div
            style={{
              fontSize: 10.5,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: SAGE2,
              marginBottom: 8,
            }}
          >
            İlk şəkil
          </div>
          <ET
            ctx={ctx}
            tag="h2"
            field={["gallery", "title"]}
            value={c.gallery.title}
            style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 27, color: CREAM2 }}
          />
          {(c.gallery.images.length ? c.gallery.images : [""]).map((photo, gi) => (
          <div
            key={gi}
            style={{
              margin: "22px auto 0",
              maxWidth: 300,
              border: `1px solid ${LINE2}`,
              borderRadius: 18,
              overflow: "hidden",
              background: "linear-gradient(160deg,#0E1A16,#16261F)",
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
                aspectRatio: "4/3",
                display: "grid",
                placeItems: "center",
                position: "relative",
                color: MUTED,
                fontSize: 11,
                letterSpacing: 1,
                cursor: ctx.editable ? "pointer" : "default",
                background:
                  "repeating-linear-gradient(115deg,rgba(156,198,166,.05) 0 2px,transparent 2px 5px),radial-gradient(ellipse 50% 60% at 50% 55%,rgba(156,198,166,.18),transparent 70%),#0B1512",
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
                <div style={{ textAlign: "center" }}>
                  <span style={{ fontSize: 34, display: "block", marginBottom: 6, opacity: 0.8 }}>
                    ＋
                  </span>
                  USG şəklini əlavə et
                </div>
              )}
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "9px 14px",
                borderTop: `1px solid ${LINE}`,
                fontSize: 10,
                letterSpacing: 1,
                color: SAGE2,
              }}
            >
              <span>♡ 12 həftə</span>
              <span>Salam, dünya</span>
            </div>
          </div>
          ))}
        </SectionWrap>

        {/* LETTER — note card */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Mesaj"
          className="text-center"
          style={{ padding: "40px 22px" }}
        >
          <div
            style={{
              fontSize: 10.5,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: SAGE2,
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
              maxWidth: 330,
              textAlign: "left",
              border: `1px solid ${LINE}`,
              borderRadius: 18,
              padding: 22,
              background: CARD,
              position: "relative",
            }}
          >
            <div
              style={{
                fontFamily: SERIF,
                fontSize: 46,
                color: SAGE2,
                lineHeight: 0.4,
                opacity: 0.5,
              }}
            >
              “
            </div>
            <ET
              ctx={ctx}
              tag="p"
              field={["letter", "body"]}
              value={c.letter.body}
              style={{
                fontFamily: SERIF,
                fontStyle: "italic",
                fontSize: 17,
                lineHeight: 1.65,
                color: CREAM,
                marginTop: 10,
              }}
            />
            <div
              style={{
                fontFamily: HAND,
                fontSize: 24,
                color: SAGE,
                marginTop: 14,
                textAlign: "right",
              }}
            >
              — Ana &amp; Ata
            </div>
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
            style={{ fontFamily: HAND, fontSize: 25, color: SAGE }}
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
              LoveGift.az · {c.couple.partnerA} &amp; {c.couple.partnerB}
            </div>
          )}
        </SectionWrap>
      </div>
    </div>
  );
}
