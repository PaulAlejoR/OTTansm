'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Webhook,
  Loader2,
  Plus,
  X,
  Info,
} from 'lucide-react';
import { useCreateWebhook, useAvailableEvents } from '@/hooks/useWebhook';
import {
  WebhookAuthType,
  VIDEO_EVENTS,
  USER_EVENTS,
  CHANNEL_EVENTS,
  COMMENT_EVENTS,
  PAYMENT_EVENTS,
  STREAM_EVENTS,
} from '@/types/webhook.types';

const EVENT_CATEGORIES = [
  { name: 'Video', events: VIDEO_EVENTS, color: 'bg-blue-500' },
  { name: 'Usuario', events: USER_EVENTS, color: 'bg-green-500' },
  { name: 'Canal', events: CHANNEL_EVENTS, color: 'bg-purple-500' },
  { name: 'Comentario', events: COMMENT_EVENTS, color: 'bg-yellow-500' },
  { name: 'Pago', events: PAYMENT_EVENTS, color: 'bg-orange-500' },
  { name: 'Stream', events: STREAM_EVENTS, color: 'bg-red-500' },
];

const AUTH_TYPES = [
  { value: WebhookAuthType.NONE, label: 'Sin autenticación' },
  { value: WebhookAuthType.BASIC, label: 'Basic Auth' },
  { value: WebhookAuthType.BEARER, label: 'Bearer Token' },
  { value: WebhookAuthType.API_KEY, label: 'API Key' },
  { value: WebhookAuthType.HMAC_SHA256, label: 'HMAC SHA-256' },
  { value: WebhookAuthType.HMAC_SHA512, label: 'HMAC SHA-512' },
];

export default function NewWebhookPage() {
  const router = useRouter();
  const createMutation = useCreateWebhook();
  const { data: eventsData } = useAvailableEvents();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    url: '',
    events: [] as string[],
    secret: '',
    authType: WebhookAuthType.NONE,
    retryEnabled: true,
    maxRetries: 3,
    timeoutSeconds: 30,
  });

  const [authCredentials, setAuthCredentials] = useState({
    username: '',
    password: '',
    token: '',
    apiKey: '',
    headerName: 'X-API-Key',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }

    if (!formData.url.trim()) {
      newErrors.url = 'La URL es requerida';
    } else if (!isValidUrl(formData.url)) {
      newErrors.url = 'La URL no es válida';
    }

    if (formData.events.length === 0) {
      newErrors.events = 'Selecciona al menos un evento';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const data = {
        ...formData,
        authCredentials:
          formData.authType !== WebhookAuthType.NONE ? authCredentials : undefined,
      };

      await createMutation.mutateAsync(data);
      router.push('/admin/webhooks');
    } catch (error) {
      console.error('Error creating webhook:', error);
    }
  };

  const toggleEvent = (event: string) => {
    setFormData((prev) => ({
      ...prev,
      events: prev.events.includes(event)
        ? prev.events.filter((e) => e !== event)
        : [...prev.events, event],
    }));
  };

  const toggleCategory = (events: readonly string[]) => {
    const allSelected = events.every((e) => formData.events.includes(e));
    setFormData((prev) => ({
      ...prev,
      events: allSelected
        ? prev.events.filter((e) => !events.includes(e))
        : [...new Set([...prev.events, ...events])],
    }));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/admin/webhooks"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">Crear Nuevo Webhook</h1>
          <p className="text-zinc-400">Configura un nuevo endpoint de webhook</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
            <Webhook className="h-5 w-5" />
            Información Básica
          </h2>

          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Nombre <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Mi Webhook"
                className={`w-full rounded-lg border ${
                  errors.name ? 'border-red-500' : 'border-zinc-700'
                } bg-zinc-800 px-4 py-2 text-white placeholder-zinc-400 focus:border-purple-500 focus:outline-none`}
              />
              {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-white">Descripción</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Descripción opcional del webhook"
                rows={3}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-400 focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                URL del Endpoint <span className="text-red-400">*</span>
              </label>
              <input
                type="url"
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                placeholder="https://example.com/webhooks/handler"
                className={`w-full rounded-lg border ${
                  errors.url ? 'border-red-500' : 'border-zinc-700'
                } bg-zinc-800 px-4 py-2 text-white placeholder-zinc-400 focus:border-purple-500 focus:outline-none`}
              />
              {errors.url && <p className="mt-1 text-sm text-red-400">{errors.url}</p>}
            </div>
          </div>
        </div>

        {/* Events Selection */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-lg font-semibold text-white">
            Eventos a Suscribir <span className="text-red-400">*</span>
          </h2>
          {errors.events && <p className="mb-4 text-sm text-red-400">{errors.events}</p>}

          <div className="space-y-4">
            {EVENT_CATEGORIES.map((category) => (
              <div key={category.name} className="rounded-lg bg-zinc-800/50 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`h-3 w-3 rounded-full ${category.color}`} />
                    <span className="font-medium text-white">{category.name}</span>
                    <span className="text-sm text-zinc-400">
                      ({category.events.length} eventos)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCategory(category.events)}
                    className="text-sm text-purple-400 hover:text-purple-300"
                  >
                    {category.events.every((e) => formData.events.includes(e))
                      ? 'Deseleccionar todos'
                      : 'Seleccionar todos'}
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.events.map((event) => (
                    <button
                      key={event}
                      type="button"
                      onClick={() => toggleEvent(event)}
                      className={`rounded-full px-3 py-1 text-sm transition-colors ${
                        formData.events.includes(event)
                          ? 'bg-purple-600 text-white'
                          : 'bg-zinc-700 text-zinc-300 hover:bg-zinc-600'
                      }`}
                    >
                      {event}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {formData.events.length > 0 && (
            <div className="mt-4 flex items-center gap-2">
              <span className="text-sm text-zinc-400">
                {formData.events.length} eventos seleccionados
              </span>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, events: [] })}
                className="text-sm text-red-400 hover:text-red-300"
              >
                Limpiar
              </button>
            </div>
          )}
        </div>

        {/* Authentication */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-lg font-semibold text-white">Autenticación</h2>

          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Tipo de Autenticación
              </label>
              <select
                value={formData.authType}
                onChange={(e) =>
                  setFormData({ ...formData, authType: e.target.value as WebhookAuthType })
                }
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
              >
                {AUTH_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            {formData.authType === WebhookAuthType.BASIC && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-white">Usuario</label>
                  <input
                    type="text"
                    value={authCredentials.username}
                    onChange={(e) =>
                      setAuthCredentials({ ...authCredentials, username: e.target.value })
                    }
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-white">Contraseña</label>
                  <input
                    type="password"
                    value={authCredentials.password}
                    onChange={(e) =>
                      setAuthCredentials({ ...authCredentials, password: e.target.value })
                    }
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {formData.authType === WebhookAuthType.BEARER && (
              <div>
                <label className="mb-2 block text-sm font-medium text-white">Token</label>
                <input
                  type="password"
                  value={authCredentials.token}
                  onChange={(e) =>
                    setAuthCredentials({ ...authCredentials, token: e.target.value })
                  }
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
                />
              </div>
            )}

            {formData.authType === WebhookAuthType.API_KEY && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-white">
                    Nombre del Header
                  </label>
                  <input
                    type="text"
                    value={authCredentials.headerName}
                    onChange={(e) =>
                      setAuthCredentials({ ...authCredentials, headerName: e.target.value })
                    }
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-white">API Key</label>
                  <input
                    type="password"
                    value={authCredentials.apiKey}
                    onChange={(e) =>
                      setAuthCredentials({ ...authCredentials, apiKey: e.target.value })
                    }
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {(formData.authType === WebhookAuthType.HMAC_SHA256 ||
              formData.authType === WebhookAuthType.HMAC_SHA512) && (
              <div>
                <label className="mb-2 block text-sm font-medium text-white">Secret</label>
                <input
                  type="password"
                  value={formData.secret}
                  onChange={(e) => setFormData({ ...formData, secret: e.target.value })}
                  placeholder="Tu clave secreta para firmar"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-400 focus:border-purple-500 focus:outline-none"
                />
                <p className="mt-1 text-sm text-zinc-400">
                  Se usará para firmar el payload con HMAC
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Advanced Settings */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-lg font-semibold text-white">Configuración Avanzada</h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-white">Reintentos automáticos</p>
                <p className="text-sm text-zinc-400">
                  Reintentar entregas fallidas automáticamente
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, retryEnabled: !formData.retryEnabled })
                }
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  formData.retryEnabled ? 'bg-purple-600' : 'bg-zinc-700'
                }`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                    formData.retryEnabled ? 'left-[22px]' : 'left-0.5'
                  }`}
                />
              </button>
            </div>

            {formData.retryEnabled && (
              <div>
                <label className="mb-2 block text-sm font-medium text-white">
                  Máximo de reintentos
                </label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={formData.maxRetries}
                  onChange={(e) =>
                    setFormData({ ...formData, maxRetries: Number(e.target.value) })
                  }
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Timeout (segundos)
              </label>
              <input
                type="number"
                min="5"
                max="120"
                value={formData.timeoutSeconds}
                onChange={(e) =>
                  setFormData({ ...formData, timeoutSeconds: Number(e.target.value) })
                }
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end gap-4">
          <Link
            href="/admin/webhooks"
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 text-white hover:bg-zinc-700"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={createMutation.isPending}
            className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-2 text-white hover:bg-purple-500 disabled:opacity-50"
          >
            {createMutation.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            Crear Webhook
          </button>
        </div>
      </form>
    </div>
  );
}
