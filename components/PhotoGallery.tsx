'use client';

import { useState } from 'react';

export default function PhotoGallery({
  photos,
  nom,
}: {
  photos: string[];
  nom: string;
}) {
  const [selected, setSelected] = useState<string | null>(null);

  if (!photos || photos.length === 0) return null;

  return (
    <>
      {/* Message d'aide */}
      {photos.length > 1 && (
        <p className="text-center text-xs text-gray-400 mb-2">
          Glissez pour voir plus de photos • Touchez pour agrandir
        </p>
      )}

      {/* Carrousel horizontal */}
      <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 px-2 scrollbar-hide">
        {photos.map((url, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setSelected(url)}
            className="snap-center shrink-0 w-[85vw] sm:w-[400px] overflow-hidden rounded-2xl shadow-md bg-white focus:outline-none active:scale-[0.98] transition-transform"
          >
            <img
              src={url}
              alt={`Photo ${i + 1} de ${nom}`}
              className="w-full aspect-[4/3] object-cover pointer-events-none"
            />
          </button>
        ))}
      </div>

      {/* Lightbox plein écran */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          {/* Bouton fermer */}
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="absolute top-4 right-4 text-white bg-black/50 hover:bg-black/80 rounded-full w-10 h-10 flex items-center justify-center text-2xl font-bold"
            aria-label="Fermer"
          >
            ×
          </button>

          {/* Image agrandie */}
          <img
            src={selected}
            alt={`Aperçu de ${nom}`}
            className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}