'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function SiteForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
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

    const slug = form.nom
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const { error } = await supabase.from('sites').insert({ ...form, slug });

    setLoading(false);

    if (error) {
      alert('Erreur : ' + error.message);
      return;
    }

    router.push(`/${slug}`);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-4 p-6">
      <input
        placeholder="Nom du commerce"
        required
        value={form.nom}
        onChange={(e) => setForm({ ...form, nom: e.target.value })}
        className="w-full border p-3 rounded"
      />
      <input
        placeholder="Secteur (restaurant, boutique...)"
        value={form.secteur}
        onChange={(e) => setForm({ ...form, secteur: e.target.value })}
        className="w-full border p-3 rounded"
      />
      <textarea
        placeholder="Description"
        rows={3}
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="w-full border p-3 rounded"
      />
      <input
        placeholder="Horaires (ex: Lun-Sam 8h-20h)"
        value={form.horaires}
        onChange={(e) => setForm({ ...form, horaires: e.target.value })}
        className="w-full border p-3 rounded"
      />
      <input
        placeholder="Téléphone"
        required
        value={form.telephone}
        onChange={(e) => setForm({ ...form, telephone: e.target.value })}
        className="w-full border p-3 rounded"
      />
      <input
        placeholder="WhatsApp (ex: +2250700000000)"
        required
        value={form.whatsapp}
        onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
        className="w-full border p-3 rounded"
      />
      <input
        placeholder="Adresse"
        value={form.adresse}
        onChange={(e) => setForm({ ...form, adresse: e.target.value })}
        className="w-full border p-3 rounded"
      />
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