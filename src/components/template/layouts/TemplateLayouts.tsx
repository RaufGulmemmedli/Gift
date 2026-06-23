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
import { MinimalHeartLayout } from "@/components/template/layouts/MinimalHeartLayout";
import { DarkElegantLayout } from "@/components/template/layouts/DarkElegantLayout";
import { KdramaCinematicLayout } from "@/components/template/layouts/KdramaCinematicLayout";
import { PolaroidLayout } from "@/components/template/layouts/PolaroidLayout";
import { PremiumJournalLayout } from "@/components/template/layouts/PremiumJournalLayout";
import { HolidayNewYearLayout } from "@/components/template/layouts/HolidayNewYearLayout";
import { HolidayNovruzLayout } from "@/components/template/layouts/HolidayNovruzLayout";
import { HolidayRamazanLayout } from "@/components/template/layouts/HolidayRamazanLayout";
import { HolidayMissYouLayout } from "@/components/template/layouts/HolidayMissYouLayout";
import { HolidayTeamLayout } from "@/components/template/layouts/HolidayTeamLayout";
import { BirthdayBalloonsLayout } from "@/components/template/layouts/BirthdayBalloonsLayout";
import { BirthdayAnnounceLayout } from "@/components/template/layouts/BirthdayAnnounceLayout";
import { BirthdayJubileeLayout } from "@/components/template/layouts/BirthdayJubileeLayout";
import { BirthdayNeonLayout } from "@/components/template/layouts/BirthdayNeonLayout";
import { BirthdayKidsLayout } from "@/components/template/layouts/BirthdayKidsLayout";
import { BabyExpectingLayout } from "@/components/template/layouts/BabyExpectingLayout";
import { BabyGenderLayout } from "@/components/template/layouts/BabyGenderLayout";
import { BabyAlbumLayout } from "@/components/template/layouts/BabyAlbumLayout";
import { BabyParentsLayout } from "@/components/template/layouts/BabyParentsLayout";
import { BabyTreeLayout } from "@/components/template/layouts/BabyTreeLayout";
import { WeddingSaveDateLayout } from "@/components/template/layouts/WeddingSaveDateLayout";
import { WeddingClassicLayout } from "@/components/template/layouts/WeddingClassicLayout";
import { WeddingMinimalLayout } from "@/components/template/layouts/WeddingMinimalLayout";
import { WeddingBotanicalLayout } from "@/components/template/layouts/WeddingBotanicalLayout";
import { WeddingRoyalLayout } from "@/components/template/layouts/WeddingRoyalLayout";
import { WeddingEngagementLayout } from "@/components/template/layouts/WeddingEngagementLayout";
import { WeddingRsvpLayout } from "@/components/template/layouts/WeddingRsvpLayout";
import { WeddingLoveStoryLayout } from "@/components/template/layouts/WeddingLoveStoryLayout";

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
  "minimal-heart": MinimalHeartLayout,
  "dark-elegant": DarkElegantLayout,
  "kdrama-cinematic": KdramaCinematicLayout,
  "polaroid-wall": PolaroidLayout,
  "premium-journal": PremiumJournalLayout,
  "holiday-newyear": HolidayNewYearLayout,
  "holiday-novruz": HolidayNovruzLayout,
  "holiday-ramazan": HolidayRamazanLayout,
  "holiday-missyou": HolidayMissYouLayout,
  "holiday-team": HolidayTeamLayout,
  "bd-balloons": BirthdayBalloonsLayout,
  "bd-announce": BirthdayAnnounceLayout,
  "bd-jubilee": BirthdayJubileeLayout,
  "bd-neon": BirthdayNeonLayout,
  "bd-kids": BirthdayKidsLayout,
  "baby-expecting": BabyExpectingLayout,
  "baby-gender": BabyGenderLayout,
  "baby-album": BabyAlbumLayout,
  "baby-parents": BabyParentsLayout,
  "baby-tree": BabyTreeLayout,
  "wed-savedate": WeddingSaveDateLayout,
  "wed-classic": WeddingClassicLayout,
  "wed-minimal": WeddingMinimalLayout,
  "wed-botanical": WeddingBotanicalLayout,
  "wed-royal": WeddingRoyalLayout,
  "wed-engagement": WeddingEngagementLayout,
  "wed-rsvp": WeddingRsvpLayout,
  "wed-lovestory": WeddingLoveStoryLayout,
};
