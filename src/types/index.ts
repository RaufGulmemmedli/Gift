export interface TemplateStructure {
  id: string;
  name: string;
  category: "romantic" | "minimal" | "premium" | "vintage" | "anime" | "travel" | "birthday" | "engagement" | "wedding" | "kdrama" | "dark-elegant";
  theme?: string;
  layout?: string;
  blocks: TemplateBlock[];
}

export interface TemplateBlock {
  id: string;
  type: "gallery" | "text" | "video" | "letter" | "timeline" | "music" | "counter" | "map" | "title";
  label: string;
  editable: boolean;
  defaultContent?: any;
  position?: "full" | "left" | "right" | "center";
  styling?: Record<string, string>;
}

export interface Site {
  id: string;
  userId: string;
  templateId: string;
  siteUsername: string;
  title: string;
  description?: string;
  password?: string;
  isPublished: boolean;
  anniversaryDate?: Date;
  coverImageUrl?: string;
  musicUrl?: string;
  content: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface ContentBlock {
  id: string;
  blockId: string;
  blockType: string;
  textContent?: string;
  imageUrl?: string;
  videoUrl?: string;
  images?: string[];
  events?: Array<{ date: string; title: string; description: string }>;
  metadata?: Record<string, any>;
}

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}
