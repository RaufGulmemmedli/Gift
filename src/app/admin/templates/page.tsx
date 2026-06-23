"use client";

import { Suspense, useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { TEMPLATES, getTemplatesByGroup } from "@/lib/templates";
import { LAYOUTS } from "@/lib/layouts";
import { CATEGORIES, type CategoryId } from "@/lib/categories";
import LoveSiteView from "@/components/template/LoveSiteView";
import {
  createDefaultContent,
  type SiteContent,
} from "@/lib/site-content";

function TemplatesInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get("category") as CategoryId) || "love";

  const [activeCategory, setActiveCategory] = useState<CategoryId>(
    CATEGORIES.some((c) => c.id === initialCategory) ? initialCategory : "love"
  );

  const categoryTemplates = useMemo(
    () => getTemplatesByGroup(activeCategory),
    [activeCategory]
  );

  const [selectedTemplate, setSelectedTemplate] = useState<string>(
    categoryTemplates[0]?.id || TEMPLATES[0].id
  );
  const [siteUsername, setSiteUsername] = useState("");
  const [siteName, setSiteName] = useState("Rauf & Rauf");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Kateqoriya dəyişəndə ilk şablonu seç
  useEffect(() => {
    if (categoryTemplates.length > 0) {
      setSelectedTemplate(categoryTemplates[0].id);
    }
  }, [categoryTemplates]);

  const previewContent: SiteContent = useMemo(() => {
    const id = selectedTemplate || categoryTemplates[0]?.id || "love-minimal-heart";
    return createDefaultContent(id, siteName || "Rauf & Rauf");
  }, [selectedTemplate, siteName, categoryTemplates]);

  const handleCreateSite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTemplate || !siteUsername || !siteName) {
      setError("Bütün sahələri doldurun");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/sites/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          templateId: selectedTemplate,
          siteUsername,
          title: siteName,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Sayt yaradılmadı");
        return;
      }

      router.push(`/admin/editor/${data.site.id}`);
    } catch {
      setError("Bir xəta baş verdi");
    } finally {
      setLoading(false);
    }
  };

  const renderCard = (template: (typeof TEMPLATES)[0]) => {
    const selected = selectedTemplate === template.id;
    const layoutMeta = LAYOUTS[template.layout];
    const isPremium = layoutMeta?.tier === "premium";
    return (
      <button
        key={template.id}
        type="button"
        onClick={() => setSelectedTemplate(template.id)}
        className={`overflow-hidden rounded-xl border-2 text-left transition ${
          selected
            ? "border-rose-500 ring-2 ring-rose-200"
            : "border-gray-200 hover:border-rose-300"
        }`}
      >
        <div className="relative h-36 overflow-hidden bg-gray-100">
          <div className="pointer-events-none absolute inset-0 origin-top-left scale-[0.32]">
            <div className="w-[600px]">
              <LoveSiteView
                content={createDefaultContent(template.id, "Aysel & Tural")}
                editable={false}
                compact
              />
            </div>
          </div>
          {isPremium && (
            <span className="absolute right-2 top-2 rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-white">
              PREMIUM
            </span>
          )}
        </div>
        <div className="bg-white p-3">
          <p className="text-sm font-semibold text-gray-900">{template.name}</p>
          <p className="text-[10px] text-gray-500">
            {layoutMeta?.description || template.layout}
          </p>
        </div>
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-white">
      <div className="border-b border-rose-200/50 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Şablon Seçin</h1>
          <Link href="/admin/dashboard" className="btn-secondary btn-sm">
            Geri
          </Link>
        </div>
      </div>

      {/* Kateqoriya tabları */}
      <div className="border-b border-rose-100 bg-white/70 px-4 py-3">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const count = getTemplatesByGroup(cat.id).length;
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "border-rose-500 bg-rose-500 text-white shadow"
                    : "border-gray-200 bg-white text-gray-700 hover:border-rose-300"
                }`}
              >
                <span>{cat.icon}</span>
                {cat.name}
                <span
                  className={`rounded-full px-1.5 text-[10px] ${
                    active ? "bg-white/25" : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {count || "—"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          {categoryTemplates.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {categoryTemplates.map(renderCard)}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-rose-200 bg-white/60 p-10 text-center">
              <p className="text-3xl">🛠️</p>
              <p className="mt-3 font-semibold text-gray-900">
                Bu kateqoriya tezliklə
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Bu kateqoriya üçün şablonlar hazırlanır.
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-4">
          <h2 className="mb-3 text-sm font-semibold text-gray-700">
            Canlı önizləmə
          </h2>
          <div className="sticky top-4 overflow-hidden rounded-xl shadow-xl ring-1 ring-black/5">
            <div className="max-h-[calc(100vh-8rem)] overflow-y-auto">
              <LoveSiteView content={previewContent} editable={false} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="sticky top-4 rounded-xl border border-rose-200/50 bg-white p-6 shadow">
            <h2 className="mb-4 font-semibold text-gray-900">Sayt məlumatı</h2>
            <form onSubmit={handleCreateSite} className="space-y-4">
              {error && (
                <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Sayt adı *
                </label>
                <input
                  type="text"
                  value={siteName}
                  onChange={(e) => setSiteName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-rose-200 px-3 py-2 text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  URL *
                </label>
                <div className="mt-1 flex rounded-lg border border-rose-200">
                  <span className="flex items-center bg-gray-100 px-2 text-xs text-gray-500">
                    lovegift.az/
                  </span>
                  <input
                    type="text"
                    value={siteUsername}
                    onChange={(e) =>
                      setSiteUsername(
                        e.target.value.toLowerCase().replace(/\s/g, "-")
                      )
                    }
                    className="flex-1 px-2 py-2 text-sm outline-none"
                    required
                  />
                </div>
              </div>
              <p className="text-xs text-gray-500">
                Layout:{" "}
                <b>{LAYOUTS[previewContent.layout]?.name}</b>
              </p>
              <button
                type="submit"
                disabled={loading || categoryTemplates.length === 0}
                className="btn-primary w-full py-2.5 text-sm font-semibold disabled:opacity-50"
              >
                {loading ? "Yaradılır..." : "Redaktora keç →"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TemplatesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-rose-50">
          <p className="text-gray-600">Yüklənir...</p>
        </div>
      }
    >
      <TemplatesInner />
    </Suspense>
  );
}
