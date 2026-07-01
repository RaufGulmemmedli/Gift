"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG = "linear-gradient(160deg,#F7EFF1,#F3E9EC 40%,#EAD8DE)";
const INK = "#7A2740";
const ROSE = "var(--t-accent, #B25B74)";
const SOFT = "#9E6E7C";
const LINE = "rgba(122,39,64,.32)";

function Heart({ size = 34, color = ROSE }: { size?: number; color?: string }) {
  const w = size / 2;
  const h = size * 0.8;
  return (
    <div
      className="lv-beat"
      style={{ position: "relative", width: size, height: size, margin: "0 auto" }}
    >
      <span
        style={{
          position: "absolute",
          top: 0,
          left: w,
          width: w,
          height: h,
          borderRadius: `${w}px ${w}px 0 0`,
          background: color,
          transform: "rotate(-45deg)",
          transformOrigin: "0 100%",
        }}
      />
      <span
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: w,
          height: h,
          borderRadius: `${w}px ${w}px 0 0`,
          background: color,
          transform: "rotate(45deg)",
          transformOrigin: "100% 100%",
        }}
      />
    </div>
  );
}

const Rule = () => (
  <div style={{ width: 1, height: 64, background: LINE, margin: "0 auto" }} />
);

export function MinimalHeartLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;
  const photos = c.gallery.images;

  return (
    <div style={{ fontFamily: SANS, color: INK, background: BG }}>
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 26px 60px" }}>
        {/* HERO */}
        <SectionWrap
          id="cover"
          editable={ctx.editable}
          selected={sel(ctx, "cover")}
          onSelect={ctx.onSectionSelect}
          label="Örtük"
          className="text-center"
          style={{ padding: compact ? "60px 0 50px" : "110px 0 90px" }}
        >
          <ET
            ctx={ctx}
            field={["cover", "kicker"]}
            value={c.cover.kicker}
            style={{ fontFamily: HAND, fontSize: 24, color: ROSE }}
          />
          <ET
            ctx={ctx}
            tag="h1"
            field={["cover", "title"]}
            value={c.cover.title}
            style={{
              fontFamily: SERIF,
              fontWeight: 600,
              fontSize: compact ? 44 : 64,
              lineHeight: 0.98,
              color: INK,
              letterSpacing: "-1px",
              marginTop: 8,
            }}
          />
          <div style={{ marginTop: 30 }}>
            <Heart />
          </div>
        </SectionWrap>

        <Rule />

        {/* STATEMENT (letter) */}
        <SectionWrap
          id="letter"
          editable={ctx.editable}
          selected={sel(ctx, "letter")}
          onSelect={ctx.onSectionSelect}
          label="Mesaj"
          className="text-center"
          style={{ padding: "80px 6px" }}
        >
          <ET
            ctx={ctx}
            tag="p"
            field={["letter", "body"]}
            value={c.letter.body}
            style={{
              fontFamily: SERIF,
              fontSize: compact ? 24 : 30,
              lineHeight: 1.45,
              color: INK,
              fontWeight: 500,
            }}
          />
        </SectionWrap>

        <Rule />

        {/* ONE PHOTO */}
        <SectionWrap
          id="gallery"
          editable={ctx.editable}
          selected={sel(ctx, "gallery")}
          onSelect={ctx.onSectionSelect}
          label="Foto"
          className="text-center"
          style={{ padding: "60px 0" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {(photos.length ? photos : [""]).map((src, i) => (
              <div
                key={i}
                onClick={(e) => {
                  if (ctx.editable) {
                    e.stopPropagation();
                    ctx.triggerUpload("gallery-replace", i);
                  }
                }}
                style={{
                  aspectRatio: "4/5",
                  border: `1px solid ${LINE}`,
                  borderRadius: 4,
                  overflow: "hidden",
                  background: "rgba(255,255,255,.4)",
                  display: "grid",
                  placeItems: "center",
                  color: SOFT,
                  fontSize: 12,
                  letterSpacing: 1,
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
                  "＋ Bir foto əlavə et"
                )}
              </div>
            ))}
          </div>
          <ET
            ctx={ctx}
            field={["gallery", "title"]}
            value={c.gallery.title}
            style={{ fontFamily: HAND, fontSize: 20, color: ROSE, marginTop: 14 }}
          />
        </SectionWrap>

        <Rule />

        {/* COUNTER */}
        <SectionWrap
          id="counter"
          editable={ctx.editable}
          selected={sel(ctx, "counter")}
          onSelect={ctx.onSectionSelect}
          label="Sayğac"
          className="text-center"
          style={{ padding: "70px 0" }}
        >
          <div
            style={{
              fontSize: 11,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: SOFT,
            }}
          >
            birlikdə
          </div>
          <div
            style={{
              fontFamily: SERIF,
              fontWeight: 600,
              fontSize: compact ? 56 : 72,
              color: INK,
              lineHeight: 1,
              marginTop: 10,
            }}
          >
            {ctx.days.toLocaleString("az")}
          </div>
          <div
            style={{
              fontFamily: SERIF,
              fontStyle: "italic",
              fontSize: 19,
              color: ROSE,
              marginTop: 6,
            }}
          >
            gündür səninləyəm
          </div>
        </SectionWrap>

        <Rule />

        {/* FOOT */}
        <SectionWrap
          id="final"
          editable={ctx.editable}
          selected={sel(ctx, "final")}
          onSelect={ctx.onSectionSelect}
          label="Son mesaj"
          className="text-center"
          style={{ padding: "80px 0 0" }}
        >
          <ET
            ctx={ctx}
            tag="p"
            field={["final", "message"]}
            value={c.final.message}
            style={{ fontFamily: HAND, fontSize: 28, color: ROSE }}
          />
          {!ctx.editable && (
            <div
              style={{
                fontSize: 10,
                letterSpacing: 2,
                textTransform: "uppercase",
                color: SOFT,
                marginTop: 22,
                opacity: 0.8,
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
