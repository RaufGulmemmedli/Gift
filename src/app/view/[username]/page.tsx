"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import LoveSiteView from "@/components/template/LoveSiteView";
import { normalizeSiteContent, type SiteContent } from "@/lib/site-content";

export default function ViewPage() {
  const params = useParams();
  const username = params.username as string;

  const [site, setSite] = useState<{
    title: string;
    templateId: string;
    password?: string;
    content: unknown;
  } | null>(null);
  const [content, setContent] = useState<SiteContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [passwordRequired, setPasswordRequired] = useState(false);
  const [password, setPassword] = useState("");
  const [storedPassword, setStoredPassword] = useState("");

  useEffect(() => {
    const fetchSite = async () => {
      try {
        const res = await fetch(`/api/sites/public/${username}`);
        if (!res.ok) {
          setNotFound(true);
          return;
        }
        const data = await res.json();
        setSite(data.site);
        setStoredPassword(data.site.password || "");
        if (data.hasPassword) {
          setPasswordRequired(true);
        } else {
          setContent(
            normalizeSiteContent(
              data.site.content,
              data.site.templateId,
              data.site.title
            )
          );
        }
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };
    fetchSite();
  }, [username]);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === storedPassword && site) {
      setPasswordRequired(false);
      setContent(
        normalizeSiteContent(site.content, site.templateId, site.title)
      );
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-rose-50">
        <p className="text-gray-600">Yüklənir...</p>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-rose-50 px-4">
        <p className="text-4xl">💔</p>
        <h1 className="mt-4 text-xl font-bold text-gray-900">Sayt tapılmadı</h1>
        <p className="mt-2 text-gray-600">
          Bu link mövcud deyil və ya hələ dərc edilməyib.
        </p>
      </div>
    );
  }

  if (passwordRequired) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-rose-50 to-white px-4">
        <form
          onSubmit={handlePasswordSubmit}
          className="w-full max-w-sm rounded-xl border border-rose-200/50 bg-white p-8 shadow-lg"
        >
          <h1 className="text-center text-2xl font-bold text-gray-900">
            ❤️ {site?.title}
          </h1>
          <p className="mt-2 text-center text-sm text-gray-600">
            Bu səhifə parolla qorunur
          </p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Parol"
            className="mt-6 w-full rounded-lg border border-rose-200 px-4 py-2"
            required
          />
          <button
            type="submit"
            className="btn-primary mt-4 w-full py-2.5 text-sm font-semibold"
          >
            Daxil ol
          </button>
        </form>
      </div>
    );
  }

  if (!content) return null;

  return (
    <div className="min-h-screen bg-gray-100 sm:py-6">
      <div className="mx-auto w-full max-w-md overflow-hidden bg-white shadow-2xl sm:rounded-2xl">
        <LoveSiteView content={content} editable={false} reveal />
      </div>
      {content.music.url && content.music.trackId !== "none" && (
        <audio
          src={content.music.url}
          autoPlay={content.music.autoplay}
          loop
          className="hidden"
        />
      )}
    </div>
  );
}
