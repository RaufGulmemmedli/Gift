import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Navigation */}
      <nav className="flex items-center justify-between border-b border-rose-200/50 px-6 py-4 dark:border-rose-900/30">
        <div className="text-2xl font-bold text-rose-600">
          ❤️ LoveGift.az
        </div>
        <div className="flex gap-3">
          <Link href="/auth/login" className="btn-secondary btn-sm">
            Daxil ol
          </Link>
          <Link href="/auth/signup" className="btn-primary btn-sm">
            Qeydiyyat
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h1 className="font-display text-5xl font-bold text-gray-900 dark:text-white md:text-6xl">
          Sevdikləriniz üçün <span className="text-rose-600">Rəqəmsal Xatirə</span>
        </h1>
        <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
          Foto, video, musiqi və sevgi məktubları ilə fərdiləşdirilmiş hədiyyə veb-səhifəsi yaradın.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <Link href="/auth/signup" className="btn-primary btn-sm px-6 py-3 text-lg">
            Başlayın ✨
          </Link>
          <Link href="#features" className="btn-outline btn-sm px-6 py-3 text-lg">
            Daha Ətraflı
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold text-gray-900 dark:text-white">
          Xüsusiyyətlər
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: "🎨",
              title: "Hazır Şablonlar",
              desc: "Romantik, Minimal, Premium, Vintage, K-Drama və daha çox seçim",
            },
            {
              icon: "📸",
              title: "Foto & Video",
              desc: "Albom, slayd, video məsajlar əlavə edin",
            },
            {
              icon: "🎵",
              title: "Musiqi",
              desc: "Sevdikləriniz üçün xüsusi musiqi seçin",
            },
            {
              icon: "💌",
              title: "Sevgi Məktubu",
              desc: "Duyğularınızı sözlərlə ifadə edin",
            },
            {
              icon: "📅",
              title: "Zaman Sayğacı",
              desc: "Birlikdə keçən günləri qeyd edin",
            },
            {
              icon: "🔒",
              title: "Parol Qoruması",
              desc: "Səhifəyə parol ilə giriş təyin edin",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="rounded-lg border border-rose-200/50 bg-white/70 p-6 backdrop-blur dark:border-rose-900/30 dark:bg-gray-800/70"
            >
              <div className="text-4xl">{feature.icon}</div>
              <h3 className="mt-3 font-semibold text-gray-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing Section */}
      <div className="bg-gray-50/50 px-6 py-20 dark:bg-gray-800/50">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-bold text-gray-900 dark:text-white">
            Qiymətləndirmə Planları
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { name: "Azad", price: "0 ₼", features: ["1 sayt", "Məhdud foto", "Platform watermarkı"] },
              { name: "Standart", price: "5-10 ₼", features: ["Çox sayt", "Musiqi", "QR kod", "Şablonlar"] },
              { name: "Premium", price: "20-30 ₼", features: ["Limitsiz media", "AI funksiyalar", "Reklamsız", "Premium şablonlar"] },
            ].map((plan, i) => (
              <div
                key={i}
                className={`rounded-lg border-2 p-6 ${
                  i === 1
                    ? "border-rose-600 bg-rose-50/50 dark:bg-rose-900/20"
                    : "border-rose-200/50 bg-white dark:border-rose-900/30 dark:bg-gray-800"
                }`}
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {plan.name}
                </h3>
                <p className="mt-2 text-2xl font-bold text-rose-600">{plan.price}</p>
                <ul className="mt-4 space-y-2">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <span className="text-rose-600">✓</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-rose-200/50 px-6 py-8 text-center text-sm text-gray-600 dark:border-rose-900/30 dark:text-gray-400">
        <p>© 2024 LoveGift.az - Sevgi pRaufşmanın rəqəmsal yolu</p>
      </footer>
    </div>
  );
}
