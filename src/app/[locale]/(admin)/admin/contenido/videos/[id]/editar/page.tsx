'use client';

import { ArrowLeft, Save, Trash2, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { use, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useVideo, useUpdateVideo, useDeleteVideo } from '@/hooks/useVideo';
import { useCategories } from '@/hooks/useCategory';
import { VideoStatus, VideoVisibility } from '@/types/video.types';
import Image from 'next/image';

export default function EditarVideoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  
  const { data: videoData, isLoading } = useVideo(id);
  const { data: categoriesResponse } = useCategories({ isActive: true });
  const updateVideoMutation = useUpdateVideo();
  const deleteVideoMutation = useDeleteVideo();
  
  const video = videoData;
  const categories = categoriesResponse?.data || [];
  
  console.log('📂 Categorías disponibles:', categories);
  console.log('📹 Datos del video:', videoData);
  console.log('🎬 Video procesado:', video);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    shortDescription: '',
    categoryId: '',
    language: 'es',
    tags: '',
    ageRestriction: 0,
    status: VideoStatus.DRAFT,
    visibility: VideoVisibility.PUBLIC,
    videoUrl: '',
    thumbnailUrl: '',
    posterUrl: '',
    duration: 0,
  });

  const [thumbnailPreview, setThumbnailPreview] = useState<string>('');
  const [posterPreview, setPosterPreview] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (video) {
      console.log('📹 Video cargado para edición:', video);
      console.log('🔑 Category ID del video:', video.categoryId);
      
      setFormData({
        title: video.title || '',
        description: video.description || '',
        shortDescription: video.shortDescription || '',
        categoryId: video.categoryId || '',
        language: video.language || 'es',
        tags: video.tags?.join(', ') || '',
        ageRestriction: video.ageRestriction || 0,
        status: video.status || VideoStatus.DRAFT,
        visibility: video.visibility || VideoVisibility.PUBLIC,
        videoUrl: video.url || '',
        thumbnailUrl: video.thumbnailUrl || '',
        posterUrl: video.posterUrl || '',
        duration: video.duration || 0,
      });
      setThumbnailPreview(video.thumbnailUrl || '');
      setPosterPreview(video.posterUrl || '');
      
      console.log('📝 FormData inicial establecido');
    }
  }, [video]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleThumbnailUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setFormData(prev => ({ ...prev, thumbnailUrl: url }));
    setThumbnailPreview(url);
  };

  const handlePosterUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setFormData(prev => ({ ...prev, posterUrl: url }));
    setPosterPreview(url);
  };

  const validateForm = (): boolean => {
    console.log('✅ Validando formulario con datos:', formData);
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim()) newErrors.title = 'El título es requerido';
    if (!formData.categoryId) newErrors.categoryId = 'La categoría es requerida';
    setErrors(newErrors);
    const isValid = Object.keys(newErrors).length === 0;
    console.log('📊 Validación:', isValid ? '✅ Exitosa' : '❌ Fallida', newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('🚀 Iniciando submit del formulario');
    
    if (!validateForm()) return;

    try {
      const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
      const updateData = {
        title: formData.title,
        description: formData.description,
        shortDescription: formData.shortDescription,
        categoryId: formData.categoryId,
        thumbnailUrl: formData.thumbnailUrl,
        status: formData.status,
        visibility: formData.visibility,
        tags: tagsArray,
        language: formData.language,
        ageRestriction: parseInt(formData.ageRestriction.toString()) || 0,
      };

      console.log('📤 Datos a enviar para actualización:', updateData);
      console.log('🆔 Video ID:', id);
      
      await updateVideoMutation.mutateAsync({ id, data: updateData });
      console.log('✅ Video actualizado exitosamente');
      router.push('/admin/contenido/videos');
    } catch (error) {
      console.error('❌ Error al actualizar video:', error);
      alert('Error al actualizar el video. Por favor intenta de nuevo.');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`¿Estás seguro de eliminar "${video?.title}"? Esta acción no se puede deshacer.`)) {
      return;
    }

    try {
      await deleteVideoMutation.mutateAsync({ id });
      router.push('/admin/contenido/videos');
    } catch (error) {
      console.error('Error al eliminar video:', error);
      alert('Error al eliminar el video. Por favor intenta de nuevo.');
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
      </div>
    );
  }

  if (!video) {
    return (
      <div className="flex h-96 flex-col items-center justify-center">
        <p className="text-lg text-zinc-400">Video no encontrado</p>
        <Link href="/admin/contenido/videos" className="mt-4 text-purple-400 hover:text-purple-300">
          Volver a videos
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/contenido/videos"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white">Editar Video</h1>
          <p className="mt-1 text-zinc-400">{video.title}</p>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-4 text-xl font-bold text-white">URL del Video</h2>
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">URL del Video</label>
          <input
            type="url"
            name="videoUrl"
            value={formData.videoUrl}
            readOnly
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-zinc-400 cursor-not-allowed"
          />
          <p className="mt-1 text-sm text-zinc-500">La URL del video no se puede modificar después de la creación</p>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Información del Video</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Título *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Ej: Tutorial completo de React"
              className={`w-full rounded-lg border ${errors.title ? 'border-red-500' : 'border-zinc-700'} bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none`}
            />
            {errors.title && <p className="mt-1 text-sm text-red-400">{errors.title}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Descripción Corta</label>
            <input
              type="text"
              name="shortDescription"
              value={formData.shortDescription}
              onChange={handleInputChange}
              maxLength={150}
              placeholder="Breve resumen..."
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Descripción Completa</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={5}
              placeholder="Describe tu video..."
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Categoría *</label>
              <select
                name="categoryId"
                value={formData.categoryId}
                onChange={handleInputChange}
                className={`w-full rounded-lg border ${errors.categoryId ? 'border-red-500' : 'border-zinc-700'} bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none`}
              >
                <option value="">Seleccionar...</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {errors.categoryId && <p className="mt-1 text-sm text-red-400">{errors.categoryId}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Idioma</label>
              <select
                name="language"
                value={formData.language}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
              >
                <option value="es">Español</option>
                <option value="en">Inglés</option>
                <option value="pt">Portugués</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Clasificación</label>
              <select
                name="ageRestriction"
                value={formData.ageRestriction}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
              >
                <option value={0}>Todos</option>
                <option value={7}>+7</option>
                <option value={12}>+12</option>
                <option value={16}>+16</option>
                <option value={18}>+18</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Duración (segundos)</label>
            <input
              type="number"
              name="duration"
              value={formData.duration}
              readOnly
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-zinc-400 cursor-not-allowed"
            />
            <p className="mt-1 text-sm text-zinc-500">La duración se calcula automáticamente del video</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Tags (separados por comas)</label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleInputChange}
              placeholder="react, tutorial, javascript"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">URL Miniatura</label>
              <input
                type="url"
                name="thumbnailUrl"
                value={formData.thumbnailUrl}
                onChange={handleThumbnailUrlChange}
                placeholder="https://..."
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none"
              />
              {thumbnailPreview && (
                <div className="mt-2 relative aspect-video rounded-lg overflow-hidden bg-zinc-800">
                  <Image src={thumbnailPreview} alt="Thumbnail" fill className="object-cover" />
                </div>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">URL Poster</label>
              <input
                type="url"
                name="posterUrl"
                value={formData.posterUrl}
                readOnly
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-zinc-400 cursor-not-allowed"
              />
              <p className="mt-1 text-sm text-zinc-500">El poster no se puede modificar en la edición</p>
              {posterPreview && (
                <div className="mt-2 relative aspect-video rounded-lg overflow-hidden bg-zinc-800">
                  <Image src={posterPreview} alt="Poster" fill className="object-cover" />
                </div>
              )}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Estado</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
              >
                <option value={VideoStatus.DRAFT}>Borrador</option>
                <option value={VideoStatus.PUBLISHED}>Publicado</option>
                <option value={VideoStatus.SCHEDULED}>Programado</option>
                <option value={VideoStatus.UNLISTED}>No listado</option>
                <option value={VideoStatus.PRIVATE}>Privado</option>
                <option value={VideoStatus.ARCHIVED}>Archivado</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Visibilidad</label>
              <select
                name="visibility"
                value={formData.visibility}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
              >
                <option value={VideoVisibility.PUBLIC}>Público</option>
                <option value={VideoVisibility.PRIVATE}>Privado</option>
                <option value={VideoVisibility.UNLISTED}>No listado</option>
                <option value={VideoVisibility.SUBSCRIBERS_ONLY}>Solo suscriptores</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleteVideoMutation.isPending}
          className="flex items-center gap-2 rounded-lg border border-red-700 bg-red-600/20 px-6 py-2 font-medium text-red-400 transition-colors hover:bg-red-600/30 disabled:opacity-50"
        >
          {deleteVideoMutation.isPending ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Trash2 className="h-5 w-5" />
          )}
          Eliminar Video
        </button>
        <div className="flex gap-3">
          <Link
            href="/admin/contenido/videos"
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={updateVideoMutation.isPending}
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500 disabled:opacity-50"
          >
            {updateVideoMutation.isPending ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Save className="h-5 w-5" />
            )}
            Guardar Cambios
          </button>
        </div>
      </div>
    </form>
  );
}
