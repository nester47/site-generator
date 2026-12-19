'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function MySiteButton() {
  const [slug, setSlug] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('mon_site_slug');
    if (saved) setSlug(saved);
  }, []);

  if (!slug) return null;

  return (
    <div className="max-w-xl mx-auto px-6 mt-6">
      <Link
        href={`/${slug}`}
        className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition-colors w-full"
      >
        🔗 Voir mon site
      </Link>
    </div>
  );
}