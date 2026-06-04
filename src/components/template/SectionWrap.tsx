"use client";

import type { CSSProperties, ReactNode } from "react";
import type { SiteSection } from "@/components/template/LoveSiteView";

export function SectionWrap({
  id,
  editable,
  selected,
  onSelect,
  label,
  children,
  className = "",
  style,
}: {
  id: SiteSection;
  editable?: boolean;
  selected?: boolean;
  onSelect?: (id: SiteSection) => void;
  label: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <section
      onClick={() => editable && onSelect?.(id)}
      style={style}
      className={`group relative transition ${className} ${
        editable
          ? `cursor-pointer rounded-lg outline-offset-4 hover:outline hover:outline-2 hover:outline-[var(--t-accent)]/40 ${
              selected ? "outline outline-2 outline-[var(--t-accent)]" : ""
            }`
          : ""
      }`}
      data-section={id}
    >
      {editable && (
        <span
          className={`pointer-events-none absolute left-2 top-2 z-20 rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white ${
            selected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
          style={{ background: "var(--t-accent)" }}
        >
          {label}
        </span>
      )}
      {children}
    </section>
  );
}
