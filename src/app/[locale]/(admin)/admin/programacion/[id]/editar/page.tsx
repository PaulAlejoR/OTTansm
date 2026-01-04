'use client';

import { ArrowLeft, Calendar, Clock, Video, Save, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function EditProgramPage({ params }: { params: { id: string } }) {
  // Mock data - en producción vendría de una API
  const [formData, setFormData] = useState({
    title: 'Live Stream: Tutorial de Next.js',
    type: 'live',
    scheduledDate: '2026-01-10',
    scheduledTime: '18:00',
    duration: '120',
    description: 'Tutorial completo sobre las nuevas características de Next.js 15. Cubriremos App Router, Server Components, y las mejores prácticas para optimización.',
    category: 'Desarrollo Web',
    host: 'Juan Pérez',
    hostEmail: 'juan@ejemplo.com',
    estimatedViewers: '500',
    language: 'Español',
    tags: 'Next.js, React, Web Development, Tutorial',
    platform: 'YouTube',
    streamUrl: 'https://youtube.com/stream/abc123',
    chatEnabled: true,
    recordingEnabled: true,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica para guardar los cambios
    console.log('Guardando cambios:', formData);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href={`/admin/programacion/${params.id}`}
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white">Editar Programa</h1>
          <p className="mt-1 text-zinc-400">ID: {params.id}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="text-xl font-bold text-white mb-6">Información Básica</h2>
          <div className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-zinc-300 mb-2">
                Título del Programa *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="type" className="block text-sm font-medium text-zinc-300 mb-2">
                  Tipo de Evento *
                </label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                >
                  <option value="live">Live Stream</option>
                  <option value="premiere">Premiere</option>
                  <option value="scheduled">Video Programado</option>
                </select>
              </div>

              <div>
                <label htmlFor="category" className="block text-sm font-medium text-zinc-300 mb-2">
                  Categoría *
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                >
                  <option value="Desarrollo Web">Desarrollo Web</option>
                  <option value="Gaming">Gaming</option>
                  <option value="Educación">Educación</option>
                  <option value="Entretenimiento">Entretenimiento</option>
                  <option value="Música">Música</option>
                  <option value="Deportes">Deportes</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-zinc-300 mb-2">
                Descripción *
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={4}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <div>
              <label htmlFor="tags" className="block text-sm font-medium text-zinc-300 mb-2">
                Tags (separados por comas)
              </label>
              <input
                type="text"
                id="tags"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="Ej: React, JavaScript, Tutorial"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
          </div>
        </div>

        {/* Schedule Information */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-blue-400" />
            Programación
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label htmlFor="scheduledDate" className="block text-sm font-medium text-zinc-300 mb-2">
                Fecha *
              </label>
              <input
                type="date"
                id="scheduledDate"
                name="scheduledDate"
                value={formData.scheduledDate}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <div>
              <label htmlFor="scheduledTime" className="block text-sm font-medium text-zinc-300 mb-2">
                Hora *
              </label>
              <input
                type="time"
                id="scheduledTime"
                name="scheduledTime"
                value={formData.scheduledTime}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <div>
              <label htmlFor="duration" className="block text-sm font-medium text-zinc-300 mb-2">
                Duración (minutos) *
              </label>
              <input
                type="number"
                id="duration"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                required
                min="1"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
          </div>
        </div>

        {/* Host Information */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="text-xl font-bold text-white mb-6">Información del Presentador</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="host" className="block text-sm font-medium text-zinc-300 mb-2">
                Nombre del Presentador *
              </label>
              <input
                type="text"
                id="host"
                name="host"
                value={formData.host}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <div>
              <label htmlFor="hostEmail" className="block text-sm font-medium text-zinc-300 mb-2">
                Email del Presentador *
              </label>
              <input
                type="email"
                id="hostEmail"
                name="hostEmail"
                value={formData.hostEmail}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
          </div>
        </div>

        {/* Stream Settings */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Video className="h-5 w-5 text-purple-400" />
            Configuración de Transmisión
          </h2>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="platform" className="block text-sm font-medium text-zinc-300 mb-2">
                  Plataforma *
                </label>
                <select
                  id="platform"
                  name="platform"
                  value={formData.platform}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                >
                  <option value="YouTube">YouTube</option>
                  <option value="Twitch">Twitch</option>
                  <option value="Facebook">Facebook Live</option>
                  <option value="Custom">Custom RTMP</option>
                </select>
              </div>

              <div>
                <label htmlFor="language" className="block text-sm font-medium text-zinc-300 mb-2">
                  Idioma *
                </label>
                <select
                  id="language"
                  name="language"
                  value={formData.language}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                >
                  <option value="Español">Español</option>
                  <option value="English">English</option>
                  <option value="Português">Português</option>
                  <option value="Français">Français</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="streamUrl" className="block text-sm font-medium text-zinc-300 mb-2">
                URL de Stream *
              </label>
              <input
                type="url"
                id="streamUrl"
                name="streamUrl"
                value={formData.streamUrl}
                onChange={handleChange}
                required
                placeholder="https://..."
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <div>
              <label htmlFor="estimatedViewers" className="block text-sm font-medium text-zinc-300 mb-2">
                Espectadores Estimados
              </label>
              <input
                type="number"
                id="estimatedViewers"
                name="estimatedViewers"
                value={formData.estimatedViewers}
                onChange={handleChange}
                min="0"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="chatEnabled"
                  name="chatEnabled"
                  checked={formData.chatEnabled}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-zinc-700 bg-zinc-800 text-purple-600 focus:ring-2 focus:ring-purple-500/20"
                />
                <label htmlFor="chatEnabled" className="text-zinc-300">
                  Habilitar chat en vivo
                </label>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="recordingEnabled"
                  name="recordingEnabled"
                  checked={formData.recordingEnabled}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-zinc-700 bg-zinc-800 text-purple-600 focus:ring-2 focus:ring-purple-500/20"
                />
                <label htmlFor="recordingEnabled" className="text-zinc-300">
                  Grabar transmisión automáticamente
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-purple-500"
          >
            <Save className="h-5 w-5" />
            Guardar Cambios
          </button>
          <Link
            href={`/admin/programacion/${params.id}`}
            className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-3 font-medium text-white transition-colors hover:bg-zinc-700"
          >
            <X className="h-5 w-5" />
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  );
}
