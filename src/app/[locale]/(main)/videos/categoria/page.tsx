'use client';

import Link from 'next/link';
import { Film, TrendingUp, ChevronRight, Sparkles, Loader2 } from 'lucide-react';
import Footer from '@/components/layout/Footer';
import { useCategories } from '@/hooks/useCategory';
import { CategoryGrid } from '@/components/category/CategoryGrid';

export default function CategoriasPage() {
  const {
    data: response,
    isLoading,
    error,
  } = useCategories({
    isActive: true,
  });

  const categories = response?.data || [];
  const totalVideos = categories.reduce((sum, cat) => sum + (cat.videoCount || 0), 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pt-20 pb-12">
        <div className="from-primary-600/20 absolute inset-0 bg-gradient-to-r to-purple-600/20 blur-3xl" />

        <div className="relative container mx-auto max-w-7xl">
          <div className="space-y-6 text-center">
            <div className="bg-primary-500/10 border-primary-500/20 inline-flex items-center gap-2 rounded-full border px-4 py-2">
              <Sparkles className="text-primary-400 h-4 w-4" />
              <span className="text-primary-300 text-sm">Explora por Categoria</span>
            </div>

            <h1 className="bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-5xl font-bold text-transparent md:text-6xl">
              Todas las Categorias
            </h1>

            <p className="mx-auto max-w-2xl text-xl text-gray-400">
              Descubre contenido organizado por temas. Encuentra exactamente lo que buscas.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      {categories.length > 0 && (
        <section className="border-y border-gray-800 bg-gray-900/50 backdrop-blur-sm">
          <div className="container mx-auto max-w-7xl px-4 py-6">
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
              <div className="flex items-center gap-3">
                <Film className="text-primary-400 h-5 w-5" />
                <div>
                  <p className="text-2xl font-bold text-white">{categories.length}</p>
                  <p className="text-sm text-gray-400">Categorias</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <TrendingUp className="h-5 w-5 text-green-400" />
                <div>
                  <p className="text-2xl font-bold text-white">{totalVideos}</p>
                  <p className="text-sm text-gray-400">Videos Totales</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Categories Grid */}
      <section className="container mx-auto max-w-7xl px-4 py-12">
        {error && (
          <div className="py-12 text-center">
            <p className="mb-4 text-red-400">Error al cargar las categorias</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-primary-600 hover:bg-primary-700 rounded-lg px-4 py-2 transition-colors"
            >
              Reintentar
            </button>
          </div>
        )}

        {isLoading && (
          <div className="py-12 text-center">
            <Loader2 className="text-primary-600 mx-auto mb-4 h-8 w-8 animate-spin" />
            <p className="text-gray-400">Cargando categorias...</p>
          </div>
        )}

        {categories.length > 0 && (
          <CategoryGrid categories={categories} variant="featured" columns={3} />
        )}

        {!isLoading && !error && categories.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-gray-400">No hay categorias disponibles</p>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="container mx-auto max-w-7xl px-4 py-16">
        <div className="from-primary-600/10 border-primary-500/20 rounded-2xl border bg-gradient-to-r to-purple-600/10 p-8 text-center md:p-12">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            No encuentras lo que buscas?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-gray-400">
            Explora nuestro catalogo completo o usa la busqueda para encontrar contenido especifico
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/videos"
              className="bg-primary-600 hover:bg-primary-700 inline-flex items-center gap-2 rounded-lg px-6 py-3 text-white transition-colors"
            >
              Ver Todo el Catalogo
              <ChevronRight className="h-4 w-4" />
            </Link>
            <Link
              href="/buscar"
              className="rounded-lg bg-gray-800 px-6 py-3 text-white transition-colors hover:bg-gray-700"
            >
              Buscar Contenido
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
