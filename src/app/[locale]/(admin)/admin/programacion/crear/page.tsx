'use client';

import { ArrowLeft, Calendar, Clock, Video, Save, X, Plus, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateProgramPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    type: 'live',
    scheduledDate: '',
    scheduledTime: '',
    duration: '60',
    description: '',
    category: 'Desarrollo Web',
    host: '',
    hostEmail: '',
    estimatedViewers: '100',
    language: 'Español',
    tags: '',
    platform: 'YouTube',
    streamUrl: '',
    chatEnabled: true,
    recordingEnabled: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'El título es obligatorio';
    }
    if (!formData.scheduledDate) {
      newErrors.scheduledDate = 'La fecha es obligatoria';
    }
    if (!formData.scheduledTime) {
      newErrors.scheduledTime = 'La hora es obligatoria';
    }
    if (!formData.host.trim()) {
      newErrors.host = 'El nombre del presentador es obligatorio';
    }
    if (!formData.hostEmail.trim()) {
      newErrors.hostEmail = 'El email del presentador es obligatorio';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.hostEmail)) {
      newErrors.hostEmail = 'Email no válido';
    }
    if (!formData.streamUrl.trim()) {
      newErrors.streamUrl = 'La URL de stream es obligatoria';
    } else if (!/^https?:\/\/.+/.test(formData.streamUrl)) {
      newErrors.streamUrl = 'URL no válida';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'La descripción es obligatoria';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Aquí iría la lógica para guardar el programa
      console.log('Creando programa:', formData);
      // Simular navegación después de crear
      router.push('/admin/programacion');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/programacion"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white">Crear Nuevo Programa</h1>
          <p className="mt-1 text-zinc-400">Programa un nuevo evento o transmisión en vivo</p>
        </div>
      </div>

      {/* Info Alert */}
      <div className="rounded-xl border border-blue-700 bg-blue-900/20 p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-blue-400 mt-0.5" />
          <div>
            <p className="font-bold text-blue-400">Información Importante</p>
            <p className="mt-1 text-sm text-zinc-300">
              Asegúrate de configurar correctamente todos los detalles del programa. Los usuarios serán notificados automáticamente 24 horas antes del evento.
            </p>
          </div>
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
                placeholder="Ej: Live Stream: Tutorial de React"
                className={`w-full rounded-lg border ${
                  errors.title ? 'border-red-500' : 'border-zinc-700'
                } bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-400">{errors.title}</p>
              )}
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
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                >
                  <option value="Desarrollo Web">Desarrollo Web</option>
                  <option value="Gaming">Gaming</option>
                  <option value="Educación">Educación</option>
                  <option value="Entretenimiento">Entretenimiento</option>
                  <option value="Música">Música</option>
                  <option value="Deportes">Deportes</option>
                  <option value="Cocina">Cocina</option>
                  <option value="Salud">Salud y Bienestar</option>
                  <option value="Tecnología">Tecnología</option>
                  <option value="Arte">Arte y Diseño</option>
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
                placeholder="Describe el contenido y objetivos del programa..."
                rows={4}
                className={`w-full rounded-lg border ${
                  errors.description ? 'border-red-500' : 'border-zinc-700'
                } bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-400">{errors.description}</p>
              )}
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
                placeholder="Ej: React, JavaScript, Tutorial, Web Development"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
              <p className="mt-1 text-xs text-zinc-500">Los tags ayudan a los usuarios a encontrar tu contenido</p>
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
                min={new Date().toISOString().split('T')[0]}
                className={`w-full rounded-lg border ${
                  errors.scheduledDate ? 'border-red-500' : 'border-zinc-700'
                } bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
              />
              {errors.scheduledDate && (
                <p className="mt-1 text-sm text-red-400">{errors.scheduledDate}</p>
              )}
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
                className={`w-full rounded-lg border ${
                  errors.scheduledTime ? 'border-red-500' : 'border-zinc-700'
                } bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
              />
              {errors.scheduledTime && (
                <p className="mt-1 text-sm text-red-400">{errors.scheduledTime}</p>
              )}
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
                min="1"
                placeholder="60"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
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
                placeholder="Ej: Juan Pérez"
                className={`w-full rounded-lg border ${
                  errors.host ? 'border-red-500' : 'border-zinc-700'
                } bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
              />
              {errors.host && (
                <p className="mt-1 text-sm text-red-400">{errors.host}</p>
              )}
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
                placeholder="juan@ejemplo.com"
                className={`w-full rounded-lg border ${
                  errors.hostEmail ? 'border-red-500' : 'border-zinc-700'
                } bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
              />
              {errors.hostEmail && (
                <p className="mt-1 text-sm text-red-400">{errors.hostEmail}</p>
              )}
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
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                >
                  <option value="Español">Español</option>
                  <option value="English">English</option>
                  <option value="Português">Português</option>
                  <option value="Français">Français</option>
                  <option value="Deutsch">Deutsch</option>
                  <option value="Italiano">Italiano</option>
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
                placeholder="https://youtube.com/stream/abc123"
                className={`w-full rounded-lg border ${
                  errors.streamUrl ? 'border-red-500' : 'border-zinc-700'
                } bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
              />
              {errors.streamUrl && (
                <p className="mt-1 text-sm text-red-400">{errors.streamUrl}</p>
              )}
              <p className="mt-1 text-xs text-zinc-500">URL completa donde se realizará la transmisión</p>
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
                placeholder="100"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
              <p className="mt-1 text-xs text-zinc-500">Estimación para preparar la infraestructura adecuada</p>
            </div>

            <div className="space-y-3 pt-2">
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
        <div className="flex items-center gap-3 sticky bottom-6 bg-zinc-950/90 backdrop-blur-sm rounded-xl border border-zinc-800 p-4">
          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-purple-500"
          >
            <Plus className="h-5 w-5" />
            Crear Programa
          </button>
          <Link
            href="/admin/programacion"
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
