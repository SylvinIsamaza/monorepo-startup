'use client';

export default function HomePage({ params }: { params: { locale: string } }) {

  return (
    <main className="min-h-screen  p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">
          {params.locale === 'fr' ? 'Tableau de Bord de l\'Agent Foncier' : 'Land Officer Dashboard'}
        </h1>
        
     
      </div>
    </main>
  );
}