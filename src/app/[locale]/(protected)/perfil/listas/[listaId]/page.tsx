'use client';

import Link from 'next/link';
import { use } from 'react';

export default function ListaDetallePageProxy({
  params,
}: {
  params: Promise<{ locale: string; listaId: string }>;
}) {
  const resolvedParams = use(params);
  return <ListaDetallePage listaId={resolvedParams.listaId} />;
}

function ListaDetallePage({ listaId }: { listaId: string }) {
  // Mock data for the list
  const lista = {
    id: listaId,
    nombre: 'Ver más tarde',
    descripcion: 'Contenido que quiero ver próximamente',
    isPublic: false,
    itemCount: 12,
    thumbnail: '⏰',
    color: 'from-purple-600 to-blue-600',
    createdDate: '15 de noviembre de 2024',
  };

  const items = [
    {
      id: '1',
      title: 'El Último Horizonte',
      type: 'Película',
      category: 'Sci-Fi',
      rating: 4.8,
      year: 2024,
      duration: '2h 15m',
      thumbnail: '🎬',
      addedDate: 'Hace 2 días',
    },
    {
      id: '2',
      title: 'Misterio en la Sombra',
      type: 'Serie',
      category: 'Thriller',
      rating: 4.6,
      year: 2024,
      duration: '8 episodios',
      thumbnail: '📺',
      addedDate: 'Hace 3 días',
    },
    {
      id: '3',
      title: 'Documental: Océanos',
      type: 'Documental',
      category: 'Naturaleza',
      rating: 4.9,
      year: 2023,
      duration: '1h 45m',
      thumbnail: '🌊',
      addedDate: 'Hace 5 días',
    },
    {
      id: '4',
      title: 'Aventura en la Selva',
      type: 'Película',
      category: 'Aventura',
      rating: 4.3,
      year: 2024,
      duration: '2h 5m',
      thumbnail: '🌴',
      addedDate: 'Hace 1 semana',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header with list info */}
        <div className="mb-8">
          <div className="flex items-start gap-6 mb-6">
            {/* Thumbnail */}
            <div className={`w-32 h-32 rounded-2xl bg-gradient-to-br ${lista.color} flex items-center justify-center text-6xl flex-shrink-0`}>
              {lista.thumbnail}
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                      {lista.nombre}
                    </h1>
                    {lista.isPublic ? (
                      <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                        PÚBLICA
                      </span>
                    ) : (
                      <span className="bg-zinc-800 text-white text-xs font-bold px-3 py-1 rounded-full">
                        PRIVADA
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 mb-2">{lista.descripcion}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{lista.itemCount} elementos</span>
                    <span>•</span>
                    <span>Creada el {lista.createdDate}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Link
                    href={`/perfil/listas/${listaId}/editar`}
                    className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
                  >
                    Editar
                  </Link>
                  <Link
                    href="/perfil/listas"
                    className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
                  >
                    Volver
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* List Actions */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-3">
            <button className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105">
              Reproducir Todo
            </button>
            <button className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105">
              Compartir Lista
            </button>
          </div>
          <button className="bg-red-900/50 hover:bg-red-900 border border-red-800 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105">
            Eliminar Lista
          </button>
        </div>

        {/* Items Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:scale-[1.02]"
            >
              {/* Thumbnail */}
              <div className="relative h-48 bg-zinc-800 flex items-center justify-center text-6xl">
                {item.thumbnail}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <button className="opacity-0 group-hover:opacity-100 bg-purple-600 hover:bg-purple-500 text-white p-4 rounded-full transition-all duration-300 hover:scale-110">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-white line-clamp-1 flex-1 group-hover:text-purple-400 transition-colors">
                    {item.title}
                  </h3>
                  <button className="text-gray-400 hover:text-red-500 transition-colors ml-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs bg-purple-600/20 text-purple-400 px-2 py-1 rounded-lg font-semibold">
                    {item.type}
                  </span>
                  <span className="text-xs text-gray-400">{item.category}</span>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-400">⭐</span>
                    <span>{item.rating}</span>
                  </div>
                  <span>{item.year}</span>
                  <span>{item.duration}</span>
                </div>

                <p className="text-xs text-gray-500 mt-2">
                  Añadido {item.addedDate}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State (show if no items) */}
        {items.length === 0 && (
          <div className="text-center py-20">
            <div className="text-8xl mb-6">📝</div>
            <h2 className="text-2xl font-bold text-white mb-3">Lista Vacía</h2>
            <p className="text-gray-400 mb-6">
              Comienza a agregar contenido a esta lista
            </p>
            <Link
              href="/explorar"
              className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105 shadow-lg shadow-purple-500/50"
            >
              Explorar Contenido
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
