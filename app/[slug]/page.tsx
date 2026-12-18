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
  const whatsappUrl = `https://wa.me/${site.whatsapp.replace(/\+/g, '')}`;

  return (
    <main className="min-h-screen bg-gray-50">
      {/* En-tête avec dégradé */}
      <header className="bg-gradient-to-br from-emerald-700 via-green-600 to-teal-600 text-white py-16 px-6 text-center shadow-lg">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            {site.secteur || 'Commerce local'}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            {site.nom}
          </h1>
          {site.description && (
            <p className="mt-4 text-lg text-green-50 max-w-xl mx-auto leading-relaxed">
              {site.description}
            </p>
          )}
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-10">
        
        {/* Section Galerie Photos en Carrousel Horizontal */}
        {photos.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
              Notre Galerie
            </h2>

            {/* Conteneur avec défilement horizontal */}
            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 px-2 scrollbar-hide">
              {photos.map((url, i) => (
                <div
                  key={i}
                  className="snap-center shrink-0 w-[85vw] sm:w-[400px] overflow-hidden rounded-2xl shadow-md bg-white"
                >
                  <img
                    src={url}
                    alt={`Photo ${i + 1} de ${site.nom}`}
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              ))}
            </div>

            {photos.length > 1 && (
              <p className="text-center text-xs text-gray-400 mt-1">
                Faites glisser pour voir plus de photos →
              </p>
            )}
          </section>
        )}

        {/* Section Informations Pratiques */}
        <section className="grid sm:grid-cols-2 gap-6">
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
            <div className="text-3xl bg-green-100 p-3 rounded-xl">🕐</div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Horaires</h3>
              <p className="text-gray-600 mt-1">{site.horaires || 'Non renseigné'}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
            <div className="text-3xl bg-green-100 p-3 rounded-xl">📍</div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Adresse</h3>
              <p className="text-gray-600 mt-1">{site.adresse || 'Non renseignée'}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
            <div className="text-3xl bg-green-100 p-3 rounded-xl">📞</div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Téléphone</h3>
              <a href={`tel:${site.telephone}`} className="text-green-700 font-semibold hover:underline block mt-1">
                {site.telephone}
              </a>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
            <div className="text-3xl bg-green-100 p-3 rounded-xl">💬</div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">WhatsApp</h3>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-green-700 font-semibold hover:underline block mt-1">
                Discuter / Commander
              </a>
            </div>
          </div>

        </section>

        {/* Bouton d'action principal */}
        <section className="text-center pt-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-full shadow-lg transition-colors text-lg"
          >
            <span>💬</span> Contacter sur WhatsApp
          </a>
        </section>

        {/* Lien de modification */}
        <div className="text-center mt-6">
          <a href={`/edit/${slug}`} className="text-sm text-gray-500 underline hover:text-green-700">
            Modifier ce site
          </a>
        </div>

      </div>

      {/* Pied de page */}
      <footer className="text-center text-gray-400 text-sm py-8 border-t border-gray-200 mt-12">
        Site créé avec ❤️ par Générateur de Vitrines CI
      </footer>

      {/* Bouton WhatsApp flottant */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center justify-center"
        aria-label="WhatsApp"
      >
        <span className="text-2xl">💬</span>
      </a>
    </main>
  );
}