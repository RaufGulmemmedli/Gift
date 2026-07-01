"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import LoveSiteView, { type SiteSection } from "@/components/template/LoveSiteView";
import EditorInspector from "@/components/editor/EditorInspector";
import {
  normalizeSiteContent,
  type SiteContent,
} from "@/lib/site-content";
import { LAYOUTS } from "@/lib/layouts";

interface SiteData {
  id: string;
  title: string;
  siteUsername: string;
  templateId: string;
  description?: string;
  isPublished: boolean;
  content: unknown;
}

export default function EditorPage() {
  const params = useParams();
  const router = useRouter();
  const siteId = params.siteId as string;

  const [site, setSite] = useState<SiteData | null>(null);
  const [content, setContent] = useState<SiteContent | null>(null);
  const [selectedSection, setSelectedSection] = useState<SiteSection | null>(
    null
  );
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [previewMode, setPreviewMode] = useState(false);

  useEffect(() => {
    const fetchSite = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`/api/sites/${siteId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("fetch failed");
        const data = await res.json();
        setSite(data.site);
        setContent(
          normalizeSiteContent(
            data.site.content,
            data.site.templateId,
            data.site.title
          )
        );
      } catch {
        router.push("/admin/dashboard");
      } finally {
        setLoading(false);
      }
    };
    fetchSite();
  }, [siteId, router]);

  const handleSave = async () => {
    if (!site || !content) return;
    setSaving(true);
    try {
      const token = localStorage.getItem("token");
      await fetch(`/api/sites/${siteId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          content,
          title: site.title,
          description: site.description,
          isPublished: site.isPublished,
        }),
      });
    } catch {
      console.error("Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const onContentChange = useCallback((next: SiteContent) => {
    setContent(next);
  }, []);

  if (loading || !content || !site) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-rose-50">
        <p className="text-gray-600">Yüklənir...</p>
      </div>
    );
  }

  const layoutName = LAYOUTS[content.layout]?.name || content.layout;

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-gray-100">
      <header className="z-30 flex h-14 shrink-0 items-center justify-between border-b border-rose-100 bg-white px-4 shadow-sm">
        <div className="min-w-0">
          <p className="truncate text-lg font-bold text-gray-900">
            {site.title}
          </p>
          <p className="truncate text-xs text-gray-500">
            lovegift.az/{site.siteUsername} · {layoutName}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setPreviewMode((p) => !p)}
            className="btn-secondary btn-sm"
          >
            {previewMode ? "✏️ Redaktə" : "👁 Önizləmə"}
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="btn-primary btn-sm"
          >
            {saving ? "Saxlanılır..." : "Saxla"}
          </button>
          <a
            href={`/view/${site.siteUsername}`}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary btn-sm"
          >
            Aç
          </a>
          <Link href="/admin/dashboard" className="btn-secondary btn-sm">
            Geri
          </Link>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <main className="min-w-0 flex-1 overflow-y-auto bg-gray-200/80 p-4 sm:p-6">
          {!previewMode && (
            <p className="mb-3 text-center text-xs text-gray-500">
              Şablonda mətnə klikləyin · şəkil/video üçün sahəyə klikləyin ·
              sağ panel sabit qalır
            </p>
          )}
          <div className="mx-auto w-full max-w-md overflow-hidden rounded-xl shadow-2xl ring-1 ring-black/5">
            <LoveSiteView
              content={content}
              editable={!previewMode}
              selectedSection={previewMode ? null : selectedSection}
              onSectionSelect={setSelectedSection}
              onChange={onContentChange}
            />
          </div>
        </main>

        {!previewMode && (
          <aside className="hidden w-[360px] shrink-0 flex-col border-l border-rose-100 bg-white lg:flex">
            <div className="shrink-0 border-b border-rose-50 bg-rose-50/50 px-4 py-3">
              <h2 className="text-sm font-bold text-gray-900">Redaktə paneli</h2>
              <p className="text-[10px] text-gray-500">
                Scroll edəndə panel yerində qalır
              </p>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-4 scrollbar-thin">
              <EditorInspector
                content={content}
                selectedSection={selectedSection}
                onChange={onContentChange}
              />
            </div>
          </aside>
        )}
      </div>

      {!previewMode && (
        <div className="shrink-0 border-t border-rose-100 bg-white p-4 lg:hidden">
          <details>
            <summary className="cursor-pointer text-sm font-bold text-rose-600">
              Redaktə paneli
            </summary>
            <div className="mt-4 max-h-72 overflow-y-auto">
              <EditorInspector
                content={content}
                selectedSection={selectedSection}
                onChange={onContentChange}
              />
            </div>
          </details>
        </div>
      )}
    </div>
  );
}
