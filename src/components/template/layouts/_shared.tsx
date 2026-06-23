"use client";

import type { CSSProperties } from "react";
import type { SiteRenderContext } from "@/components/template/site-render-context";
import type { SiteSection } from "@/components/template/LoveSiteView";

export const SERIF = "var(--font-display), 'Cormorant Garamond', Georgia, serif";
export const HAND = "var(--font-hand), 'Caveat', cursive";
export const SANS = "var(--font-sans), 'Inter', sans-serif";

export function sel(ctx: SiteRenderContext, id: SiteSection) {
  return ctx.selectedSection === id;
}

export const pad = (n: number) => String(n).padStart(2, "0");

/** Inline editable text helper bound to a SiteContent field. */
export function ET({
  ctx,
  tag: Tag = "div",
  field,
  value,
  className,
  style,
}: {
  ctx: SiteRenderContext;
  tag?: "div" | "h1" | "h2" | "h3" | "p" | "span";
  field: [keyof SiteRenderContext["content"], string];
  value: string;
  className?: string;
  style?: CSSProperties;
}) {
  if (ctx.editable) {
    return (
      <Tag
        contentEditable
        suppressContentEditableWarning
        onClick={(e) => e.stopPropagation()}
        onBlur={(e) =>
          ctx.patchNested(field[0], {
            [field[1]]: e.currentTarget.textContent || "",
          } as never)
        }
        className={className}
        style={style}
      >
        {value}
      </Tag>
    );
  }
  return (
    <Tag className={className} style={style}>
      {value}
    </Tag>
  );
}
