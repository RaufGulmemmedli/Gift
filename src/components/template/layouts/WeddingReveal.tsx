"use client";

import { useState } from "react";
import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

/**
 * Toy şablonları üçün ipək pərdə açılışı.
 * Yalnız public görünüşdə göstərilir — ekrana toxununca pərdə açılır və
 * dəvətnamə görünür.
 */
export function WeddingReveal({
  ctx,
  kicker = "sizi dəvət edirik",
  label = "Aç",
  silk1 = "#F3EAD2",
  silk2 = "#E4D4AE",
  accent = "#B79A5E",
  accent2 = "#D8C28A",
  text = "#7A5A2A",
}: {
  ctx: SiteRenderContext;
  kicker?: string;
  label?: string;
  silk1?: string;
  silk2?: string;
  accent?: string;
  accent2?: string;
  text?: string;
}) {
  const c = ctx.content;
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState(false);

  if (gone) return null;

  const initials = `${c.couple.partnerA?.[0] || "A"} ${c.couple.partnerB?.[0] || "T"}`;

  const openIt = () => {
    if (open) return;
    setOpen(true);
    window.setTimeout(() => setGone(true), 1900);
  };

  const panelBg =
    `repeating-linear-gradient(90deg,rgba(120,90,40,.16) 0,rgba(0,0,0,0) 9px,${silk1} 18px,rgba(0,0,0,0) 27px,rgba(120,90,40,.16) 38px),` +
    `linear-gradient(180deg,${silk1},${silk2})`;

  const panelBase: React.CSSProperties = {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: "52%",
    background: panelBg,
    boxShadow: "inset 0 0 90px rgba(120,90,40,.22)",
    transition: "transform 1.7s cubic-bezier(.77,0,.18,1)",
  };

  return (
    <div
      onClick={openIt}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        overflow: "hidden",
        cursor: open ? "default" : "pointer",
        background: silk2,
      }}
    >
      {/* rod */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 11,
          zIndex: 5,
          background: `linear-gradient(180deg,${accent2},${accent} 55%,${accent})`,
          boxShadow: "0 3px 8px rgba(90,70,40,.4)",
        }}
      />
      {/* valance */}
      <div
        style={{
          position: "absolute",
          top: 7,
          left: 0,
          right: 0,
          height: 74,
          zIndex: 4,
          background:
            `repeating-linear-gradient(90deg,${silk2} 0,${silk1} 12px,#FCF6E6 24px,${silk1} 36px,${silk2} 48px),` +
            `linear-gradient(180deg,${silk1},${silk2})`,
          WebkitMask:
            "radial-gradient(20px 28px at 24px 100%,#000 96%,transparent) repeat-x",
          WebkitMaskSize: "48px 100%",
          mask: "radial-gradient(20px 28px at 24px 100%,#000 96%,transparent) repeat-x",
          maskSize: "48px 100%",
          transform: open ? "translateY(-110%)" : "none",
          transition: "transform 1s ease",
        }}
      />
      {/* panels */}
      <div
        style={{
          ...panelBase,
          left: 0,
          borderRight: `2px solid ${accent}`,
          transform: open ? "translateX(-101%)" : "none",
        }}
      />
      <div
        style={{
          ...panelBase,
          right: 0,
          borderLeft: `2px solid ${accent}`,
          transform: open ? "translateX(101%)" : "none",
        }}
      />
      {/* center */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 6,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: 20,
          opacity: open ? 0 : 1,
          transition: "opacity .5s",
        }}
      >
        <div
          style={{
            width: 112,
            height: 112,
            border: `2px solid ${accent}`,
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            fontFamily: SERIF,
            fontWeight: 700,
            fontSize: 40,
            color: accent,
            background: "rgba(252,246,230,.4)",
            boxShadow: `0 0 40px ${accent}59`,
          }}
        >
          {initials}
        </div>
        <div style={{ fontFamily: HAND, fontSize: 22, color: text, marginTop: 14 }}>
          {kicker}
        </div>
        <div
          style={{
            fontFamily: SERIF,
            fontStyle: "italic",
            fontWeight: 600,
            fontSize: 25,
            color: text,
          }}
        >
          {c.couple.partnerA} &amp; {c.couple.partnerB}
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openIt();
          }}
          style={{
            marginTop: 20,
            fontFamily: SANS,
            fontWeight: 600,
            fontSize: 13,
            letterSpacing: 1,
            padding: "13px 26px",
            borderRadius: 30,
            border: `1px solid ${accent}`,
            color: "#1A1004",
            background: `linear-gradient(135deg,${accent2},${accent})`,
            cursor: "pointer",
          }}
        >
          {label} ✦
        </button>
        <div
          style={{
            fontFamily: SANS,
            fontWeight: 600,
            fontSize: 10.5,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: text,
            opacity: 0.55,
            marginTop: 8,
          }}
        >
          toxun
        </div>
      </div>
    </div>
  );
}
