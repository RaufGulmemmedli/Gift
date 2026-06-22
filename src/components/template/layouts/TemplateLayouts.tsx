"use client";

import type { SiteRenderContext } from "@/components/template/site-render-context";
import {
  CoverSection,
  CounterSection,
  LetterSection,
  GallerySection,
  VideoSection,
  TimelineSection,
  MapSection,
  FinalSection,
} from "@/components/template/SiteSections";

import type { ReactNode } from "react";

type LayoutComponent = (props: { ctx: SiteRenderContext }) => ReactNode;

/** Klassik — standart ardıcıllıq */
export function ClassicLayout({ ctx }: { ctx: SiteRenderContext }) {
  return (
    <>
      <CoverSection ctx={ctx} />
      <CounterSection ctx={ctx} />
      <LetterSection ctx={ctx} />
      <GallerySection ctx={ctx} />
      <VideoSection ctx={ctx} />
      <TimelineSection ctx={ctx} />
      <MapSection ctx={ctx} />
      <FinalSection ctx={ctx} />
    </>
  );
}

/** Romantik — qalereya əvvəl, yumşaq */
export function RomanticSoftLayout({ ctx }: { ctx: SiteRenderContext }) {
  return (
    <>
      <CoverSection ctx={ctx} />
      <CounterSection ctx={ctx} />
      <GallerySection ctx={ctx} />
      <LetterSection ctx={ctx} />
      <TimelineSection ctx={ctx} />
      <FinalSection ctx={ctx} />
    </>
  );
}

/** Minimal */
export function MinimalCleanLayout({ ctx }: { ctx: SiteRenderContext }) {
  return (
    <>
      <CoverSection ctx={ctx} />
      <GallerySection ctx={ctx} />
      <LetterSection ctx={ctx} />
      <CounterSection ctx={ctx} />
      <FinalSection ctx={ctx} />
    </>
  );
}

/** Premium Lüks */
export function PremiumLuxuryLayout({ ctx }: { ctx: SiteRenderContext }) {
  return (
    <>
      <CoverSection ctx={ctx} />
      <CounterSection ctx={ctx} />
      <LetterSection ctx={ctx} />
      <GallerySection ctx={ctx} />
      <TimelineSection ctx={ctx} />
      <VideoSection ctx={ctx} />
      <FinalSection ctx={ctx} />
    </>
  );
}

/** Premium Kino — video əvvəl */
export function PremiumCinemaLayout({ ctx }: { ctx: SiteRenderContext }) {
  return (
    <>
      <CoverSection ctx={ctx} />
      <VideoSection ctx={ctx} />
      <LetterSection ctx={ctx} />
      <GallerySection ctx={ctx} />
      <CounterSection ctx={ctx} />
      <FinalSection ctx={ctx} />
    </>
  );
}

/** Premium Jurnal — split cover */
export function PremiumMagazineLayout({ ctx }: { ctx: SiteRenderContext }) {
  return (
    <>
      <CoverSection ctx={ctx} />
      <LetterSection ctx={ctx} />
      <GallerySection ctx={ctx} />
      <TimelineSection ctx={ctx} />
      <CounterSection ctx={ctx} />
      <FinalSection ctx={ctx} />
    </>
  );
}

/** Premium Noir */
export function PremiumNoirLayout({ ctx }: { ctx: SiteRenderContext }) {
  return (
    <>
      <CoverSection ctx={ctx} />
      <CounterSection ctx={ctx} />
      <TimelineSection ctx={ctx} />
      <LetterSection ctx={ctx} />
      <GallerySection ctx={ctx} />
      <FinalSection ctx={ctx} />
    </>
  );
}

/** K-Drama */
export function KdramaDreamLayout({ ctx }: { ctx: SiteRenderContext }) {
  return (
    <>
      <CoverSection ctx={ctx} />
      <GallerySection ctx={ctx} />
      <LetterSection ctx={ctx} />
      <CounterSection ctx={ctx} />
      <VideoSection ctx={ctx} />
      <FinalSection ctx={ctx} />
    </>
  );
}

/** Vintage */
export function VintagePaperLayout({ ctx }: { ctx: SiteRenderContext }) {
  return (
    <>
      <CoverSection ctx={ctx} />
      <LetterSection ctx={ctx} />
      <GallerySection ctx={ctx} />
      <TimelineSection ctx={ctx} />
      <CounterSection ctx={ctx} />
      <FinalSection ctx={ctx} />
    </>
  );
}

/** Dark glass */
export function DarkGlassLayout({ ctx }: { ctx: SiteRenderContext }) {
  return (
    <>
      <CoverSection ctx={ctx} />
      <CounterSection ctx={ctx} />
      <TimelineSection ctx={ctx} />
      <GallerySection ctx={ctx} />
      <LetterSection ctx={ctx} />
      <MapSection ctx={ctx} />
      <FinalSection ctx={ctx} />
    </>
  );
}

import type { LayoutId } from "@/lib/layouts";
import { TravelPostcardLayout } from "@/components/template/layouts/TravelPostcardLayout";
import { BirthdayCakeLayout } from "@/components/template/layouts/BirthdayCakeLayout";

export const LAYOUT_COMPONENTS: Record<LayoutId, LayoutComponent> = {
  classic: ClassicLayout,
  "romantic-soft": RomanticSoftLayout,
  "minimal-clean": MinimalCleanLayout,
  "premium-luxury": PremiumLuxuryLayout,
  "premium-cinema": PremiumCinemaLayout,
  "premium-magazine": PremiumMagazineLayout,
  "premium-noir": PremiumNoirLayout,
  "kdrama-dream": KdramaDreamLayout,
  "vintage-paper": VintagePaperLayout,
  "dark-glass": DarkGlassLayout,
  "travel-postcard": TravelPostcardLayout,
  "birthday-cake": BirthdayCakeLayout,
};
