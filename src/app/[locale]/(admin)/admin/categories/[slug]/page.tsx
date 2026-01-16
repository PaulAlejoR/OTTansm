'use client';

import { useParams } from 'next/navigation';
import { useEffect } from 'react';
import { useCategoryBySlug } from '@/hooks/useCategory';
import { VideoGrid } from '@/components/features/video';
import Link from 'next/link';
import { ArrowLeft, Play } from 'lucide-react';

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;

  const { data: category, isLoading, error } = useCategoryBySlug(slug);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center py-12">
          <div className="border-primary-500 h-12 w-12 animate-spin rounded-full border-b-2" />
        </div>
      </div>
    );
  }

  if (error || !category) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="rounded-lg border border-red-900 bg-red-900/20 p-8 text-center">
          <h2 className="mb-2 text-2xl font-bold text-red-400">Categoría no encontrada</h2>
          <p className="mb-4 text-gray-400">La categoría "{slug}" no existe o no está disponible.</p>
          <Link
            href="/videos/categoria"
            className="text-primary-400 hover:text-primary-300 inline-flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Ver todas las categorías
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <header className="mb-8">
        <Link
          href="/videos/categoria"
          className="text-primary-400 hover:text-primary-300 mb-4 inline-flex items-center gap-2 text-sm transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Todas las categorías
        </Link>
        
        <div className="flex items-start justify-between">
          <div>
            <h1 className="mb-2 text-4xl font-bold text-white">{category.name}</h1>
            {category.description && (
              <p className="text-lg text-gray-400">{category.description}</p>
            )}
          </div>
          
          {category.videoCount !== undefined && (
            <div className="rounded-lg bg-gray-800 px-4 py-2">
              <div className="flex items-center gap-2">
                <Play className="h-5 w-5 text-primary-400" />
                <span className="text-2xl font-bold text-white">{category.videoCount}</span>
                <span className="text-sm text-gray-400">videos</span>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Videos Grid */}
      <section>
        <h2 className="mb-4 text-xl font-semibold text-white">Videos en esta categoría</h2>
        
        {/* TODO: Implementar VideoGrid con datos reales */}
        <div className="rounded-lg border border-gray-800 bg-gray-900/50 p-8 text-center">
          <p className="text-gray-400">
            Videos de la categoría <span className="font-semibold text-white">{category.name}</span>
          </p>
          <p className="mt-2 text-sm text-gray-500">
            La integración con el sistema de videos está pendiente
          </p>
        </div>
      </section>

      {/* Category Stats */}
      {category.videoCount !== undefined && (
        <section className="mt-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-lg bg-gray-800 p-4">
              <p className="mb-1 text-sm text-gray-400">Total de Videos</p>
              <p className="text-2xl font-bold text-white">{category.videoCount}</p>
            </div>
            <div className="rounded-lg bg-gray-800 p-4">
              <p className="mb-1 text-sm text-gray-400">Estado</p>
              <p className="text-2xl font-bold text-green-400">
                {category.isActive ? 'Activa' : 'Inactiva'}
              </p>
            </div>
            <div className="rounded-lg bg-gray-800 p-4">
              <p className="mb-1 text-sm text-gray-400">Slug</p>
              <p className="font-mono text-lg text-white">{category.slug}</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
