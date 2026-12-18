'use client';

import { useEffect, useState } from 'react';

export default function PinBanner({ slug }: { slug: string }) {
  const [pin, setPin] = useState<string | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem(`pin_${slug}`);
    if (stored) {
      setPin(stored);
      // On le supprime après lecture pour qu'il ne s'affiche qu'une fois
      sessionStorage.removeItem(`pin_${slug}`);
    }
  }, [slug]);

  if (!pin) return null;

  return (
    <div className="max-w-4xl mx-auto mt-4 px-4">
      <div className="bg-yellow-50 border border-yellow-300 text-yellow-800 p-4 rounded-xl text-sm">
        <p className="font-bold">⚠️ Conservez ce code PIN :</p>
        <p className="text-2xl font-extrabold tracking-widest mt-1">{pin}</p>
        <p className="mt-1">
          Il vous servira à modifier votre site plus tard. Notez-le quelque part !
        </p>
      </div>
    </div>
  );
}