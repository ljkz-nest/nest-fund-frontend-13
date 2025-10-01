'use client';
'use client';
import NavBar from '@/components/NavBar';
import { useI18n } from '@/lib/i18n';

export default function MarketingPage() {
  const { t } = useI18n();
  return (
    <div className="min-h-screen bg-white">
      <NavBar />
      <main className="container mx-auto px-6 py-24 md:py-32">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.hero.title}</h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl">{t.hero.subtitle}</p>
        <a href="/opportunities" className="inline-block bg-teal-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-teal-700 transition">
          {t.hero.cta}
        </a>
      </main>
    </div>
  );
}