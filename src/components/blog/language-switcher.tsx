'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function LanguageSwitcherContent({ 
  hasSpanish, 
  hasEnglish, 
  slug 
}: { 
  hasSpanish: boolean; 
  hasEnglish: boolean;
  slug: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentLang = searchParams.get('lang') || 'es';

  if (!hasSpanish || !hasEnglish) return null;

  const handleLanguageChange = (lang: string) => {
    router.push(`/blog/${slug}?lang=${lang}`);
  };

  return (
    <div className="flex items-center gap-2 bg-blue-900/50 rounded-full p-1">
      <button
        onClick={() => handleLanguageChange('es')}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
          currentLang === 'es'
            ? 'bg-teal-500 text-white'
            : 'text-blue-300 hover:text-white'
        }`}
      >
        ES
      </button>
      <button
        onClick={() => handleLanguageChange('en')}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
          currentLang === 'en'
            ? 'bg-teal-500 text-white'
            : 'text-blue-300 hover:text-white'
        }`}
      >
        EN
      </button>
    </div>
  );
}

export function LanguageSwitcher({ 
  hasSpanish, 
  hasEnglish, 
  slug 
}: { 
  hasSpanish: boolean; 
  hasEnglish: boolean;
  slug: string;
}) {
  return (
    <Suspense fallback={<div className="h-10" />}>
      <LanguageSwitcherContent hasSpanish={hasSpanish} hasEnglish={hasEnglish} slug={slug} />
    </Suspense>
  );
}
