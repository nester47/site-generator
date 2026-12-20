import { supabase } from '@/lib/supabase';

export default async function sitemap() {
  const { data: sites } = await supabase.from('sites').select('slug');
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://site-generator-peach.vercel.app';

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    ...(sites || []).map((site) => ({
      url: `${baseUrl}/${site.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ];
}