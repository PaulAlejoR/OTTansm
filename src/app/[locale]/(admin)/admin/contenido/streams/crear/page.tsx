'use client';

import { ArrowLeft, Radio, Key, Copy, Loader2, Check } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCreateStream, useScheduleStream, useGenerateStreamKey } from '@/hooks/useStream';
import { StreamType, StreamQuality } from '@/types/stream.types';

export default function CrearStreamPage() {
  const router = useRouter();
  const [copied, setCopied] = useState<'url' | 'key' | null>(null);
  const [isScheduled, setIsScheduled] = useState(false);
  const [channelId, setChannelId] = useState('');
  
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    categoryId: '',
    language: 'es',
    scheduledDate: '',
    scheduledTime: '',
    streamQuality: StreamQuality.P1080,
    isAdult: false,
    allowComments: true,
    allowReactions: true,
    tags: [] as string[],
    tagsInput: '',
  });

  // Mutations
  const createStreamMutation = useCreateStream();
  const scheduleStreamMutation = useScheduleStream();
  const generateKeyMutation = useGenerateStreamKey();

  // Generate stream key when channel is selected
  const handleGenerateKey = async () => {
    if (!channelId) return;
    await generateKeyMutation.mutateAsync(channelId);
  };

  const streamKey = generateKeyMutation.data;
  const rtmpUrl = 'rtmp://live.gremlins-ott.com/app';

  const handleCopy = async (type: 'url' | 'key', value: string) => {
    await navigator.clipboard.writeText(value);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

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
    if (!formData.title || !channelId) return;

    try {
      if (isScheduled && formData.scheduledDate && formData.scheduledTime) {
        const scheduledStartAt = new Date(`${formData.scheduledDate}T${formData.scheduledTime}`).toISOString();
        await scheduleStreamMutation.mutateAsync({
          channelId,
          title: formData.title,
          description: formData.description || undefined,
          categoryId: formData.categoryId || undefined,
          language: formData.language,
          streamQuality: formData.streamQuality,
          isAdult: formData.isAdult,
          allowComments: formData.allowComments,
          allowReactions: formData.allowReactions,
          tags: formData.tags.length > 0 ? formData.tags : undefined,
          scheduledStartAt,
          notifySubscribers: true,
        });
      } else {
        await createStreamMutation.mutateAsync({
          channelId,
          title: formData.title,
          description: formData.description || undefined,
          categoryId: formData.categoryId || undefined,
          language: formData.language,
          streamQuality: formData.streamQuality,
          isAdult: formData.isAdult,
          allowComments: formData.allowComments,
          allowReactions: formData.allowReactions,
          tags: formData.tags.length > 0 ? formData.tags : undefined,
        });
      }
      router.push('/admin/contenido/streams');
    } catch (error) {
      console.error('Error creating stream:', error);
    }
  };

  const isSubmitting = createStreamMutation.isPending || scheduleStreamMutation.isPending;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/contenido/streams"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white">Nuevo Stream</h1>
          <p className="mt-1 text-zinc-400">Configura tu transmisión en vivo</p>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Información del Stream</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Canal *</label>
            <input
              type="text"
              placeholder="ID del canal"
              value={channelId}
              onChange={(e) => setChannelId(e.target.value)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Título *</label>
            <input
              type="text"
              placeholder="Ej: Gaming Session en Vivo"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Descripción</label>
            <textarea
              rows={4}
              placeholder="Descripción del stream..."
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

          <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
            <div>
              <p className="font-medium text-white">Programar Stream</p>
              <p className="text-sm text-zinc-400">Establecer fecha y hora de inicio</p>
            </div>
            <button
              type="button"
              onClick={() => setIsScheduled(!isScheduled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                isScheduled ? 'bg-purple-600' : 'bg-zinc-700'
              }`}
            >
              <span className={`inline-block h-4 w-4 rounded-full bg-white transition ${
                isScheduled ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>
          {isScheduled && (
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">Fecha</label>
                <input
                  type="date"
                  value={formData.scheduledDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, scheduledDate: e.target.value }))}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">Hora</label>
                <input
                  type="time"
                  value={formData.scheduledTime}
                  onChange={(e) => setFormData(prev => ({ ...prev, scheduledTime: e.target.value }))}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Key className="h-5 w-5 text-purple-400" />
            <h2 className="text-xl font-bold text-white">Configuración RTMP</h2>
          </div>
          {channelId && !streamKey && (
            <button
              onClick={handleGenerateKey}
              disabled={generateKeyMutation.isPending}
              className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-500 disabled:opacity-50"
            >
              {generateKeyMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Key className="h-4 w-4" />
              )}
              Generar Clave
            </button>
          )}
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">URL del Servidor</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={rtmpUrl}
                readOnly
                className="flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white"
              />
              <button 
                onClick={() => handleCopy('url', rtmpUrl)}
                className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
              >
                {copied === 'url' ? <Check className="h-5 w-5 text-green-400" /> : <Copy className="h-5 w-5" />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Clave de Stream</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={streamKey?.streamKey || 'Genera una clave primero'}
                readOnly
                className="flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-mono text-white"
              />
              <button 
                onClick={() => streamKey && handleCopy('key', streamKey.streamKey)}
                disabled={!streamKey}
                className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700 disabled:opacity-50"
              >
                {copied === 'key' ? <Check className="h-5 w-5 text-green-400" /> : <Copy className="h-5 w-5" />}
              </button>
            </div>
            <p className="mt-2 text-xs text-amber-400">⚠️ No compartas esta clave públicamente</p>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Link
          href="/admin/contenido/streams"
          className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
        >
          Cancelar
        </Link>
        <button 
          onClick={handleSubmit}
          disabled={isSubmitting || !formData.title || !channelId}
          className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500 disabled:opacity-50"
        >
          {isSubmitting ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Radio className="h-5 w-5" />
          )}
          {isScheduled ? 'Programar Stream' : 'Crear Stream'}
        </button>
      </div>
    </div>
  );
}
