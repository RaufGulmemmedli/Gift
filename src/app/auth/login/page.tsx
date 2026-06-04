"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSkipLogin = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/dev-skip", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Keçid alınmadı");
        return;
      }
      localStorage.setItem("token", data.token);
      router.push("/admin/dashboard");
    } catch {
      setError("Bir xəta baş verdi");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Giriş uğursuz oldu");
        return;
      }

      localStorage.setItem("token", data.token);
      router.push("/admin/dashboard");
    } catch (err) {
      setError("Bir xəta baş verdi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-rose-50 to-white px-4 dark:from-gray-900 dark:to-gray-800">
      <div className="w-full max-w-md rounded-xl border border-rose-200/50 bg-white p-8 shadow-lg dark:border-rose-900/30 dark:bg-gray-800">
        <h1 className="text-center text-2xl font-bold text-gray-900 dark:text-white">
          ❤️ Daxil Ol
        </h1>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          {error && (
            <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              E-mail
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-rose-200 bg-white px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-rose-900/30 dark:bg-gray-700 dark:text-white"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Şifrə
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-rose-200 bg-white px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-rose-900/30 dark:bg-gray-700 dark:text-white"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full btn-sm py-2.5 font-semibold disabled:opacity-50"
          >
            {loading ? "Giriş edilir..." : "Daxil Ol"}
          </button>
        </form>

        <div className="mt-4 border-t border-rose-100 pt-4">
          <button
            type="button"
            onClick={handleSkipLogin}
            disabled={loading}
            className="w-full rounded-lg border-2 border-dashed border-amber-300 bg-amber-50/80 py-2.5 text-sm font-semibold text-amber-800 transition hover:border-amber-400 hover:bg-amber-50 disabled:opacity-50"
          >
            ⚡ Girişi keç (test)
          </button>
          <p className="mt-2 text-center text-[11px] text-gray-400">
            Müvəqqəti: email/şifrə olmadan admin panelə keç
          </p>
        </div>

        <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
          Hesabın yoxdur?{" "}
          <Link href="/auth/signup" className="font-semibold text-rose-600 hover:text-rose-700">
            Qeydiyyat
          </Link>
        </p>
      </div>
    </div>
  );
}
