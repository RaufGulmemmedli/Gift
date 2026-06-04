"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

interface Site {
  id: string;
  title: string;
  siteUsername: string;
  templateId: string;
  isPublished: boolean;
  createdAt: string;
}

export default function AdminDashboard() {
  const [sites, setSites] = useState<Site[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSites = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("/api/sites", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setSites(data.sites || []);
      } catch (err) {
        console.error("Failed to fetch sites");
      } finally {
        setLoading(false);
      }
    };

    fetchSites();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <div className="border-b border-rose-200/50 bg-white px-6 py-4 dark:border-rose-900/30 dark:bg-gray-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            ❤️ Admin Panel
          </h1>
          <div className="flex gap-3">
            <Link href="/admin/templates" className="btn-primary btn-sm">
              + Yeni Sayt
            </Link>
            <button
              onClick={() => {
                localStorage.removeItem("token");
                window.location.href = "/";
              }}
              className="btn-secondary btn-sm"
            >
              Çıxış
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Mənim Saytlarım
        </h2>

        {loading ? (
          <div className="mt-8 text-center text-gray-600 dark:text-gray-400">
            Yüklənir...
          </div>
        ) : sites.length === 0 ? (
          <div className="mt-8 rounded-lg border-2 border-dashed border-rose-300/50 bg-rose-50/30 p-12 text-center dark:border-rose-900/30 dark:bg-rose-900/10">
            <p className="text-gray-600 dark:text-gray-400">
              Hələ sayt yaratmamısınız.
            </p>
            <Link href="/admin/templates" className="btn-primary btn-sm mt-4 inline-block">
              Birincini Yaradın
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sites.map((site) => (
              <div
                key={site.id}
                className="rounded-lg border border-rose-200/50 bg-white p-6 shadow transition hover:shadow-lg dark:border-rose-900/30 dark:bg-gray-800"
              >
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {site.title}
                </h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  lovegift.az/{site.siteUsername}
                </p>
                <div className="mt-4 flex gap-2">
                  <Link
                    href={`/admin/editor/${site.id}`}
                    className="btn-primary btn-sm flex-1 text-center"
                  >
                    Düzəlt
                  </Link>
                  <a
                    href={`/view/${site.siteUsername}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary btn-sm flex-1 text-center"
                  >
                    Bax
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
