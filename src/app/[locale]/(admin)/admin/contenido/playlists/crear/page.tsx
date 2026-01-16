'use client';

import { ArrowLeft, Plus, Loader2, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useCallback } from 'react';
import { useCreatePlaylist } from '@/hooks/usePlaylist';
import { PlaylistVisibility, type ICreatePlaylistDto } from '@/types/playlist.types';

export default function CrearPlaylistPage() {
  const router = useRouter();
  const createMutation = useCreatePlaylist();

  const [formData, setFormData] = useState<ICreatePlaylistDto>({
    name: '',
    description: '',
    visibility: PlaylistVisibility.PUBLIC,
    thumbnailUrl: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ICreatePlaylistDto, string>>>({});

  const validateForm = useCallback(() => {
    const newErrors: typeof errors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    } else if (formData.name.length < 3) {
      newErrors.name = 'El nombre debe tener al menos 3 caracteres';
    } else if (formData.name.length > 100) {
      newErrors.name = 'El nombre no puede exceder 100 caracteres';
    }

    if (formData.description && formData.description.length > 500) {
      newErrors.description = 'La descripción no puede exceder 500 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      const playlist = await createMutation.mutateAsync({
        ...formData,
        name: formData.name.trim(),
        description: formData.description?.trim() || undefined,
        thumbnailUrl: formData.thumbnailUrl?.trim() || undefined,
      });
      router.push(`/admin/contenido/playlists/${playlist.id}`);
    } catch (error) {
      console.error('Error creating playlist:', error);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/contenido/playlists"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white">Nueva Playlist</h1>
          <p className="mt-1 text-zinc-400">Crea una lista de reproducción</p>
        </div>
      </div>

      {createMutation.isError && (
        <div className="rounded-lg border border-red-500/50 bg-red-500/10 p-4">
          <div className="flex items-center gap-2 text-red-400">
            <AlertCircle className="h-5 w-5" />
            <span>Error al crear la playlist. Por favor intenta de nuevo.</span>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Información de la Playlist</h2>
        <div className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-2">
              Nombre *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ej: Tutoriales de JavaScript"
              className={`w-full rounded-lg border bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 ${
                errors.name
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-zinc-700 focus:border-purple-500 focus:ring-purple-500/20'
              }`}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-400">{errors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-zinc-300 mb-2">
              Descripción
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              value={formData.description || ''}
              onChange={handleChange}
              placeholder="Descripción de la playlist..."
              className={`w-full rounded-lg border bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 ${
                errors.description
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-zinc-700 focus:border-purple-500 focus:ring-purple-500/20'
              }`}
            />
            <div className="mt-1 flex justify-between text-xs">
              {errors.description ? (
                <p className="text-red-400">{errors.description}</p>
              ) : (
                <span />
              )}
              <span className={formData.description && formData.description.length > 450 ? 'text-yellow-400' : 'text-zinc-500'}>
                {formData.description?.length || 0}/500
              </span>
            </div>
          </div>

          <div>
            <label htmlFor="thumbnailUrl" className="block text-sm font-medium text-zinc-300 mb-2">
              URL de Miniatura
            </label>
            <input
              id="thumbnailUrl"
              name="thumbnailUrl"
              type="url"
              value={formData.thumbnailUrl || ''}
              onChange={handleChange}
              placeholder="https://ejemplo.com/imagen.jpg"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
            <p className="mt-1 text-xs text-zinc-500">URL de la imagen para la miniatura de la playlist</p>
          </div>

          <div>
            <label htmlFor="visibility" className="block text-sm font-medium text-zinc-300 mb-2">
              Visibilidad
            </label>
            <select
              id="visibility"
              name="visibility"
              value={formData.visibility}
              onChange={handleChange}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              <option value={PlaylistVisibility.PUBLIC}>Pública - Visible para todos</option>
              <option value={PlaylistVisibility.UNLISTED}>No listada - Solo con enlace directo</option>
              <option value={PlaylistVisibility.PRIVATE}>Privada - Solo tú puedes verla</option>
            </select>
          </div>

          <div className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
            <div className="flex items-center gap-3">
              <div
                className={`h-3 w-3 rounded-full ${
                  formData.visibility === PlaylistVisibility.PUBLIC
                    ? 'bg-green-500'
                    : formData.visibility === PlaylistVisibility.UNLISTED
                    ? 'bg-yellow-500'
                    : 'bg-zinc-500'
                }`}
              />
              <div>
                <p className="font-medium text-white">
                  {formData.visibility === PlaylistVisibility.PUBLIC && 'La playlist será visible públicamente'}
                  {formData.visibility === PlaylistVisibility.UNLISTED && 'Solo accesible con el enlace directo'}
                  {formData.visibility === PlaylistVisibility.PRIVATE && 'Solo tú podrás ver esta playlist'}
                </p>
                <p className="text-sm text-zinc-400">
                  {formData.visibility === PlaylistVisibility.PUBLIC && 'Aparecerá en búsquedas y tu perfil público'}
                  {formData.visibility === PlaylistVisibility.UNLISTED && 'No aparecerá en búsquedas ni en tu perfil'}
                  {formData.visibility === PlaylistVisibility.PRIVATE && 'Requiere iniciar sesión para acceder'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-4 text-xl font-bold text-white">Videos</h2>
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-zinc-400">No hay videos aún</p>
          <p className="mt-1 text-sm text-zinc-500">Podrás agregar videos después de crear la playlist</p>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Link
          href="/admin/contenido/playlists"
          className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
        >
          Cancelar
        </Link>
        <button
          type="submit"
          disabled={createMutation.isPending}
          className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {createMutation.isPending ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Creando...
            </>
          ) : (
            <>
              <Plus className="h-5 w-5" />
              Crear Playlist
            </>
          )}
        </button>
      </div>
    </form>
  );
}
