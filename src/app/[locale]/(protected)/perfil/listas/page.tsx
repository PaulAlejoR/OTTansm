'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ListasPage() {
  const router = useRouter();
  const listas = [
    {
      id: '1',
      nombre: 'Ver más tarde',
      descripcion: 'Contenido que quiero ver próximamente',
      itemCount: 12,
      isPublic: false,
      thumbnail: '⏰',
      color: 'from-purple-600 to-blue-600',
    },
    {
      id: '2',
      nombre: 'Películas de acción',
      descripcion: 'Las mejores películas de acción',
      itemCount: 28,
      isPublic: true,
      thumbnail: '💥',
      color: 'from-red-600 to-orange-600',
    },
    {
      id: '3',
      nombre: 'Series para maratonear',
      descripcion: 'Series perfectas para ver en un fin de semana',
      itemCount: 8,
      isPublic: true,
      thumbnail: '📺',
      color: 'from-pink-600 to-purple-600',
    },
    {
      id: '4',
      nombre: 'Documentales',
      descripcion: 'Documentales educativos e interesantes',
      itemCount: 15,
      isPublic: false,
      thumbnail: '🎬',
      color: 'from-green-600 to-teal-600',
    },
    {
      id: '5',
      nombre: 'Clásicos del cine',
      descripcion: 'Películas clásicas que nunca pasan de moda',
      itemCount: 22,
      isPublic: true,
      thumbnail: '🎭',
      color: 'from-yellow-600 to-amber-600',
    },
    {
      id: '6',
      nombre: 'Comedia',
      descripcion: 'Para reír un rato',
      itemCount: 19,
      isPublic: false,
      thumbnail: '😂',
      color: 'from-cyan-600 to-blue-600',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                  Mis Listas
                </span>
              </h1>
              <p className="text-gray-400">Organiza tu contenido en listas personalizadas</p>
            </div>
            <div className="flex gap-3">
              <Link
                href="/perfil/listas/crear"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-purple-500/50"
              >
                + Nueva Lista
              </Link>
              <Link
                href="/perfil"
                className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
              >
                Volver
              </Link>
            </div>
          </div>
        </div>

        {/* Lists Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listas.map((lista) => (
            <Link
              key={lista.id}
              href={`/perfil/listas/${lista.id}`}
              className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:scale-[1.02]"
            >
              {/* Thumbnail */}
              <div className={`relative h-40 bg-gradient-to-br ${lista.color} flex items-center justify-center text-6xl`}>
                {lista.thumbnail}
                <div className="absolute top-4 right-4 flex gap-2">
                  {lista.isPublic ? (
                    <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                      PÚBLICA
                    </span>
                  ) : (
                    <span className="bg-zinc-900/80 text-white text-xs font-bold px-3 py-1 rounded-full">
                      PRIVADA
                    </span>
                  )}
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="font-bold text-xl text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {lista.nombre}
                </h3>
                <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                  {lista.descripcion}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-purple-400 font-semibold">
                    {lista.itemCount} elementos
                  </span>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      router.push(`/perfil/listas/${lista.id}/editar`);
                    }}
                    className="bg-zinc-800 hover:bg-zinc-700 text-white p-2 rounded-lg transition-all duration-300"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </button>
                </div>
              </div>
            </Link>
          ))}

          {/* Create New List Card */}
          <Link
            href="/perfil/listas/crear"
            className="group bg-zinc-900/30 border-2 border-dashed border-zinc-800 rounded-2xl hover:border-purple-500/50 transition-all duration-300 hover:scale-[1.02] flex items-center justify-center min-h-[300px]"
          >
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-zinc-800 group-hover:bg-purple-600 flex items-center justify-center transition-colors">
                <svg className="w-10 h-10 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <p className="text-lg font-semibold text-gray-400 group-hover:text-purple-400 transition-colors">
                Crear Nueva Lista
              </p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
