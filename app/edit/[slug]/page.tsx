import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import EditForm from '@/components/EditForm';

export const dynamic = 'force-dynamic';

export default async function EditPage({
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

  return (
    <main className="min-h-screen bg-gray-50 py-10">
      <div className="text-center mb-6 px-4">
        <h1 className="text-2xl font-bold">Modifier votre site</h1>
        <p className="text-gray-600 text-sm">{site.nom}</p>
      </div>
      <EditForm site={site} />
    </main>
  );
}