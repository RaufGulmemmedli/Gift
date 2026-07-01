"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { WeddingReveal } from "@/components/template/layouts/WeddingReveal";
import { ET, sel, pad, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

/* toy-save-the-date palette (from :root) */
const BG = "linear-gradient(168deg,#F3EFE6,#EDE7DC 40%,#DED4C2)";
const INK = "#3A3326";
const GOLD = "#A8915F";
const GOLD2 = "#8E7848";
const MUTED = "#8C8170";
const LINE2 = "rgba(168,145,95,.5)";

function bigDate(startDate: string) {
  const d = new Date(startDate);
  if (isNaN(d.getTime())) return { day: "12", month: "09", yr2: "26", year: "2026" };
  return {
    day: pad(d.getDate()),
    month: pad(d.getMonth() + 1),
    yr2: String(d.getFullYear()).slice(-2),
    year: String(d.getFullYear()),
  };
}

export function WeddingSaveDateLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;
  const dt = bigDate(c.couple.startDate);

  return (
    <div style={{ fontFamily: SANS, color: INK, background: BG }}>
      {ctx.reveal && (
        <WeddingReveal
          ctx={ctx}
          kicker="qeyd et"
          label="Save the Date"
          silk1="#EDE7DC"
          silk2="#DED4C2"
          accent="#A8915F"
          accent2="#C8B585"
          text="#5A5142"
        />
      )}
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 24px 60px" }}>
        {/* HERO — big date */}
        <SectionWrap
          id="cover"
          editable={ctx.editable}
          selected={sel(ctx, "cover")}
          onSelect={ctx.onSectionSelect}
          label="Örtük"
          className="text-center"
          style={{ padding: compact ? "48px 12px 32px" : "72px 12px 40px" }}
        >
          <ET
            ctx={ctx}
            field={["cover", "kicker"]}
            value={c.cover.kicker}
            style={{ fontFamily: HAND, fontSize: 24, color: GOLD, marginBottom: 10 }}
          />
          <div
            style={{
              fontSize: 11,
              letterSpacing: 7,
              textTransform: "uppercase",
              color: MUTED,
              marginBottom: 26,
            }}
          >
            Save the Date
          </div>
          <div
            style={{
              fontFamily: SERIF,
              fontWeight: 700,
              color: INK,
              lineHeight: 0.92,
              letterSpacing: 2,
            }}
          >
            <span style={{ fontSize: compact ? 64 : 88, display: "block" }}>{dt.day}</span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
                margin: "2px 0",
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: GOLD }} />
              <span style={{ fontSize: compact ? 64 : 88 }}>{dt.month}</span>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: GOLD }} />
            </div>
            <span style={{ fontSize: compact ? 64 : 88, display: "block" }}>{dt.yr2}</span>
          </div>
          <div
            style={{
              fontFamily: SERIF,
              fontSize: 30,
              letterSpacing: 14,
              color: GOLD2,
              marginTop: 6,
              paddingLeft: 14,
            }}
          >
            {dt.year}
          </div>
          <div
            style={{
              fontFamily: SERIF,
              fontStyle: "italic",
              fontSize: 26,
              color: INK,
              marginTop: 30,
            }}
          >
            {c.couple.partnerA} &amp; {c.couple.partnerB}
          </div>
          <div
            style={{
              margin: "26px auto 0",
              maxWidth: 200,
              color: GOLD,
              borderTop: `1px solid ${LINE2}`,
              paddingTop: 14,
            }}
          >
            ✦
          </div>
        </SectionWrap>

        {/* SINGLE PHOTO */}
        <SectionWrap
          id="gallery"
          editable={ctx.editable}
          selected={sel(ctx, "gallery")}
          onSelect={ctx.onSectionSelect}
          label="Foto"
          style={{ padding: "8px 4px 0" }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                c.gallery.images.length > 1 ? "1fr 1fr" : "1fr",
              gap: 10,
            }}
          >
            {(c.gallery.images.length ? c.gallery.images : [""]).map((photo, gi) => (
              <div
                key={gi}
                onClick={(e) => {
                  if (ctx.editable) {
                    e.stopPropagation();
                    ctx.triggerUpload("gallery-replace", gi);
                  }
                }}
                style={{
                  aspectRatio: "4/5",
                  border: `1px dashed ${LINE2}`,
                  borderRadius: 6,
                  overflow: "hidden",
                  display: "grid",
                  placeItems: "center",
                  background: "rgba(255,255,255,.4)",
                  color: MUTED,
                  fontSize: 12,
                  letterSpacing: 1,
                  textAlign: "center",
                  padding: 10,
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
                  "＋ Ən sevdiyiniz fotonu əlavə edin"
                )}
              </div>
            ))}
          </div>
          <ET
            ctx={ctx}
            field={["gallery", "title"]}
            value={c.gallery.title}
            style={{ fontFamily: HAND, fontSize: 18, color: GOLD2, textAlign: "center", marginTop: 12 }}
          />
        </SectionWrap>

        {/* NOTE — invitation text */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Mesaj"
          className="text-center"
          style={{ padding: "48px 18px 8px" }}
        >
          <ET
            ctx={ctx}
            field={["letter", "title"]}
            value={c.letter.title}
            style={{
              fontSize: 10.5,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: GOLD2,
              marginBottom: 14,
            }}
          />
          <ET
            ctx={ctx}
            tag="p"
            field={["letter", "body"]}
            value={c.letter.body}
            style={{
              fontFamily: SERIF,
              fontSize: 21,
              lineHeight: 1.6,
              color: INK,
              maxWidth: 330,
              margin: "0 auto",
            }}
          />
          <div style={{ fontSize: 13, color: MUTED, marginTop: 18, letterSpacing: 0.5 }}>
            {c.map.label}
          </div>
        </SectionWrap>

        {/* MINI COUNTDOWN */}
        <SectionWrap
          id="counter"
          editable={ctx.editable}
          selected={sel(ctx, "counter")}
          onSelect={ctx.onSectionSelect}
          label="Sayğac"
          style={{ padding: "24px 0 8px" }}
        >
          <div style={{ display: "flex", justifyContent: "center", gap: 22 }}>
            {[
              [ctx.days, "Gün"],
              [pad(ctx.hours), "Saat"],
              [pad(ctx.mins), "Dəq"],
            ].map(([n, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: SERIF,
                    fontWeight: 700,
                    fontSize: 38,
                    color: GOLD2,
                    lineHeight: 1,
                  }}
                >
                  {n}
                </div>
                <div
                  style={{
                    fontSize: 9.5,
                    letterSpacing: 2,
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
        </SectionWrap>

        {/* FOOT */}
        <SectionWrap
          id="final"
          editable={ctx.editable}
          selected={sel(ctx, "final")}
          onSelect={ctx.onSectionSelect}
          label="Son mesaj"
          className="text-center"
          style={{ padding: "46px 18px 8px" }}
        >
          <ET
            ctx={ctx}
            tag="p"
            field={["final", "message"]}
            value={c.final.message}
            style={{ fontFamily: HAND, fontSize: 24, color: GOLD2 }}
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
              LoveGift.az · {c.couple.partnerA} &amp; {c.couple.partnerB} · {dt.year}
            </div>
          )}
        </SectionWrap>
      </div>
    </div>
  );
}
