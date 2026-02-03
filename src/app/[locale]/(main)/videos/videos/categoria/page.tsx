'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Loader2 } from 'lucide-react';
import { useCategories } from '@/hooks/useCategory';

// Default icons for categories without images
const categoryIcons: Record<string, string> = {
  noticias: '📰',
  deportes: '⚽',
  entretenimiento: '🎭',
  novelas: '💕',
  series: '📺',
  peliculas: '🎬',
  programas: '▶️',
  infantil: '👶',
  documentales: '📚',
  especiales: '⭐',
  variedades: '🎪',
  cultura: '🏛️',
  accion: '💥',
  comedia: '😂',
  drama: '🎭',
  'ciencia-ficcion': '🚀',
  terror: '👻',
  romance: '💕',
  aventura: '🗺️',
  animacion: '🎨',
};

export default function CategoriasPage() {
  const { data: categoriesData, isLoading, error } = useCategories({ limit: 50, isActive: true });

  const categories = categoriesData?.data || [];

  if (isLoading) {
    return (
      <main className="min-h-screen bg-black text-white px-4 py-8 pt-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-black text-white px-4 py-8 pt-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center py-20">
            <h2 className="text-xl font-semibold">Error al cargar categorías</h2>
            <p className="text-zinc-400 mt-2">Por favor, inténtalo de nuevo más tarde.</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white px-4 py-8 pt-24">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-4xl font-bold text-white">Explora por Categoría</h1>

        {categories.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/videos/categoria/${category.slug}`}
                className="group overflow-hidden rounded-lg bg-zinc-900 transition-all hover:scale-105 hover:bg-zinc-800"
              >
                <div className="relative aspect-video bg-gradient-to-br from-blue-900 to-zinc-900 flex items-center justify-center overflow-hidden">
                  {category.imageUrl ? (
                    <Image
                      src={category.imageUrl}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform"
                    />
                  ) : (
                    <span className="text-6xl">
                      {categoryIcons[category.slug] || '📁'}
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <h3 className="mb-2 text-xl font-semibold text-white group-hover:text-blue-400">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-400 line-clamp-2">
                    {category.description || `Explora videos de ${category.name}`}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-zinc-400">No hay categorías disponibles</p>
          </div>
        )}
      </div>
    </main>
  );
}
