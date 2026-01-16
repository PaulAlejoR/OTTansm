'use client';

import { ArrowLeft, Save, Trash2, Loader2, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { useStream, useUpdateStream, useDeleteStream } from '@/hooks/useStream';
import { StreamQuality } from '@/types/stream.types';

export default function EditarStreamPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  
  const { data: stream, isLoading, error } = useStream(id);
  const updateStreamMutation = useUpdateStream();
  const deleteStreamMutation = useDeleteStream();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    categoryId: '',
    language: 'es',
    streamQuality: StreamQuality.P1080,
    isAdult: false,
    allowComments: true,
    allowReactions: true,
    tags: [] as string[],
    tagsInput: '',
    scheduledStartAt: '',
  });

  // Populate form when stream data loads
  useEffect(() => {
    if (stream) {
      setFormData({
        title: stream.title,
        description: stream.description || '',
        categoryId: stream.categoryId || '',
        language: stream.language,
        streamQuality: stream.streamQuality,
        isAdult: stream.isAdult,
        allowComments: stream.allowComments,
        allowReactions: stream.allowReactions,
        tags: stream.tags || [],
        tagsInput: '',
        scheduledStartAt: stream.scheduledStartAt || '',
      });
    }
  }, [stream]);

  const handleAddTag = () => {
    if (formData.tagsInput.trim() && !formData.tags.includes(formData.tagsInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, prev.tagsInput.trim()],
        tagsInput: '',
      }));
    }
  };

  const handleRemoveTag = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag),
    }));
  };

  const handleSubmit = async () => {
    if (!formData.title) return;

    try {
      await updateStreamMutation.mutateAsync({
        streamId: id,
        data: {
          title: formData.title,
          description: formData.description || undefined,
          categoryId: formData.categoryId || undefined,
          language: formData.language,
          streamQuality: formData.streamQuality,
          isAdult: formData.isAdult,
          allowComments: formData.allowComments,
          allowReactions: formData.allowReactions,
          tags: formData.tags.length > 0 ? formData.tags : undefined,
          scheduledStartAt: formData.scheduledStartAt || undefined,
        },
      });
      router.push(`/admin/contenido/streams/${id}`);
    } catch (error) {
      console.error('Error updating stream:', error);
    }
  };

  const handleDelete = async () => {
    if (!confirm('¿Estás seguro de que quieres eliminar este stream? Esta acción no se puede deshacer.')) return;

    try {
      await deleteStreamMutation.mutateAsync(id);
      router.push('/admin/contenido/streams');
    } catch (error) {
      console.error('Error deleting stream:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
      </div>
    );
  }

  if (error || !stream) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <AlertCircle className="h-12 w-12 text-red-400 mb-4" />
        <p className="text-zinc-400">Error al cargar el stream</p>
        <Link href="/admin/contenido/streams" className="mt-4 text-purple-400 hover:underline">
          Volver a streams
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href={`/admin/contenido/streams/${id}`}
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white">Editar Stream</h1>
          <p className="mt-1 text-zinc-400">ID: {id.slice(0, 8)}...</p>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Información del Stream</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Título *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Descripción</label>
            <textarea
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Categoría</label>
              <select 
                value={formData.categoryId}
                onChange={(e) => setFormData(prev => ({ ...prev, categoryId: e.target.value }))}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              >
                <option value="">Seleccionar...</option>
                <option value="gaming">Gaming</option>
                <option value="music">Música</option>
                <option value="education">Educación</option>
                <option value="tech">Tecnología</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Idioma</label>
              <select 
                value={formData.language}
                onChange={(e) => setFormData(prev => ({ ...prev, language: e.target.value }))}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              >
                <option value="es">Español</option>
                <option value="en">Inglés</option>
                <option value="pt">Portugués</option>
              </select>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Calidad del Stream</label>
              <select 
                value={formData.streamQuality}
                onChange={(e) => setFormData(prev => ({ ...prev, streamQuality: e.target.value as StreamQuality }))}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              >
                <option value={StreamQuality.P1080}>1080p</option>
                <option value={StreamQuality.P720}>720p</option>
                <option value={StreamQuality.P480}>480p</option>
                <option value={StreamQuality.TWOK}>2K</option>
                <option value={StreamQuality.FOURK}>4K</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Tags</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Agregar tag..."
                  value={formData.tagsInput}
                  onChange={(e) => setFormData(prev => ({ ...prev, tagsInput: e.target.value }))}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                  className="flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700"
                >
                  +
                </button>
              </div>
              {formData.tags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {formData.tags.map(tag => (
                    <span key={tag} className="flex items-center gap-1 rounded-full bg-purple-500/20 px-3 py-1 text-sm text-purple-400">
                      {tag}
                      <button onClick={() => handleRemoveTag(tag)} className="ml-1 hover:text-white">&times;</button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Opciones adicionales */}
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-3">
              <span className="text-sm text-zinc-300">Contenido Adulto</span>
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, isAdult: !prev.isAdult }))}
                className={`relative inline-flex h-6 w-11 items-center rounded-full ${formData.isAdult ? 'bg-red-600' : 'bg-zinc-700'}`}
              >
                <span className={`inline-block h-4 w-4 rounded-full bg-white transition ${formData.isAdult ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-3">
              <span className="text-sm text-zinc-300">Comentarios</span>
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, allowComments: !prev.allowComments }))}
                className={`relative inline-flex h-6 w-11 items-center rounded-full ${formData.allowComments ? 'bg-purple-600' : 'bg-zinc-700'}`}
              >
                <span className={`inline-block h-4 w-4 rounded-full bg-white transition ${formData.allowComments ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-3">
              <span className="text-sm text-zinc-300">Reacciones</span>
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, allowReactions: !prev.allowReactions }))}
                className={`relative inline-flex h-6 w-11 items-center rounded-full ${formData.allowReactions ? 'bg-purple-600' : 'bg-zinc-700'}`}
              >
                <span className={`inline-block h-4 w-4 rounded-full bg-white transition ${formData.allowReactions ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Miniatura</label>
            <input
              type="file"
              accept="image/*"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white file:mr-4 file:rounded file:border-0 file:bg-purple-600 file:px-4 file:py-1 file:text-sm file:text-white hover:file:bg-purple-500"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button 
          onClick={handleDelete}
          disabled={deleteStreamMutation.isPending}
          className="flex items-center gap-2 rounded-lg border border-red-700 bg-red-600/20 px-6 py-2 font-medium text-red-400 transition-colors hover:bg-red-600/30 disabled:opacity-50"
        >
          {deleteStreamMutation.isPending ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Trash2 className="h-5 w-5" />
          )}
          Eliminar Stream
        </button>
        <div className="flex gap-3">
          <Link
            href={`/admin/contenido/streams/${id}`}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
          >
            Cancelar
          </Link>
          <button 
            onClick={handleSubmit}
            disabled={updateStreamMutation.isPending || !formData.title}
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500 disabled:opacity-50"
          >
            {updateStreamMutation.isPending ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Save className="h-5 w-5" />
            )}
            Guardar Cambios
          </button>
        </div>
      </div>
    </div>
  );
}
