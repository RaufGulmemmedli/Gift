"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import type { SiteContent } from "@/lib/site-content";
import { readFileAsDataUrl } from "@/lib/site-content";
import { themeStyle } from "@/lib/themes";
import type { SiteRenderContext } from "@/components/template/site-render-context";
import { LAYOUT_COMPONENTS } from "@/components/template/layouts/TemplateLayouts";
import type { LayoutId } from "@/lib/layouts";

export type SiteSection =
  | "cover"
  | "counter"
  | "letter"
  | "gallery"
  | "video"
  | "timeline"
  | "map"
  | "final";

interface LoveSiteViewProps {
  content: SiteContent;
  editable?: boolean;
  selectedSection?: SiteSection | null;
  onSectionSelect?: (section: SiteSection) => void;
  onChange?: (content: SiteContent) => void;
  compact?: boolean;
  reveal?: boolean;
}

export default function LoveSiteView({
  content,
  editable = false,
  selectedSection = null,
  onSectionSelect,
  onChange,
  compact = false,
  reveal = false,
}: LoveSiteViewProps) {
  const [, setTick] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploadTarget, setUploadTarget] = useState<
    "cover" | "gallery" | "gallery-replace" | "video" | null
  >(null);
  const [galleryReplaceIndex, setGalleryReplaceIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const patchNested = useCallback(
    <K extends keyof SiteContent>(key: K, value: Partial<SiteContent[K]>) => {
      onChange?.({
        ...content,
        [key]: { ...(content[key] as object), ...value },
      });
    },
    [content, onChange]
  );

  const start = new Date(content.couple.startDate).getTime();
  const diff = Math.max(0, Date.now() - start);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff / 3600000) % 24;
  const mins = Math.floor(diff / 60000) % 60;
  const secs = Math.floor(diff / 1000) % 60;

  const startLabel = new Date(content.couple.startDate).toLocaleDateString(
    "az-AZ",
    { day: "numeric", month: "long", year: "numeric" }
  );

  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
    content.map.lng - 0.05
  }%2C${content.map.lat - 0.05}%2C${content.map.lng + 0.05}%2C${
    content.map.lat + 0.05
  }&layer=mapnik&marker=${content.map.lat}%2C${content.map.lng}`;

  const triggerUpload = (
    target: "cover" | "gallery" | "gallery-replace" | "video",
    index = 0
  ) => {
    if (!editable) return;
    setUploadTarget(target);
    setGalleryReplaceIndex(index);
    fileRef.current?.click();
  };

  const onFilePicked = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !uploadTarget) return;
    const url = await readFileAsDataUrl(file);
    if (uploadTarget === "cover") patchNested("cover", { image: url });
    else if (uploadTarget === "gallery") {
      patchNested("gallery", {
        images: [...content.gallery.images, url],
      });
    } else if (uploadTarget === "gallery-replace") {
      const images = [...content.gallery.images];
      images[galleryReplaceIndex] = url;
      patchNested("gallery", { images });
    } else if (uploadTarget === "video") {
      patchNested("video", { url });
    }
    e.target.value = "";
    setUploadTarget(null);
  };

  const layout: LayoutId = content.layout || "classic";
  const LayoutComponent =
    LAYOUT_COMPONENTS[layout] || LAYOUT_COMPONENTS.classic;

  const ctx: SiteRenderContext = {
    content,
    layout,
    compact,
    editable,
    reveal,
    selectedSection,
    onSectionSelect,
    days,
    hours,
    mins,
    secs,
    startLabel,
    mapUrl,
    patchNested,
    triggerUpload,
  };

  return (
    <div
      className={`overflow-hidden ${compact ? "text-sm" : ""}`}
      style={themeStyle(content.theme, content.colors)}
    >
      <input
        ref={fileRef}
        type="file"
        accept={uploadTarget === "video" ? "video/*" : "image/*"}
        className="hidden"
        onChange={onFilePicked}
      />
      <LayoutComponent ctx={ctx} />
    </div>
  );
}
