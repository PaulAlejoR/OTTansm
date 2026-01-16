'use client';

import { ArrowLeft, Upload, Film, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCreateVideo } from '@/hooks/useVideo';
import { useCategories } from '@/hooks/useCategory';
import { VideoStatus, VideoVisibility } from '@/types/video.types';
import Image from 'next/image';

export default function NuevoVideoPage() {
  const router = useRouter();
  const createVideoMutation = useCreateVideo();
  const { data: categoriesResponse } = useCategories({ isActive: true });
  const categories = categoriesResponse?.data || [];

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    shortDescription: '',
    channelId: '',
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

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [thumbnailPreview, setThumbnailPreview] = useState<string>('');
  const [posterPreview, setPosterPreview] = useState<string>('');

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
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim()) newErrors.title = 'El título es requerido';
    if (!formData.categoryId) newErrors.categoryId = 'La categoría es requerida';
    if (!formData.videoUrl.trim()) newErrors.videoUrl = 'La URL del video es requerida';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent, publishNow: boolean = false) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
      const videoData = {
        title: formData.title,
        description: formData.description,
        shortDescription: formData.shortDescription,
        channelId: formData.channelId || '1',
        categoryId: formData.categoryId,
        url: formData.videoUrl,
        thumbnailUrl: formData.thumbnailUrl,
        visibility: formData.visibility,
        tags: tagsArray,
        language: formData.language,
        ageRestriction: parseInt(formData.ageRestriction.toString()) || 0,
      };

      await createVideoMutation.mutateAsync(videoData);
      router.push('/admin/contenido/videos');
    } catch (error) {
      console.error('Error al crear video:', error);
      alert('Error al crear el video. Por favor intenta de nuevo.');
    }
  };

  return (
    <form onSubmit={e => handleSubmit(e, false)} className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/contenido/videos" className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white">Subir Video</h1>
          <p className="mt-1 text-zinc-400">Agrega un nuevo video a tu plataforma</p>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-4 text-xl font-bold text-white">URL del Video</h2>
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">URL del Video *</label>
          <input type="url" name="videoUrl" value={formData.videoUrl} onChange={handleInputChange} placeholder="https://www.youtube.com/watch?v=..." className={`w-full rounded-lg border ${errors.videoUrl ? 'border-red-500' : 'border-zinc-700'} bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none`} />
          {errors.videoUrl && <p className="mt-1 text-sm text-red-400">{errors.videoUrl}</p>}
        </div>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Información del Video</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Título *</label>
            <input type="text" name="title" value={formData.title} onChange={handleInputChange} placeholder="Ej: Tutorial completo de React" className={`w-full rounded-lg border ${errors.title ? 'border-red-500' : 'border-zinc-700'} bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none`} />
            {errors.title && <p className="mt-1 text-sm text-red-400">{errors.title}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Descripción Corta</label>
            <input type="text" name="shortDescription" value={formData.shortDescription} onChange={handleInputChange} maxLength={150} placeholder="Breve resumen..." className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Descripción Completa</label>
            <textarea name="description" value={formData.description} onChange={handleInputChange} rows={5} placeholder="Describe tu video..." className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none" />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Categoría *</label>
              <select name="categoryId" value={formData.categoryId} onChange={handleInputChange} className={`w-full rounded-lg border ${errors.categoryId ? 'border-red-500' : 'border-zinc-700'} bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none`}>
                <option value="">Seleccionar...</option>
                {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
              </select>
              {errors.categoryId && <p className="mt-1 text-sm text-red-400">{errors.categoryId}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Idioma</label>
              <select name="language" value={formData.language} onChange={handleInputChange} className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none">
                <option value="es">Español</option>
                <option value="en">Inglés</option>
                <option value="pt">Portugués</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Clasificación</label>
              <select name="ageRestriction" value={formData.ageRestriction} onChange={handleInputChange} className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none">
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
            <input type="number" name="duration" value={formData.duration} onChange={handleInputChange} min={0} className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Tags (separados por comas)</label>
            <input type="text" value={formData.tags} onChange={e => setFormData(prev => ({ ...prev, tags: e.target.value }))} placeholder="react, tutorial, javascript" className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">URL Miniatura</label>
              <input type="url" value={formData.thumbnailUrl} onChange={handleThumbnailUrlChange} placeholder="https://..." className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none" />
              {thumbnailPreview && <div className="mt-2 relative aspect-video rounded-lg overflow-hidden bg-zinc-800"><Image src={thumbnailPreview} alt="Thumbnail" fill className="object-cover" /></div>}
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">URL Poster</label>
              <input type="url" value={formData.posterUrl} onChange={handlePosterUrlChange} placeholder="https://..." className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none" />
              {posterPreview && <div className="mt-2 relative aspect-video rounded-lg overflow-hidden bg-zinc-800"><Image src={posterPreview} alt="Poster" fill className="object-cover" /></div>}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Estado</label>
              <select name="status" value={formData.status} onChange={handleInputChange} className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none">
                <option value={VideoStatus.DRAFT}>Borrador</option>
                <option value={VideoStatus.PUBLISHED}>Publicado</option>
                <option value={VideoStatus.SCHEDULED}>Programado</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Visibilidad</label>
              <select name="visibility" value={formData.visibility} onChange={handleInputChange} className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none">
                <option value={VideoVisibility.PUBLIC}>Público</option>
                <option value={VideoVisibility.PRIVATE}>Privado</option>
                <option value={VideoVisibility.UNLISTED}>No listado</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Link href="/admin/contenido/videos" className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700">Cancelar</Link>
        <button type="submit" disabled={createVideoMutation.isPending} className="flex items-center gap-2 rounded-lg border border-purple-600 px-6 py-2 font-semibold text-purple-400 transition-colors hover:bg-purple-600/10 disabled:opacity-50">
          {createVideoMutation.isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Film className="h-5 w-5" />}
          Guardar Borrador
        </button>
        <button type="button" onClick={e => handleSubmit(e, true)} disabled={createVideoMutation.isPending} className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500 disabled:opacity-50">
          {createVideoMutation.isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Upload className="h-5 w-5" />}
          Publicar Ahora
        </button>
      </div>
    </form>
  );
}
