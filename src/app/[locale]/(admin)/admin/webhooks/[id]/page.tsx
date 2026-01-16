'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Webhook,
  Loader2,
  RefreshCw,
  CheckCircle,
  XCircle,
  PauseCircle,
  AlertCircle,
  Play,
  Pause,
  Trash2,
  RotateCw,
  TestTube,
  Clock,
  Calendar,
  Link as LinkIcon,
  Shield,
  Settings,
  History,
  Copy,
  Eye,
  EyeOff,
} from 'lucide-react';
import {
  useWebhook,
  useToggleWebhook,
  useDeleteWebhook,
  useTestWebhook,
  useRotateSecret,
} from '@/hooks/useWebhook';
import { WebhookStatus, WebhookAuthType } from '@/types/webhook.types';
import { useRouter } from 'next/navigation';

const STATUS_CONFIG = {
  [WebhookStatus.ACTIVE]: {
    label: 'Activo',
    icon: CheckCircle,
    color: 'text-green-400',
    bg: 'bg-green-500/20',
  },
  [WebhookStatus.PAUSED]: {
    label: 'Pausado',
    icon: PauseCircle,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/20',
  },
  [WebhookStatus.FAILED]: {
    label: 'Fallido',
    icon: XCircle,
    color: 'text-red-400',
    bg: 'bg-red-500/20',
  },
  [WebhookStatus.DISABLED]: {
    label: 'Deshabilitado',
    icon: AlertCircle,
    color: 'text-zinc-400',
    bg: 'bg-zinc-500/20',
  },
};

const AUTH_TYPE_LABELS: Record<WebhookAuthType, string> = {
  [WebhookAuthType.NONE]: 'Sin autenticación',
  [WebhookAuthType.BASIC]: 'Basic Auth',
  [WebhookAuthType.BEARER]: 'Bearer Token',
  [WebhookAuthType.API_KEY]: 'API Key',
  [WebhookAuthType.HMAC_SHA256]: 'HMAC SHA-256',
  [WebhookAuthType.HMAC_SHA512]: 'HMAC SHA-512',
};

export default function WebhookDetailPage() {
  const params = useParams();
  const router = useRouter();
  const webhookId = params.id as string;

  const [showSecret, setShowSecret] = useState(false);
  const [testResult, setTestResult] = useState<{
    success: boolean;
    message: string;
    duration?: number;
  } | null>(null);

  const { data: webhook, isLoading, refetch } = useWebhook(webhookId);
  const toggleMutation = useToggleWebhook();
  const deleteMutation = useDeleteWebhook();
  const testMutation = useTestWebhook();
  const rotateMutation = useRotateSecret();

  const handleToggle = async () => {
    try {
      await toggleMutation.mutateAsync(webhookId);
      refetch();
    } catch (error) {
      console.error('Error toggling webhook:', error);
    }
  };

  const handleDelete = async () => {
    if (!confirm('¿Estás seguro de que deseas eliminar este webhook?')) return;
    try {
      await deleteMutation.mutateAsync(webhookId);
      router.push('/admin/webhooks');
    } catch (error) {
      console.error('Error deleting webhook:', error);
    }
  };

  const handleTest = async () => {
    try {
      const result = await testMutation.mutateAsync({ id: webhookId });
      setTestResult({
        success: result.success,
        message: result.success ? `Status: ${result.statusCode}` : result.error || 'Error',
        duration: result.durationMs,
      });
    } catch (error) {
      setTestResult({
        success: false,
        message: error instanceof Error ? error.message : 'Error desconocido',
      });
    }
  };

  const handleRotateSecret = async () => {
    if (!confirm('¿Estás seguro de que deseas rotar el secret? El anterior dejará de funcionar.'))
      return;
    try {
      await rotateMutation.mutateAsync(webhookId);
      refetch();
    } catch (error) {
      console.error('Error rotating secret:', error);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
      </div>
    );
  }

  if (!webhook) {
    return (
      <div className="py-12 text-center">
        <AlertCircle className="mx-auto h-12 w-12 text-red-500" />
        <h3 className="mt-4 text-lg font-medium text-white">Webhook no encontrado</h3>
        <Link
          href="/admin/webhooks"
          className="mt-4 inline-block text-purple-400 hover:text-purple-300"
        >
          Volver a webhooks
        </Link>
      </div>
    );
  }

  const statusConfig = STATUS_CONFIG[webhook.status as WebhookStatus];
  const StatusIcon = statusConfig.icon;
  const successRate =
    webhook.totalDeliveries > 0
      ? (webhook.successfulDeliveries / webhook.totalDeliveries) * 100
      : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/webhooks"
            className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-white">{webhook.name}</h1>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${statusConfig.bg} ${statusConfig.color}`}
              >
                <StatusIcon className="h-3 w-3" />
                {statusConfig.label}
              </span>
            </div>
            <p className="text-zinc-400">{webhook.description || 'Sin descripción'}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleTest}
            disabled={testMutation.isPending}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700"
          >
            {testMutation.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <TestTube className="h-4 w-4" />
            )}
            Probar
          </button>
          <button
            onClick={handleToggle}
            disabled={toggleMutation.isPending}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 ${
              webhook.isActive
                ? 'border border-yellow-500/30 bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20'
                : 'border border-green-500/30 bg-green-500/10 text-green-400 hover:bg-green-500/20'
            }`}
          >
            {toggleMutation.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : webhook.isActive ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4" />
            )}
            {webhook.isActive ? 'Pausar' : 'Activar'}
          </button>
          <button
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
            className="inline-flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-red-400 hover:bg-red-500/20"
          >
            {deleteMutation.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
            Eliminar
          </button>
        </div>
      </div>

      {/* Test Result */}
      {testResult && (
        <div
          className={`flex items-center gap-3 rounded-xl border p-4 ${
            testResult.success
              ? 'border-green-500/30 bg-green-500/10'
              : 'border-red-500/30 bg-red-500/10'
          }`}
        >
          {testResult.success ? (
            <CheckCircle className="h-5 w-5 text-green-400" />
          ) : (
            <XCircle className="h-5 w-5 text-red-400" />
          )}
          <div className="flex-1">
            <p className={testResult.success ? 'text-green-400' : 'text-red-400'}>
              {testResult.success ? 'Test exitoso' : 'Test fallido'}
            </p>
            <p className="text-sm text-zinc-400">{testResult.message}</p>
          </div>
          {testResult.duration && (
            <span className="text-sm text-zinc-400">{testResult.duration}ms</span>
          )}
          <button
            onClick={() => setTestResult(null)}
            className="text-zinc-400 hover:text-white"
          >
            <XCircle className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* URL & Config */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
              <LinkIcon className="h-5 w-5" />
              Configuración
            </h2>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-zinc-400">URL del Endpoint</p>
                <div className="mt-1 flex items-center gap-2">
                  <code className="flex-1 rounded-lg bg-zinc-800 px-3 py-2 text-sm text-purple-400 truncate">
                    {webhook.url}
                  </code>
                  <button
                    onClick={() => copyToClipboard(webhook.url)}
                    className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-zinc-400 hover:text-white"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-zinc-400">Autenticación</p>
                  <p className="mt-1 text-white">
                    {AUTH_TYPE_LABELS[(webhook.authType ?? WebhookAuthType.NONE) as WebhookAuthType]}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-zinc-400">Timeout</p>
                  <p className="mt-1 text-white">{webhook.timeoutSeconds} segundos</p>
                </div>
                <div>
                  <p className="text-sm text-zinc-400">Reintentos</p>
                  <p className="mt-1 text-white">
                    {webhook.retryEnabled ? `Habilitado (max ${webhook.maxRetries})` : 'Deshabilitado'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-zinc-400">Creado</p>
                  <p className="mt-1 text-white">
                    {new Date(webhook.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {webhook.secret && (
                <div>
                  <p className="text-sm text-zinc-400">Secret</p>
                  <div className="mt-1 flex items-center gap-2">
                    <code className="flex-1 rounded-lg bg-zinc-800 px-3 py-2 text-sm text-zinc-300">
                      {showSecret ? webhook.secret : '••••••••••••••••••••'}
                    </code>
                    <button
                      onClick={() => setShowSecret(!showSecret)}
                      className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-zinc-400 hover:text-white"
                    >
                      {showSecret ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                    <button
                      onClick={handleRotateSecret}
                      disabled={rotateMutation.isPending}
                      className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-zinc-400 hover:text-white"
                      title="Rotar secret"
                    >
                      {rotateMutation.isPending ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <RotateCw className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Events */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">
              Eventos Suscritos ({webhook.events.length})
            </h2>
            <div className="flex flex-wrap gap-2">
              {webhook.events.map((event: string) => (
                <span
                  key={event}
                  className="rounded-full bg-purple-500/20 px-3 py-1 text-sm text-purple-400"
                >
                  {event}
                </span>
              ))}
            </div>
          </div>

          {/* Last Error */}
          {webhook.lastError && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6">
              <h2 className="mb-2 flex items-center gap-2 text-lg font-semibold text-red-400">
                <AlertCircle className="h-5 w-5" />
                Último Error
              </h2>
              <p className="text-sm text-red-300">{webhook.lastError}</p>
            </div>
          )}
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
          {/* Delivery Stats */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">Estadísticas</h2>

            <div className="space-y-4">
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-sm text-zinc-400">Tasa de Éxito</span>
                  <span
                    className={`text-lg font-bold ${
                      successRate >= 90
                        ? 'text-green-400'
                        : successRate >= 70
                          ? 'text-yellow-400'
                          : 'text-red-400'
                    }`}
                  >
                    {successRate.toFixed(1)}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className={`h-full ${
                      successRate >= 90
                        ? 'bg-green-500'
                        : successRate >= 70
                          ? 'bg-yellow-500'
                          : 'bg-red-500'
                    }`}
                    style={{ width: `${successRate}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-zinc-800/50 p-3">
                  <p className="text-xl font-bold text-white">{webhook.totalDeliveries}</p>
                  <p className="text-xs text-zinc-400">Total</p>
                </div>
                <div className="rounded-lg bg-zinc-800/50 p-3">
                  <p className="text-xl font-bold text-green-400">
                    {webhook.successfulDeliveries}
                  </p>
                  <p className="text-xs text-zinc-400">Exitosas</p>
                </div>
                <div className="rounded-lg bg-zinc-800/50 p-3">
                  <p className="text-xl font-bold text-red-400">{webhook.failedDeliveries}</p>
                  <p className="text-xs text-zinc-400">Fallidas</p>
                </div>
              </div>

              {webhook.lastDeliveryAt && (
                <div className="flex items-center gap-2 text-sm text-zinc-400">
                  <Clock className="h-4 w-4" />
                  <span>
                    Última entrega: {new Date(webhook.lastDeliveryAt).toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">Acciones</h2>

            <div className="space-y-2">
              <Link
                href={`/admin/webhooks/${webhookId}/deliveries`}
                className="flex w-full items-center gap-3 rounded-lg bg-zinc-800/50 p-3 text-white transition-colors hover:bg-zinc-800"
              >
                <History className="h-5 w-5 text-zinc-400" />
                Ver historial de entregas
              </Link>
              <Link
                href={`/admin/webhooks/${webhookId}/edit`}
                className="flex w-full items-center gap-3 rounded-lg bg-zinc-800/50 p-3 text-white transition-colors hover:bg-zinc-800"
              >
                <Settings className="h-5 w-5 text-zinc-400" />
                Editar configuración
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
