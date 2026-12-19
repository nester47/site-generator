'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { compressImage } from '@/lib/compressImage';

export default function EditForm({ site }: { site: any }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [form, setForm] = useState({
    nom: site.nom || '',
    secteur: site.secteur || '',
    description: site.description || '',
    horaires: site.horaires || '',
    telephone: site.telephone || '',
    whatsapp: site.whatsapp || '',
    adresse: site.adresse || '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      let photos: string[] = Array.isArray(site.photos) ? site.photos : [];

      for (const file of files) {
  const compressedFile = await compressImage(file);
  const fileName = `/${site.slug}-${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
  const { error: uploadError } = await supabase.storage
    .from('photos')
    .upload(fileName, compressedFile);

        if (uploadError) {
          setErrorMsg('Erreur photo : ' + uploadError.message);
          setLoading(false);
          return;
        }

        const { data } = supabase.storage.from('photos').getPublicUrl(fileName);
        photos.push(data.publicUrl);
      }

      const { error } = await supabase
        .from('sites')
        .update({ ...form, photos })
        .eq('slug', site.slug);

      if (error) {
        setErrorMsg('Erreur : ' + error.message);
        return;
      }

      router.push(`/${site.slug}`);
    } catch (err: any) {
      setErrorMsg('Erreur inattendue : ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-4 p-6">
      <input value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })}
        placeholder="Nom" required className="w-full border p-3 rounded" />
      <input value={form.secteur} onChange={(e) => setForm({ ...form, secteur: e.target.value })}
        placeholder="Secteur" className="w-full border p-3 rounded" />
      <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
        placeholder="Description" rows={3} className="w-full border p-3 rounded" />
      <input value={form.horaires} onChange={(e) => setForm({ ...form, horaires: e.target.value })}
        placeholder="Horaires" className="w-full border p-3 rounded" />
      <input value={form.telephone} onChange={(e) => setForm({ ...form, telephone: e.target.value })}
        placeholder="Téléphone" required className="w-full border p-3 rounded" />
      <input value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
        placeholder="WhatsApp" required className="w-full border p-3 rounded" />
      <input value={form.adresse} onChange={(e) => setForm({ ...form, adresse: e.target.value })}
        placeholder="Adresse" className="w-full border p-3 rounded" />

      <div>
        <label className="block text-sm font-medium mb-2">Ajouter des photos</label>
        <input type="file" accept="image/*" multiple
          onChange={(e) => setFiles(Array.from(e.target.files || []))}
          className="w-full border p-3 rounded" />
      </div>

      {site.photos?.length > 0 && (
        <p className="text-sm text-gray-500">Photos existantes : {site.photos.length}</p>
      )}

      {errorMsg && <p className="text-red-600 text-sm bg-red-50 p-3 rounded">{errorMsg}</p>}

      <button type="submit" disabled={loading}
        className="bg-green-600 text-white px-6 py-3 rounded w-full">
        {loading ? 'Enregistrement...' : 'Enregistrer les modifications'}
      </button>
    </form>
  );
}