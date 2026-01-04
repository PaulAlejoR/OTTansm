'use client';

import Link from 'next/link';
import { use, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function EditarListaPageProxy({
  params,
}: {
  params: Promise<{ locale: string; listaId: string }>;
}) {
  const resolvedParams = use(params);
  return <EditarListaPage listaId={resolvedParams.listaId} />;
}

function EditarListaPage({ listaId }: { listaId: string }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nombre: 'Ver más tarde',
    descripcion: 'Contenido que quiero ver próximamente',
    isPublic: false,
    color: 'from-purple-600 to-blue-600',
    icon: '⏰',
  });

  const colors = [
    { id: '1', gradient: 'from-purple-600 to-blue-600', name: 'Púrpura-Azul' },
    { id: '2', gradient: 'from-pink-600 to-purple-600', name: 'Rosa-Púrpura' },
    { id: '3', gradient: 'from-red-600 to-orange-600', name: 'Rojo-Naranja' },
    { id: '4', gradient: 'from-green-600 to-teal-600', name: 'Verde-Teal' },
    { id: '5', gradient: 'from-blue-600 to-cyan-600', name: 'Azul-Cian' },
    { id: '6', gradient: 'from-yellow-600 to-amber-600', name: 'Amarillo-Ámbar' },
    { id: '7', gradient: 'from-indigo-600 to-purple-600', name: 'Índigo-Púrpura' },
    { id: '8', gradient: 'from-rose-600 to-pink-600', name: 'Rosa-Pink' },
  ];

  const icons = ['⏰', '⭐', '❤️', '🎬', '📺', '🎭', '🎪', '🎨', '🎮', '⚽', '🎵', '📚', '🌟', '💎', '🔥', '⚡'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/perfil/listas/${listaId}`);
  };

  const handleDelete = () => {
    if (confirm('¿Estás seguro de que quieres eliminar esta lista?')) {
      router.push('/perfil/listas');
    }
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-4xl font-bold">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                Editar Lista
              </span>
            </h1>
            <Link
              href={`/perfil/listas/${listaId}`}
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
            >
              Volver
            </Link>
          </div>
          <p className="text-gray-400">Personaliza tu lista de contenido</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Preview */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
            <h2 className="text-2xl font-bold mb-4 text-white">Vista Previa</h2>
            <div className={`relative h-48 rounded-2xl bg-gradient-to-br ${formData.color} flex items-center justify-center text-7xl overflow-hidden`}>
              {formData.icon}
              {formData.isPublic && (
                <span className="absolute top-4 right-4 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  PÚBLICA
                </span>
              )}
            </div>
            <div className="mt-4">
              <h3 className="font-bold text-xl text-white">
                {formData.nombre || 'Nombre de la lista'}
              </h3>
              <p className="text-sm text-gray-400 mt-1">
                {formData.descripcion || 'Descripción de la lista'}
              </p>
            </div>
          </div>

          {/* Basic Info */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
            <h2 className="text-2xl font-bold mb-6 text-white">Información Básica</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-400 mb-2">
                  Nombre de la Lista *
                </label>
                <input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  placeholder="Ej: Películas de acción"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:border-purple-500 focus:outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-400 mb-2">
                  Descripción
                </label>
                <textarea
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  placeholder="Describe el contenido de esta lista..."
                  rows={3}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:border-purple-500 focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isPublic"
                  checked={formData.isPublic}
                  onChange={(e) => setFormData({ ...formData, isPublic: e.target.checked })}
                  className="w-5 h-5 rounded bg-zinc-800 border-zinc-700 text-purple-600 focus:ring-purple-500"
                />
                <label htmlFor="isPublic" className="text-white font-semibold cursor-pointer">
                  Hacer esta lista pública
                  <span className="block text-sm text-gray-400 font-normal">
                    Otros usuarios podrán ver y seguir esta lista
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Icon Selection */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
            <h2 className="text-2xl font-bold mb-6 text-white">Icono</h2>
            <div className="grid grid-cols-8 gap-3">
              {icons.map((icon) => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => setFormData({ ...formData, icon })}
                  className={`w-14 h-14 rounded-xl text-3xl transition-all duration-300 hover:scale-110 ${
                    formData.icon === icon
                      ? 'bg-purple-600 shadow-lg shadow-purple-500/50'
                      : 'bg-zinc-800 hover:bg-zinc-700'
                  }`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
            <h2 className="text-2xl font-bold mb-6 text-white">Color</h2>
            <div className="grid grid-cols-4 gap-4">
              {colors.map((color) => (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, color: color.gradient })}
                  className={`relative h-20 rounded-xl bg-gradient-to-br ${color.gradient} transition-all duration-300 hover:scale-105 ${
                    formData.color === color.gradient
                      ? 'ring-4 ring-purple-500 ring-offset-2 ring-offset-black'
                      : ''
                  }`}
                >
                  {formData.color === color.gradient && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 mb-4">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-purple-500/50"
            >
              Guardar Cambios
            </button>
            <Link
              href={`/perfil/listas/${listaId}`}
              className="flex-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white py-4 rounded-xl font-bold text-lg text-center transition-all duration-300 hover:scale-105"
            >
              Cancelar
            </Link>
          </div>

          {/* Delete Button */}
          <button
            type="button"
            onClick={handleDelete}
            className="w-full bg-red-900/50 hover:bg-red-900 border border-red-800 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105"
          >
            Eliminar Lista
          </button>
        </form>
      </div>
    </div>
  );
}
