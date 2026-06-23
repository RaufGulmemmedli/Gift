"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG = "linear-gradient(160deg,#1A160E,#211D14 35%,#322A1A)";
const GOLD = "var(--t-accent, #E7D7AE)";
const GOLD2 = "#C9B587";
const CREAM = "#F6ECD4";
const CREAM2 = "#FCF6E6";
const MUTED = "#A89B7B";
const LINE = "rgba(231,215,174,.22)";
const LINE2 = "rgba(231,215,174,.5)";
const CARD = "rgba(255,255,255,.025)";

const SecH = ({ left, right }: { left: string; right: string }) => (
  <div
    style={{
      fontSize: 10,
      letterSpacing: 4,
      textTransform: "uppercase",
      color: GOLD2,
      borderBottom: `1px solid ${LINE}`,
      paddingBottom: 8,
      marginBottom: 18,
      display: "flex",
      justifyContent: "space-between",
    }}
  >
    <span>{left}</span>
    <span>{right}</span>
  </div>
);

export function PremiumJournalLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;
  const body = c.letter.body || "";
  const firstLetter = body.charAt(0);
  const rest = body.slice(1);

  return (
    <div style={{ fontFamily: SANS, color: CREAM, background: BG }}>
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 22px 50px" }}>
        {/* MASTHEAD + COVER FEATURE */}
        <SectionWrap
          id="cover"
          editable={ctx.editable}
          selected={sel(ctx, "cover")}
          onSelect={ctx.onSectionSelect}
          label="Örtük"
        >
          <div
            style={{
              padding: compact ? "26px 0 18px" : "40px 0 22px",
              borderBottom: `3px double ${LINE2}`,
              textAlign: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 9.5,
                letterSpacing: 2.5,
                textTransform: "uppercase",
                color: MUTED,
                paddingBottom: 14,
                borderBottom: `1px solid ${LINE}`,
              }}
            >
              <span>№ 01 · 2026</span>
              <span>Xüsusi Buraxılış</span>
            </div>
            <h1
              style={{
                fontFamily: SERIF,
                fontWeight: 700,
                fontSize: compact ? 38 : 50,
                color: CREAM2,
                letterSpacing: "-1px",
                lineHeight: 0.95,
                margin: "18px 0 6px",
              }}
            >
              Sevgi <span style={{ fontStyle: "italic", color: GOLD }}>Jurnalı</span>
            </h1>
            <div
              style={{
                fontSize: 10.5,
                letterSpacing: 5,
                textTransform: "uppercase",
                color: GOLD2,
                marginTop: 8,
              }}
            >
              İllik · {c.couple.partnerA} &amp; {c.couple.partnerB} Nəşri
            </div>
          </div>

          <div style={{ padding: "30px 0" }}>
            <ET
              ctx={ctx}
              field={["cover", "kicker"]}
              value={c.cover.kicker}
              style={{
                fontSize: 10.5,
                letterSpacing: 4,
                textTransform: "uppercase",
                color: GOLD2,
                textAlign: "center",
              }}
            />
            <h2
              style={{
                fontFamily: SERIF,
                fontWeight: 600,
                fontSize: 40,
                color: CREAM2,
                textAlign: "center",
                lineHeight: 1.05,
                marginTop: 8,
              }}
            >
              {c.couple.partnerA}
              <span
                style={{
                  fontFamily: HAND,
                  fontSize: 34,
                  color: GOLD,
                  display: "block",
                  lineHeight: 0.6,
                  margin: "6px 0",
                }}
              >
                &amp;
              </span>
              {c.couple.partnerB}
            </h2>
            <ET
              ctx={ctx}
              field={["cover", "title"]}
              value={c.cover.title}
              style={{
                textAlign: "center",
                fontFamily: SERIF,
                fontStyle: "italic",
                fontSize: 16,
                color: GOLD,
                marginTop: 14,
              }}
            />
            <div
              onClick={(e) => {
                if (ctx.editable) {
                  e.stopPropagation();
                  ctx.triggerUpload("cover");
                }
              }}
              style={{
                marginTop: 20,
                aspectRatio: "4/5",
                border: `1px dashed ${LINE2}`,
                borderRadius: 6,
                overflow: "hidden",
                background: CARD,
                display: "grid",
                placeItems: "center",
                color: MUTED,
                fontSize: 12,
                cursor: ctx.editable ? "pointer" : "default",
              }}
            >
              {c.cover.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={c.cover.image}
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                "＋ Üz qabığı fotosu"
              )}
            </div>
          </div>
        </SectionWrap>

        {/* DROP-CAP LETTER + PULL QUOTE */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Məktub"
          style={{ padding: "34px 0", borderBottom: `1px solid ${LINE}` }}
        >
          <SecH left="Baş Məqalə" right="səh. 04" />
          <p
            style={{
              fontFamily: SERIF,
              fontSize: 17,
              lineHeight: 1.9,
              color: CREAM,
              textAlign: "justify",
            }}
          >
            <span
              style={{
                fontFamily: SERIF,
                fontWeight: 700,
                fontSize: 74,
                float: "left",
                lineHeight: 0.72,
                padding: "6px 12px 0 0",
                color: GOLD,
              }}
            >
              {firstLetter}
            </span>
            {ctx.editable ? (
              <ET ctx={ctx} tag="span" field={["letter", "body"]} value={rest} />
            ) : (
              rest
            )}
          </p>
          <div
            style={{
              fontFamily: HAND,
              fontSize: 30,
              color: GOLD,
              textAlign: "right",
              marginTop: 6,
            }}
          >
            — {c.couple.partnerA}
          </div>
          <div style={{ padding: "26px 14px 0", textAlign: "center" }}>
            <div
              style={{
                fontFamily: SERIF,
                fontStyle: "italic",
                fontSize: 24,
                lineHeight: 1.4,
                color: CREAM2,
              }}
            >
              <span style={{ color: GOLD, fontSize: 36, lineHeight: 0 }}>“</span>
              {c.letter.title}
            </div>
            <div
              style={{
                fontSize: 10,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: GOLD2,
                marginTop: 14,
              }}
            >
              Redaktordan
            </div>
          </div>
        </SectionWrap>

        {/* FACTS — counter */}
        <SectionWrap
          id="counter"
          editable={ctx.editable}
          selected={sel(ctx, "counter")}
          onSelect={ctx.onSectionSelect}
          label="Sayğac"
          style={{ padding: "32px 0", borderBottom: `1px solid ${LINE}` }}
        >
          <SecH left="Rəqəmlərlə Biz" right="səh. 08" />
          <div style={{ columnCount: 2, columnGap: 22 }}>
            {[
              [ctx.days.toLocaleString("az"), "birlikdə keçirdiyimiz gün"],
              ["∞", "paylaşdığımız gülüş"],
              ["3", "birgə gəzdiyimiz ölkə"],
              ["1", "ürək, iki nəfər üçün"],
            ].map(([n, l]) => (
              <div key={l} style={{ breakInside: "avoid", marginBottom: 18 }}>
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
                <div style={{ fontSize: 11, lineHeight: 1.5, color: MUTED, marginTop: 4 }}>
                  {l}
                </div>
              </div>
            ))}
          </div>
        </SectionWrap>

        {/* EDITORIAL GALLERY */}
        <SectionWrap
          id="gallery"
          editable={ctx.editable}
          selected={sel(ctx, "gallery")}
          onSelect={ctx.onSectionSelect}
          label="Qalereya"
          style={{ padding: "32px 0", borderBottom: `1px solid ${LINE}` }}
        >
          <SecH left="Foto Esse" right="səh. 12" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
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
                  aspectRatio: i === 0 ? "16/10" : "3/4",
                  borderRadius: 4,
                  overflow: "hidden",
                  border: `1px dashed ${LINE2}`,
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
          <ET
            ctx={ctx}
            field={["gallery", "title"]}
            value={c.gallery.title}
            style={{
              fontSize: 10.5,
              color: MUTED,
              fontStyle: "italic",
              marginTop: 8,
              textAlign: "center",
            }}
          />
        </SectionWrap>

        {/* BACK PAGE */}
        <SectionWrap
          id="final"
          editable={ctx.editable}
          selected={sel(ctx, "final")}
          onSelect={ctx.onSectionSelect}
          label="Son mesaj"
          className="text-center"
          style={{ padding: "34px 0 0" }}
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
              color: GOLD,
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
