import SiteForm from '@/components/SiteForm';
import MySiteButton from '@/components/MySiteButton';

export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="text-center mb-8 px-4">
        <h1 className="text-3xl md:text-4xl font-bold">
          Créez votre site vitrine gratuitement
        </h1>
        <p className="text-gray-600 mt-2">
          En 2 minutes, sans compétence technique
        </p>
      </div>
      <MySiteButton />
      <SiteForm />
    </main>
  );
}