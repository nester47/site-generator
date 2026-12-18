'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function EditPage({ params }: { params: { slug: string } }) {
  const router = useRouter();
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [verified, setVerified] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setPinError('');

    const { data, error } = await supabase
      .from('sites')
      .select('edit_pin')
      .eq('slug', params.slug)
      .single();

    setLoading(false);

    if (error || !data) {
      setPinError('Site introuvable');
      return;
    }

    if (data.edit_pin !== pinInput) {
      setPinError('Code PIN incorrect');
      return;
    }

    setVerified(true);
    router.push(`/edit/${params.slug}/form`);
  };

  if (verified) return null;

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <form onSubmit={handleVerify} className="bg-white p-8 rounded-2xl shadow-md max-w-sm w-full space-y-4">
        <h1 className="text-2xl font-bold text-center">🔐 Accès protégé</h1>
        <p className="text-center text-gray-600 text-sm">
          Entrez le code PIN à 4 chiffres fourni lors de la création du site.
        </p>
        <input
          type="text"
          inputMode="numeric"
          maxLength={4}
          value={pinInput}
          onChange={(e) => setPinInput(e.target.value)}
          placeholder="••••"
          className="w-full border p-3 rounded text-center text-2xl tracking-widest"
          required
        />
        {pinError && (
          <p className="text-red-600 text-sm bg-red-50 p-3 rounded">{pinError}</p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 text-white px-6 py-3 rounded w-full"
        >
          {loading ? 'Vérification...' : 'Accéder'}
        </button>
      </form>
    </main>
  );
}