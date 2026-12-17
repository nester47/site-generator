import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default async function SitePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { data: site } = await supabase
    .from('sites')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!site) notFound();

  const photos: string[] = Array.isArray(site.photos) ? site.photos : [];

  return (
    <main className="min-h-screen bg-white">
      <header className="bg-green-700 text-white p-8 text-center">
        <h1 className="text-4xl font-bold">{site.nom}</h1>
        <p className="mt-2 text-green-100">{site.secteur}</p>
      </header>

      <section className="max-w-3xl mx-auto p-8 space-y-6">
        <p className="text-lg text-gray-700">{site.description}</p>

        {/* Galerie photos */}
        {photos.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {photos.map((url, i) => (
              <img
                key={i}
                src={url}
                alt={`Photo ${i + 1} de ${site.nom}`}
                className="w-full h-40 object-cover rounded-lg shadow"
              />
            ))}
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6 pt-6">
          <div className="bg-gray-50 p-4 rounded">
            <h3 className="font-semibold mb-2">🕐 Horaires</h3>
            <p>{site.horaires || 'Non renseigné'}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded">
            <h3 className="font-semibold mb-2">📍 Adresse</h3>
            <p>{site.adresse || 'Non renseignée'}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded">
            <h3 className="font-semibold mb-2">📞 Téléphone</h3>
            <a href={`tel:${site.telephone}`} className="text-green-700">
              {site.telephone}
            </a>
          </div>
          <div className="bg-gray-50 p-4 rounded">
            <h3 className="font-semibold mb-2">💬 WhatsApp</h3>
            <a
              href={`https://wa.me/${site.whatsapp.replace(/\+/g, '')}`}
              className="text-green-700"
            >
              Commander
            </a>
          </div>
        </div>
      </section>

      <a
        href={`https://wa.me/${site.whatsapp.replace(/\+/g, '')}`}
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg"
      >
        💬
      </a>
    </main>
  );
}