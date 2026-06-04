"use client";

import type { CSSProperties } from "react";
import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import type { SiteSection } from "@/components/template/LoveSiteView";

function sel(ctx: SiteRenderContext, id: SiteSection) {
  return ctx.selectedSection === id;
}

export function CoverSection({ ctx }: { ctx: SiteRenderContext }) {
  const L = ctx.layout;
  const isCinema = L === "premium-cinema";
  const isLuxury = L === "premium-luxury" || L === "premium-noir";
  const isMinimal = L === "minimal-clean";
  const isKdrama = L === "kdrama-dream";
  const isSplit = L === "premium-magazine";

  return (
    <SectionWrap
      id="cover"
      editable={ctx.editable}
      selected={sel(ctx, "cover")}
      onSelect={ctx.onSectionSelect}
      label="Örtük"
      className="overflow-hidden"
    >
      {isSplit ? (
        <div className={`grid ${ctx.compact ? "" : "md:grid-cols-2"} min-h-[280px]`}>
          <div
            className="relative min-h-[200px] cursor-pointer"
            onClick={(e) => {
              if (ctx.editable) {
                e.stopPropagation();
                ctx.triggerUpload("cover");
              }
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ctx.content.cover.image}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
          <div
            className="flex flex-col justify-center p-8"
            style={{ background: "var(--t-soft)" }}
          >
            <CoverText ctx={ctx} align="left" />
          </div>
        </div>
      ) : (
        <div
          className={`relative flex flex-col justify-end overflow-hidden text-white ${
            isCinema
              ? ctx.compact
                ? "h-52"
                : "h-[85vh] min-h-[480px] max-h-[720px]"
              : isMinimal
                ? ctx.compact
                  ? "h-40"
                  : "h-72"
                : ctx.compact
                  ? "h-48"
                  : "h-[420px] sm:h-[500px]"
          } ${isKdrama ? "rounded-b-[3rem]" : ""} ${
            isLuxury ? "border-b-4" : ""
          }`}
          style={
            isLuxury
              ? { borderColor: "var(--t-accent)" }
              : undefined
          }
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ctx.content.cover.image}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover ${
              L === "vintage-paper" ? "sepia-[.35]" : ""
            } ${isCinema ? "scale-105" : ""}`}
            onClick={(e) => {
              if (ctx.editable) {
                e.stopPropagation();
                ctx.triggerUpload("cover");
              }
            }}
          />
          <div
            className={`absolute inset-0 ${
              isCinema
                ? "bg-gradient-to-t from-black via-black/40 to-black/60"
                : isMinimal
                  ? "bg-black/40"
                  : "bg-gradient-to-t from-black/80 via-black/30 to-transparent"
            }`}
          />
          {isLuxury && (
            <div
              className="pointer-events-none absolute inset-4 border-2 opacity-60"
              style={{ borderColor: "var(--t-accent)" }}
            />
          )}
          <div
            className={`relative z-10 px-6 ${
              ctx.compact ? "pb-6" : "pb-14"
            } ${isMinimal ? "text-left" : "text-center"}`}
          >
            <CoverText ctx={ctx} align={isMinimal ? "left" : "center"} />
          </div>
        </div>
      )}
    </SectionWrap>
  );
}

function CoverText({
  ctx,
  align,
}: {
  ctx: SiteRenderContext;
  align: "left" | "center";
}) {
  const c = ctx.content;
  const alignClass = align === "left" ? "text-left" : "text-center";
  return (
    <div className={alignClass}>
      {ctx.editable ? (
        <>
          <p
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) =>
              ctx.patchNested("cover", {
                kicker: e.currentTarget.textContent || "",
              })
            }
            className="font-display text-xs uppercase tracking-[0.3em] opacity-90"
            style={align === "left" ? { color: "var(--t-fg)" } : undefined}
          >
            {c.cover.kicker}
          </p>
          <h1
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) =>
              ctx.patchNested("cover", {
                title: e.currentTarget.textContent || "",
              })
            }
            className={`font-display mt-2 font-bold ${
              ctx.compact ? "text-2xl" : "text-4xl sm:text-5xl"
            }`}
            style={align === "left" ? { color: "var(--t-fg)" } : undefined}
          >
            {c.cover.title}
          </h1>
        </>
      ) : (
        <>
          <p className="font-display text-xs uppercase tracking-[0.3em] opacity-90">
            {c.cover.kicker}
          </p>
          <h1
            className={`font-display mt-2 font-bold ${
              ctx.compact ? "text-2xl" : "text-4xl sm:text-5xl"
            }`}
          >
            {c.cover.title}
          </h1>
        </>
      )}
      <p
        className={`mt-3 ${ctx.compact ? "text-lg" : "text-2xl sm:text-3xl"}`}
        style={{
          fontFamily: "cursive",
          color: align === "left" ? "var(--t-accent)" : undefined,
        }}
      >
        {c.couple.partnerA} ❤ {c.couple.partnerB}
      </p>
    </div>
  );
}

export function CounterSection({ ctx }: { ctx: SiteRenderContext }) {
  const L = ctx.layout;
  const isLuxury = L.startsWith("premium");
  const isGlass = L === "dark-glass";

  return (
    <SectionWrap
      id="counter"
      editable={ctx.editable}
      selected={sel(ctx, "counter")}
      onSelect={ctx.onSectionSelect}
      label="Sayğac"
      className="px-6 py-10"
      style={{ background: "var(--t-soft)" }}
    >
      <div className={isLuxury ? "mx-auto max-w-lg text-center" : "text-center"}>
        <p
          className="text-xs uppercase tracking-widest"
          style={{ color: "var(--t-muted)" }}
        >
          Birlikdə keçən
        </p>
        <p
          className="font-display mt-2 text-lg font-semibold"
          style={{ color: "var(--t-accent)" }}
        >
          Münasibətimizin {ctx.days + 1}-ci günü
        </p>
        {!ctx.compact && (
          <div
            className={`mt-4 flex flex-wrap justify-center gap-2 sm:gap-3 ${
              isLuxury ? "mt-6" : ""
            }`}
          >
            {[
              [ctx.days, "gün"],
              [ctx.hours, "saat"],
              [ctx.mins, "dəq"],
              [ctx.secs, "san"],
            ].map(([n, l]) => (
              <div
                key={l}
                className={`flex min-w-[58px] flex-col items-center px-3 py-3 ${
                  isLuxury
                    ? "border-2"
                    : isGlass
                      ? "rounded-2xl backdrop-blur-md"
                      : L === "kdrama-dream"
                        ? "rounded-2xl shadow-md"
                        : "rounded-xl"
                }`}
                style={{
                  borderColor: isLuxury ? "var(--t-accent)" : undefined,
                  background: isGlass
                    ? "color-mix(in srgb, var(--t-soft) 80%, transparent)"
                    : L === "kdrama-dream"
                      ? "var(--t-bg)"
                      : "var(--t-bg)",
                }}
              >
                <span
                  className="font-display text-2xl font-bold"
                  style={{ color: "var(--t-accent)" }}
                >
                  {n}
                </span>
                <span
                  className="text-[10px] uppercase"
                  style={{ color: "var(--t-muted)" }}
                >
                  {l}
                </span>
              </div>
            ))}
          </div>
        )}
        <p className="mt-3 text-sm" style={{ color: "var(--t-muted)" }}>
          İlk günümüz: {ctx.startLabel}
        </p>
      </div>
    </SectionWrap>
  );
}

export function LetterSection({ ctx }: { ctx: SiteRenderContext }) {
  const L = ctx.layout;
  const isMagazine = L === "premium-magazine";
  const isVintage = L === "vintage-paper";
  const isNoir = L === "premium-noir";

  return (
    <SectionWrap
      id="letter"
      editable={ctx.editable}
      selected={sel(ctx, "letter")}
      onSelect={ctx.onSectionSelect}
      label="Məktub"
      className={`px-6 py-12 sm:px-10 ${
        isMagazine ? "text-left" : "text-center"
      } ${isVintage ? "mx-4 my-6 rounded-lg shadow-inner sm:mx-8" : ""}`}
      style={
        isVintage
          ? {
              background: "var(--t-soft)",
              boxShadow: "inset 0 0 40px color-mix(in srgb, var(--t-muted) 15%, transparent)",
            }
          : isNoir
            ? { background: "#000", color: "#f5f5f5" }
            : undefined
      }
    >
      <LetterBody ctx={ctx} />
    </SectionWrap>
  );
}

function LetterBody({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  if (ctx.editable) {
    return (
      <>
        <h2
          contentEditable
          suppressContentEditableWarning
          onBlur={(e) =>
            ctx.patchNested("letter", {
              title: e.currentTarget.textContent || "",
            })
          }
          className="font-display text-2xl font-semibold sm:text-3xl"
          style={{ color: "var(--t-accent)" }}
        >
          {c.letter.title}
        </h2>
        <p
          contentEditable
          suppressContentEditableWarning
          onBlur={(e) =>
            ctx.patchNested("letter", {
              body: e.currentTarget.textContent || "",
            })
          }
          className="font-display mx-auto mt-5 max-w-md text-lg italic leading-relaxed"
        >
          {c.letter.body}
        </p>
      </>
    );
  }
  return (
    <>
      <h2
        className="font-display text-2xl font-semibold sm:text-3xl"
        style={{ color: "var(--t-accent)" }}
      >
        {c.letter.title}
      </h2>
      <p className="font-display mx-auto mt-5 max-w-md text-lg italic leading-relaxed">
        {c.letter.body}
      </p>
    </>
  );
}

export function GallerySection({ ctx }: { ctx: SiteRenderContext }) {
  const L = ctx.layout;
  const isMagazine = L === "premium-magazine";
  const isMasonry = L === "premium-luxury";
  const isKdrama = L === "kdrama-dream";
  const images = ctx.content.gallery.images;

  return (
    <SectionWrap
      id="gallery"
      editable={ctx.editable}
      selected={sel(ctx, "gallery")}
      onSelect={ctx.onSectionSelect}
      label="Qalereya"
      className="px-4 py-10 sm:px-6"
    >
      <GalleryTitle ctx={ctx} />
      {isMagazine ? (
        <div className="grid gap-2 md:grid-cols-2">
          {images.map((src, i) => (
            <GalleryImg
              key={i}
              src={src}
              i={i}
              ctx={ctx}
              className={
                i === 0
                  ? "col-span-2 aspect-[16/9] rounded-lg"
                  : "aspect-square rounded-lg"
              }
            />
          ))}
        </div>
      ) : isMasonry ? (
        <div className="columns-2 gap-2 sm:columns-3">
          {images.map((src, i) => (
            <GalleryImg
              key={i}
              src={src}
              i={i}
              ctx={ctx}
              className="mb-2 break-inside-avoid rounded border-2"
              style={{ borderColor: "var(--t-accent)" }}
            />
          ))}
        </div>
      ) : (
        <div
          className={`grid gap-2 ${
            isKdrama
              ? "grid-cols-2 [&>div]:rounded-full [&>div]:overflow-hidden"
              : ctx.compact
                ? "grid-cols-3"
                : "grid-cols-2 sm:grid-cols-3"
          }`}
        >
          {images.map((src, i) => (
            <GalleryImg
              key={i}
              src={src}
              i={i}
              ctx={ctx}
              className={`aspect-square overflow-hidden ${
                isKdrama ? "rounded-full" : "rounded-lg"
              } ${L === "vintage-paper" ? "sepia-[.4]" : ""}`}
            />
          ))}
        </div>
      )}
    </SectionWrap>
  );
}

function GalleryTitle({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  if (ctx.editable) {
    return (
      <h2
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) =>
          ctx.patchNested("gallery", {
            title: e.currentTarget.textContent || "",
          })
        }
        className="font-display mb-4 text-center text-xl font-semibold sm:text-2xl"
        style={{ color: "var(--t-accent)" }}
      >
        {c.gallery.title}
      </h2>
    );
  }
  return (
    <h2
      className="font-display mb-4 text-center text-xl font-semibold sm:text-2xl"
      style={{ color: "var(--t-accent)" }}
    >
      {c.gallery.title}
    </h2>
  );
}

function GalleryImg({
  src,
  i,
  ctx,
  className,
  style,
}: {
  src: string;
  i: number;
  ctx: SiteRenderContext;
  className: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`relative ${className}`}
      onClick={(e) => {
        if (ctx.editable) {
          e.stopPropagation();
          ctx.triggerUpload("gallery-replace", i);
        }
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="h-full w-full object-cover" style={style} />
    </div>
  );
}

export function VideoSection({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  if (!c.video.url && !ctx.editable) return null;
  const isCinema = ctx.layout === "premium-cinema";

  return (
    <SectionWrap
      id="video"
      editable={ctx.editable}
      selected={sel(ctx, "video")}
      onSelect={ctx.onSectionSelect}
      label="Video"
      className="px-4 py-10 sm:px-6"
      style={{ background: "var(--t-soft)" }}
    >
      <VideoTitle ctx={ctx} />
      {c.video.url ? (
        <video
          src={c.video.url}
          controls
          poster={c.video.poster}
          className={`mx-auto w-full ${
            isCinema ? "max-h-[70vh] rounded-none" : "max-h-64 rounded-xl"
          }`}
          onClick={(e) => ctx.editable && e.stopPropagation()}
        />
      ) : (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            ctx.triggerUpload("video");
          }}
          className="mx-auto block w-full max-w-md rounded-xl border-2 border-dashed py-12 text-sm"
          style={{ borderColor: "var(--t-accent)", color: "var(--t-muted)" }}
        >
          + Video əlavə et
        </button>
      )}
    </SectionWrap>
  );
}

function VideoTitle({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const props = {
    className: "font-display mb-4 text-center text-xl",
    style: { color: "var(--t-accent)" } as CSSProperties,
  };
  if (ctx.editable) {
    return (
      <h2
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) =>
          ctx.patchNested("video", {
            title: e.currentTarget.textContent || "",
          })
        }
        {...props}
      >
        {c.video.title}
      </h2>
    );
  }
  return <h2 {...props}>{c.video.title}</h2>;
}

export function TimelineSection({ ctx }: { ctx: SiteRenderContext }) {
  const isAlt = ctx.layout === "premium-noir" || ctx.layout === "dark-glass";

  return (
    <SectionWrap
      id="timeline"
      editable={ctx.editable}
      selected={sel(ctx, "timeline")}
      onSelect={ctx.onSectionSelect}
      label="Xatirələr"
      className="px-6 py-10 sm:px-10"
    >
      <TimelineTitle ctx={ctx} />
      <div
        className={
          isAlt
            ? "mx-auto grid max-w-lg gap-4 sm:grid-cols-2"
            : "relative mx-auto max-w-md space-y-6 border-l-2 pl-6"
        }
        style={isAlt ? undefined : { borderColor: "var(--t-soft)" }}
      >
        {ctx.content.timeline.events.map((ev, i) => (
          <div
            key={i}
            className={
              isAlt
                ? "rounded-xl border p-4"
                : "relative"
            }
            style={
              isAlt
                ? {
                    borderColor: "var(--t-accent)",
                    background: "var(--t-soft)",
                  }
                : undefined
            }
          >
            {!isAlt && (
              <span
                className="absolute -left-[31px] top-1 h-3 w-3 rounded-full"
                style={{ background: "var(--t-accent)" }}
              />
            )}
            <p
              className="text-xs font-semibold"
              style={{ color: "var(--t-accent)" }}
            >
              {ev.date}
            </p>
            <p className="font-display text-lg">{ev.title}</p>
            <p className="text-sm" style={{ color: "var(--t-muted)" }}>
              {ev.desc}
            </p>
          </div>
        ))}
      </div>
    </SectionWrap>
  );
}

function TimelineTitle({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const cls = "font-display mb-6 text-center text-xl sm:text-2xl";
  const style = { color: "var(--t-accent)" };
  if (ctx.editable) {
    return (
      <h2
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) =>
          ctx.patchNested("timeline", {
            title: e.currentTarget.textContent || "",
          })
        }
        className={cls}
        style={style}
      >
        {c.timeline.title}
      </h2>
    );
  }
  return (
    <h2 className={cls} style={style}>
      {c.timeline.title}
    </h2>
  );
}

export function MapSection({ ctx }: { ctx: SiteRenderContext }) {
  return (
    <SectionWrap
      id="map"
      editable={ctx.editable}
      selected={sel(ctx, "map")}
      onSelect={ctx.onSectionSelect}
      label="Xəritə"
      className="px-4 py-10 sm:px-6"
    >
      <p className="mb-3 text-center text-sm" style={{ color: "var(--t-muted)" }}>
        {ctx.content.map.label}
      </p>
      <div
        className="overflow-hidden rounded-xl border shadow-sm"
        style={{ borderColor: "var(--t-soft)" }}
      >
        <iframe
          title="Xəritə"
          src={ctx.mapUrl}
          className={ctx.compact ? "h-32 w-full" : "h-56 w-full"}
          loading="lazy"
        />
      </div>
    </SectionWrap>
  );
}

export function FinalSection({ ctx }: { ctx: SiteRenderContext }) {
  const isLuxury = ctx.layout.startsWith("premium");
  return (
    <SectionWrap
      id="final"
      editable={ctx.editable}
      selected={sel(ctx, "final")}
      onSelect={ctx.onSectionSelect}
      label="Son mesaj"
      className={`px-6 py-14 text-center ${isLuxury ? "border-t-4" : ""}`}
      style={{
        background: "var(--t-soft)",
        borderColor: isLuxury ? "var(--t-accent)" : undefined,
      }}
    >
      <p className="text-3xl">{isLuxury ? "✦" : "💌"}</p>
      {ctx.editable ? (
        <p
          contentEditable
          suppressContentEditableWarning
          onBlur={(e) =>
            ctx.patchNested("final", {
              message: e.currentTarget.textContent || "",
            })
          }
          className="font-display mt-4 text-xl sm:text-2xl"
        >
          {ctx.content.final.message}
        </p>
      ) : (
        <p className="font-display mt-4 text-xl sm:text-2xl">
          {ctx.content.final.message}
        </p>
      )}
      {!ctx.editable && (
        <p className="mt-6 text-xs" style={{ color: "var(--t-muted)" }}>
          LoveGift.az ilə ❤ yaradıldı
        </p>
      )}
    </SectionWrap>
  );
}
