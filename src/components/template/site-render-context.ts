import type { SiteContent } from "@/lib/site-content";
import type { LayoutId } from "@/lib/layouts";
import type { SiteSection } from "@/components/template/LoveSiteView";

export interface SiteRenderContext {
  content: SiteContent;
  layout: LayoutId;
  compact: boolean;
  editable: boolean;
  /** Yalnız public görünüşdə true — dəvətnamə/pərdə açılışı üçün */
  reveal: boolean;
  selectedSection: SiteSection | null;
  onSectionSelect?: (section: SiteSection) => void;
  days: number;
  hours: number;
  mins: number;
  secs: number;
  startLabel: string;
  mapUrl: string;
  patchNested: <K extends keyof SiteContent>(
    key: K,
    value: Partial<SiteContent[K]>
  ) => void;
  triggerUpload: (
    target: "cover" | "gallery" | "gallery-replace" | "video",
    index?: number
  ) => void;
}
