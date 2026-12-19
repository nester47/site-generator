import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import PhotoGallery from '@/components/PhotoGallery';
import { getTheme } from '@/lib/themes';
import PinBanner from '@/components/PinBanner';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const { data: site } = await supabase
    .from('sites')
    .select('nom, secteur, description, photos, adresse')
    .eq('slug', slug)
    .single();

  if (!site) {
    return { title: 'Site introuvable' };
  }

  const title = `${site.nom}${site.secteur ? ` — ${site.secteur}` : ''}`;
  const description = site.description || `Découvrez ${site.nom} à ${site.adresse || 'Abidjan'}. Contactez-nous sur WhatsApp.`;
  const image = Array.isArray(site.photos) && site.photos.length > 0 ? site.photos[0] : undefined;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      images: image ? [{ url: image }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [image] : [],
    },
  };
}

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

  const theme = getTheme(site.secteur);
  const photos: string[] = Array.isArray(site.photos) ? site.photos : [];
  const whatsappUrl = `https://wa.me/${site.whatsapp.replace(/\+/g, '')}`;

  return (
    <main className="min-h-screen bg-gray-50">
      {/* En-tête avec dégradé selon le secteur */}
      <header className={`bg-gradient-to-br ${theme.gradient} text-white py-16 px-6 text-center shadow-lg`}>
        <div className="max-w-3xl mx-auto">
          <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            {site.secteur || 'Commerce local'}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            {site.nom}
          </h1>
          {site.description && (
            <p className="mt-4 text-lg text-white/90 max-w-xl mx-auto leading-relaxed">
              {site.description}
            </p>
          )}
        </div>
      </header>
 
     <PinBanner slug={slug} />

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-10">
        
        {/* Galerie photos */}
        {photos.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
              Notre Galerie
            </h2>
            <PhotoGallery photos={photos} nom={site.nom} />
          </section>
        )}

        {/* Cartes infos */}
        <section className="grid sm:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
            <div className={`text-3xl ${theme.accentBg} p-3 rounded-xl`}>🕐</div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Horaires</h3>
              <p className="text-gray-600 mt-1">{site.horaires || 'Non renseigné'}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
            <div className={`text-3xl ${theme.accentBg} p-3 rounded-xl`}>📍</div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Adresse</h3>
              <p className="text-gray-600 mt-1">{site.adresse || 'Non renseignée'}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
            <div className={`text-3xl ${theme.accentBg} p-3 rounded-xl`}>📞</div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Téléphone</h3>
              <a href={`tel:${site.telephone}`} className={`${theme.accentText} font-semibold hover:underline block mt-1`}>
                {site.telephone}
              </a>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
            <div className={`text-3xl ${theme.accentBg} p-3 rounded-xl`}>💬</div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">WhatsApp</h3>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={`${theme.accentText} font-semibold hover:underline block mt-1`}>
                Discuter / Commander
              </a>
            </div>
          </div>
        </section>

        {/* Bouton principal */}
        <section className="text-center pt-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-3 ${theme.buttonBg} ${theme.buttonHover} text-white font-bold px-8 py-4 rounded-full shadow-lg transition-colors text-lg`}
          >
            <span>💬</span> Contacter sur WhatsApp
          </a>
        </section>

        {/* Lien modification */}
        <div className="text-center mt-6">
          <a href={`/edit/${slug}`} className="text-sm text-gray-500 underline hover:text-gray-700">
            Modifier ce site
          </a>
        </div>
      </div>

      <footer className="text-center text-gray-400 text-sm py-8 border-t border-gray-200 mt-12">
        Site créé avec ❤️ par Générateur de Vitrines CI
      </footer>

      {/* Bouton flottant */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-6 right-6 ${theme.buttonBg} ${theme.buttonHover} text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center justify-center`}
        aria-label="WhatsApp"
      >
        <span className="text-2xl">💬</span>
      </a>
    </main>
  );
}