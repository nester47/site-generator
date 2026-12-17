'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function SiteForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [form, setForm] = useState({
    nom: '',
    secteur: '',
    description: '',
    horaires: '',
    telephone: '',
    whatsapp: '',
    adresse: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    const slug = form.nom
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    try {
      // Upload photos
      const uploadedUrls: string[] = [];
      for (const file of files) {
        const fileName = `${slug}-${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
        const { error: uploadError } = await supabase.storage
          .from('photos')
          .upload(fileName, file);

        if (uploadError) {
          console.warn('Upload échoué :', uploadError.message);
        } else {
          const { data } = supabase.storage.from('photos').getPublicUrl(fileName);
          uploadedUrls.push(data.publicUrl);
        }
      }

      // Insertion dans la table
      const { error } = await supabase.from('sites').insert({
        ...form,
        slug,
        photos: uploadedUrls,
      });

      if (error) {
        setErrorMsg('Erreur : ' + error.message);
        return;
      }

      router.push(`/${slug}`);
    } catch (err: any) {
      setErrorMsg('Erreur inattendue : ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-4 p-6">
      {/* ... tous vos inputs ... */}
      <input
        placeholder="Nom du commerce"
        required
        value={form.nom}
        onChange={(e) => setForm({ ...form, nom: e.target.value })}
        className="w-full border p-3 rounded"
      />
      {/* ... autres champs ... */}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Photos (plusieurs possibles)
        </label>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => setFiles(Array.from(e.target.files || []))}
          className="w-full border p-3 rounded"
        />
        {files.length > 0 && (
          <p className="text-sm text-gray-500 mt-1">
            {files.length} photo(s) sélectionnée(s)
          </p>
        )}
      </div>

      {errorMsg && (
        <p className="text-red-600 text-sm bg-red-50 p-3 rounded">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="bg-green-600 text-white px-6 py-3 rounded w-full"
      >
        {loading ? 'Création...' : 'Créer mon site'}
      </button>
    </form>
  );
}