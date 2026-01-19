'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  useEmails,
  useEmailStats,
  useEmailTemplates,
  useRetryEmail,
  useCancelEmail,
  useSendBulkEmail,
  useSendNewsletter,
  useDeleteEmailTemplate,
  useToggleEmailTemplateStatus,
} from '@/hooks/useEmail';
import { EmailType, EmailStatus, EmailPriority } from '@/types/email.types';
import type { QueryEmailsDto, EmailStatsQueryDto, EmailEntity, EmailTemplateEntity } from '@/types/email.types';

// Tabs del panel
type TabType = 'overview' | 'emails' | 'templates' | 'send' | 'stats';

export default function AdminEmailsPage() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [emailFilters, setEmailFilters] = useState<QueryEmailsDto>({
    page: 1,
    limit: 20,
  });
  const [selectedEmail, setSelectedEmail] = useState<EmailEntity | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplateEntity | null>(null);

  // Fechas para estadísticas (últimos 30 días)
  const statsParams: EmailStatsQueryDto = {
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date().toISOString(),
  };

  // Queries
  const { data: emailsData, isLoading: loadingEmails, refetch: refetchEmails } = useEmails(emailFilters);
  const { data: statsData, isLoading: loadingStats } = useEmailStats(statsParams);
  const { data: templatesData, isLoading: loadingTemplates, refetch: refetchTemplates } = useEmailTemplates();

  // Mutations
  const retryEmail = useRetryEmail();
  const cancelEmail = useCancelEmail();
  const sendBulkEmail = useSendBulkEmail();
  const sendNewsletter = useSendNewsletter();
  const deleteTemplate = useDeleteEmailTemplate();
  const toggleTemplateStatus = useToggleEmailTemplateStatus();

  // Helpers
  const formatEmailStatus = (status: EmailStatus) => {
    const statusMap: Record<EmailStatus, { label: string; color: string; bg: string }> = {
      [EmailStatus.QUEUED]: { label: 'En cola', color: 'text-blue-400', bg: 'bg-blue-500/20' },
      [EmailStatus.SENDING]: { label: 'Enviando', color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
      [EmailStatus.SENT]: { label: 'Enviado', color: 'text-green-400', bg: 'bg-green-500/20' },
      [EmailStatus.FAILED]: { label: 'Fallido', color: 'text-red-400', bg: 'bg-red-500/20' },
      [EmailStatus.BOUNCED]: { label: 'Rebotado', color: 'text-orange-400', bg: 'bg-orange-500/20' },
    };
    return statusMap[status] || { label: status, color: 'text-gray-400', bg: 'bg-gray-500/20' };
  };

  const formatEmailType = (type: EmailType) => {
    const typeMap: Record<EmailType, string> = {
      [EmailType.WELCOME]: '👋 Bienvenida',
      [EmailType.PASSWORD_RESET]: '🔑 Reseteo contraseña',
      [EmailType.EMAIL_VERIFICATION]: '✉️ Verificación',
      [EmailType.NOTIFICATION]: '🔔 Notificación',
      [EmailType.NOTIFICATION_DIGEST]: '📋 Digest',
      [EmailType.NEWSLETTER]: '📰 Newsletter',
      [EmailType.SUBSCRIPTION_CONFIRMATION]: '✅ Confirm. suscripción',
      [EmailType.SUBSCRIPTION_CANCELLED]: '❌ Cancelación',
      [EmailType.PAYMENT_CONFIRMATION]: '💳 Confirm. pago',
      [EmailType.PAYMENT_FAILED]: '⚠️ Pago fallido',
      [EmailType.ACCOUNT_SUSPENDED]: '🚫 Cuenta suspendida',
      [EmailType.ACCOUNT_REACTIVATED]: '✨ Cuenta reactivada',
      [EmailType.TWO_FACTOR_CODE]: '🔐 Código 2FA',
      [EmailType.SECURITY_ALERT]: '🛡️ Alerta seguridad',
      [EmailType.NEW_DEVICE_LOGIN]: '📱 Nuevo dispositivo',
      [EmailType.CHANNEL_UPDATE]: '📺 Actualización canal',
      [EmailType.VIDEO_PUBLISHED]: '🎬 Video publicado',
      [EmailType.COMMENT_REPLY]: '💬 Respuesta comentario',
      [EmailType.NEW_FOLLOWER]: '👥 Nuevo seguidor',
      [EmailType.CUSTOM]: '📝 Personalizado',
    };
    return typeMap[type] || type;
  };

  const formatPriority = (priority: EmailPriority) => {
    const priorityMap: Record<EmailPriority, { label: string; color: string }> = {
      [EmailPriority.LOW]: { label: 'Baja', color: 'text-gray-400' },
      [EmailPriority.NORMAL]: { label: 'Normal', color: 'text-blue-400' },
      [EmailPriority.HIGH]: { label: 'Alta', color: 'text-orange-400' },
      [EmailPriority.CRITICAL]: { label: 'Crítica', color: 'text-red-400' },
    };
    return priorityMap[priority] || { label: priority, color: 'text-gray-400' };
  };

  const handleRetryEmail = async (id: string) => {
    try {
      await retryEmail.mutateAsync({ id });
      refetchEmails();
    } catch (error) {
      console.error('Error retrying email:', error);
    }
  };

  const handleCancelEmail = async (id: string) => {
    try {
      await cancelEmail.mutateAsync({ id });
      refetchEmails();
    } catch (error) {
      console.error('Error canceling email:', error);
    }
  };

  const handleDeleteTemplate = async (id: string) => {
    if (confirm('¿Estás seguro de eliminar esta plantilla?')) {
      try {
        await deleteTemplate.mutateAsync(id);
        refetchTemplates();
      } catch (error) {
        console.error('Error deleting template:', error);
      }
    }
  };

  const handleToggleTemplate = async (id: string, isActive: boolean) => {
    try {
      await toggleTemplateStatus.mutateAsync({ id, isActive: !isActive });
      refetchTemplates();
    } catch (error) {
      console.error('Error toggling template:', error);
    }
  };

  const tabs = [
    { id: 'overview' as TabType, label: 'Resumen', icon: '📊' },
    { id: 'emails' as TabType, label: 'Emails', icon: '📧' },
    { id: 'templates' as TabType, label: 'Plantillas', icon: '📝' },
    { id: 'send' as TabType, label: 'Enviar', icon: '🚀' },
    { id: 'stats' as TabType, label: 'Estadísticas', icon: '📈' },
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                  Gestión de Emails
                </span>
              </h1>
              <p className="text-gray-400">Administra emails transaccionales, newsletters y plantillas</p>
            </div>
            <Link
              href="/admin"
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
            >
              Volver
            </Link>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-purple-600 text-white'
                  : 'bg-zinc-900 text-gray-400 hover:bg-zinc-800'
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                { label: 'Enviados', value: statsData?.totalSent || 0, icon: '📤', color: 'blue' },
                { label: 'Entregados', value: statsData?.totalDelivered || 0, icon: '✅', color: 'green' },
                { label: 'Abiertos', value: statsData?.totalOpened || 0, icon: '👁️', color: 'purple' },
                { label: 'Clicks', value: statsData?.totalClicked || 0, icon: '🖱️', color: 'pink' },
                { label: 'Fallidos', value: statsData?.totalFailed || 0, icon: '❌', color: 'red' },
                { label: 'Rebotados', value: statsData?.totalBounced || 0, icon: '↩️', color: 'orange' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{stat.icon}</span>
                    <span className="text-sm text-gray-400">{stat.label}</span>
                  </div>
                  <p className="text-2xl font-bold text-white">
                    {loadingStats ? '...' : stat.value.toLocaleString()}
                  </p>
                </div>
              ))}
            </div>

            {/* Rates */}
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { label: 'Tasa de Entrega', value: statsData?.deliveryRate || 0, icon: '📬' },
                { label: 'Tasa de Apertura', value: statsData?.openRate || 0, icon: '📖' },
                { label: 'Tasa de Clicks', value: statsData?.clickRate || 0, icon: '🔗' },
                { label: 'Tasa de Rebote', value: statsData?.bounceRate || 0, icon: '⚠️' },
              ].map((rate) => (
                <div
                  key={rate.label}
                  className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">{rate.label}</span>
                    <span className="text-xl">{rate.icon}</span>
                  </div>
                  <p className="text-3xl font-bold text-white">
                    {loadingStats ? '...' : `${rate.value.toFixed(1)}%`}
                  </p>
                  <div className="mt-2 bg-zinc-800 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all"
                      style={{ width: `${Math.min(rate.value, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Emails */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden">
              <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
                <h2 className="font-semibold text-white">Emails Recientes</h2>
                <button
                  onClick={() => setActiveTab('emails')}
                  className="text-sm text-purple-400 hover:text-purple-300"
                >
                  Ver todos →
                </button>
              </div>
              <div className="divide-y divide-zinc-800">
                {loadingEmails ? (
                  <div className="p-8 text-center text-gray-400">Cargando...</div>
                ) : emailsData?.data?.slice(0, 5).map((email) => (
                  <div key={email.id} className="p-4 flex items-center gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white truncate">{email.subject}</p>
                      <p className="text-sm text-gray-400 truncate">{email.toAddress}</p>
                    </div>
                    <span className="text-xs">{formatEmailType(email.emailType)}</span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        formatEmailStatus(email.status).bg
                      } ${formatEmailStatus(email.status).color}`}
                    >
                      {formatEmailStatus(email.status).label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'emails' && (
          <div className="space-y-6">
            {/* Filters */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4">
              <div className="grid md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Estado</label>
                  <select
                    value={emailFilters.status || ''}
                    onChange={(e) =>
                      setEmailFilters((prev) => ({
                        ...prev,
                        status: e.target.value as EmailStatus || undefined,
                      }))
                    }
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-white"
                  >
                    <option value="">Todos</option>
                    {Object.values(EmailStatus).map((status) => (
                      <option key={status} value={status}>
                        {formatEmailStatus(status).label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Tipo</label>
                  <select
                    value={emailFilters.emailType || ''}
                    onChange={(e) =>
                      setEmailFilters((prev) => ({
                        ...prev,
                        emailType: e.target.value as EmailType || undefined,
                      }))
                    }
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-white"
                  >
                    <option value="">Todos</option>
                    {Object.values(EmailType).map((type) => (
                      <option key={type} value={type}>
                        {formatEmailType(type)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Buscar por email</label>
                  <input
                    type="text"
                    placeholder="usuario@ejemplo.com"
                    value={emailFilters.toAddress || ''}
                    onChange={(e) =>
                      setEmailFilters((prev) => ({ ...prev, toAddress: e.target.value || undefined }))
                    }
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-white placeholder-gray-500"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    onClick={() => refetchEmails()}
                    className="w-full bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Buscar
                  </button>
                </div>
              </div>
            </div>

            {/* Email List */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-zinc-800/50">
                    <tr>
                      <th className="text-left px-4 py-3 text-sm text-gray-400 font-medium">Destinatario</th>
                      <th className="text-left px-4 py-3 text-sm text-gray-400 font-medium">Asunto</th>
                      <th className="text-left px-4 py-3 text-sm text-gray-400 font-medium">Tipo</th>
                      <th className="text-left px-4 py-3 text-sm text-gray-400 font-medium">Estado</th>
                      <th className="text-left px-4 py-3 text-sm text-gray-400 font-medium">Prioridad</th>
                      <th className="text-left px-4 py-3 text-sm text-gray-400 font-medium">Fecha</th>
                      <th className="text-left px-4 py-3 text-sm text-gray-400 font-medium">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800">
                    {loadingEmails ? (
                      <tr>
                        <td colSpan={7} className="px-4 py-8 text-center text-gray-400">
                          Cargando emails...
                        </td>
                      </tr>
                    ) : emailsData?.data?.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-4 py-8 text-center text-gray-400">
                          No se encontraron emails
                        </td>
                      </tr>
                    ) : (
                      emailsData?.data?.map((email) => {
                        const status = formatEmailStatus(email.status);
                        const priority = formatPriority(email.priority);
                        return (
                          <tr key={email.id} className="hover:bg-zinc-800/30">
                            <td className="px-4 py-3">
                              <p className="text-white text-sm truncate max-w-[200px]">
                                {email.toAddress}
                              </p>
                            </td>
                            <td className="px-4 py-3">
                              <p className="text-white text-sm truncate max-w-[250px]">
                                {email.subject}
                              </p>
                            </td>
                            <td className="px-4 py-3">
                              <span className="text-xs">{formatEmailType(email.emailType)}</span>
                            </td>
                            <td className="px-4 py-3">
                              <span className={`px-2 py-1 rounded-full text-xs ${status.bg} ${status.color}`}>
                                {status.label}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <span className={`text-sm ${priority.color}`}>{priority.label}</span>
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-400">
                              {email.createdAt
                                ? new Date(email.createdAt).toLocaleDateString('es-ES', {
                                    day: '2-digit',
                                    month: 'short',
                                    hour: '2-digit',
                                    minute: '2-digit',
                                  })
                                : '-'}
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => setSelectedEmail(email)}
                                  className="p-1.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
                                  title="Ver detalles"
                                >
                                  👁️
                                </button>
                                {email.status === EmailStatus.QUEUED && (
                                  <button
                                    onClick={() => handleCancelEmail(email.id)}
                                    className="p-1.5 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg transition-colors"
                                    title="Cancelar"
                                  >
                                    ❌
                                  </button>
                                )}
                                {(email.status === EmailStatus.FAILED || email.status === EmailStatus.BOUNCED) && (
                                  <button
                                    onClick={() => handleRetryEmail(email.id)}
                                    className="p-1.5 bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 rounded-lg transition-colors"
                                    title="Reintentar"
                                  >
                                    🔄
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {emailsData && emailsData.meta && (
                <div className="p-4 border-t border-zinc-800 flex items-center justify-between">
                  <p className="text-sm text-gray-400">
                    Mostrando {emailsData.data?.length || 0} de {emailsData.meta.total || 0} emails
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        setEmailFilters((prev) => ({ ...prev, page: Math.max(1, (prev.page || 1) - 1) }))
                      }
                      disabled={emailFilters.page === 1}
                      className="px-3 py-1 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50 rounded-lg text-sm"
                    >
                      Anterior
                    </button>
                    <span className="px-3 py-1 text-sm text-gray-400">
                      Página {emailFilters.page} de {emailsData.meta.totalPages || 1}
                    </span>
                    <button
                      onClick={() =>
                        setEmailFilters((prev) => ({ ...prev, page: (prev.page || 1) + 1 }))
                      }
                      disabled={emailFilters.page === emailsData.meta.totalPages}
                      className="px-3 py-1 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50 rounded-lg text-sm"
                    >
                      Siguiente
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'templates' && (
          <div className="space-y-6">
            {/* Actions */}
            <div className="flex justify-between items-center">
              <p className="text-gray-400">Gestiona las plantillas de email del sistema</p>
              <Link
                href="/admin/emails/templates/new"
                className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-xl font-medium transition-colors"
              >
                + Nueva Plantilla
              </Link>
            </div>

            {/* Templates Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {loadingTemplates ? (
                <div className="col-span-full text-center py-8 text-gray-400">Cargando plantillas...</div>
              ) : templatesData?.data?.length === 0 ? (
                <div className="col-span-full text-center py-8 text-gray-400">No hay plantillas</div>
              ) : (
                templatesData?.data?.map((template) => (
                  <div
                    key={template.id}
                    className="bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-700 transition-colors"
                  >
                    <div className="p-4 border-b border-zinc-800">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-white">{template.name}</h3>
                          <p className="text-sm text-gray-400 mt-1">{template.description || 'Sin descripción'}</p>
                        </div>
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            template.isActive
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-gray-500/20 text-gray-400'
                          }`}
                        >
                          {template.isActive ? 'Activa' : 'Inactiva'}
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-sm text-gray-300 mb-2">
                        <strong>Asunto:</strong> {template.subject}
                      </p>
                      {template.variables && template.variables.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-3">
                          {template.variables.slice(0, 4).map((variable) => (
                            <span
                              key={variable}
                              className="px-2 py-0.5 bg-zinc-800 text-gray-400 text-xs rounded"
                            >
                              {`{{${variable}}}`}
                            </span>
                          ))}
                          {template.variables.length > 4 && (
                            <span className="px-2 py-0.5 text-gray-500 text-xs">
                              +{template.variables.length - 4} más
                            </span>
                          )}
                        </div>
                      )}
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>v{template.version}</span>
                        <span>
                          {template.updatedAt
                            ? new Date(template.updatedAt).toLocaleDateString('es-ES')
                            : '-'}
                        </span>
                      </div>
                    </div>
                    <div className="p-4 border-t border-zinc-800 flex gap-2">
                      <button
                        onClick={() => setSelectedTemplate(template)}
                        className="flex-1 px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-sm rounded-lg transition-colors"
                      >
                        Vista previa
                      </button>
                      <Link
                        href={`/admin/emails/templates/${template.id}`}
                        className="flex-1 px-3 py-2 bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 text-sm rounded-lg text-center transition-colors"
                      >
                        Editar
                      </Link>
                      <button
                        onClick={() => handleToggleTemplate(template.id, template.isActive)}
                        className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                          template.isActive
                            ? 'bg-orange-600/20 hover:bg-orange-600/30 text-orange-400'
                            : 'bg-green-600/20 hover:bg-green-600/30 text-green-400'
                        }`}
                      >
                        {template.isActive ? '⏸️' : '▶️'}
                      </button>
                      <button
                        onClick={() => handleDeleteTemplate(template.id)}
                        className="px-3 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg text-sm transition-colors"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'send' && (
          <SendEmailPanel
            onSendBulk={async (data) => {
              await sendBulkEmail.mutateAsync(data);
              refetchEmails();
            }}
            onSendNewsletter={async (data) => {
              await sendNewsletter.mutateAsync(data);
              refetchEmails();
            }}
            isLoading={sendBulkEmail.isPending || sendNewsletter.isPending}
          />
        )}

        {activeTab === 'stats' && (
          <div className="space-y-6">
            {/* Period Selector */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4">
              <div className="flex items-center gap-4">
                <span className="text-gray-400">Período:</span>
                <select className="bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-white">
                  <option value="7">Últimos 7 días</option>
                  <option value="30" selected>Últimos 30 días</option>
                  <option value="90">Últimos 90 días</option>
                </select>
              </div>
            </div>

            {/* Stats Summary */}
            {loadingStats ? (
              <div className="text-center py-8 text-gray-400">Cargando estadísticas...</div>
            ) : statsData ? (
              <>
                {/* Type Breakdown */}
                {statsData.typeBreakdown && (
                  <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                    <h3 className="font-semibold text-white mb-4">Emails por Tipo</h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {Object.entries(statsData.typeBreakdown).map(([type, count]) => (
                        <div key={type} className="bg-zinc-800/50 rounded-xl p-4">
                          <p className="text-sm text-gray-400">{formatEmailType(type as EmailType)}</p>
                          <p className="text-2xl font-bold text-white">{count.toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Provider Breakdown */}
                {statsData.providerBreakdown && (
                  <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                    <h3 className="font-semibold text-white mb-4">Emails por Proveedor</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      {Object.entries(statsData.providerBreakdown).map(([provider, count]) => (
                        <div key={provider} className="bg-zinc-800/50 rounded-xl p-4">
                          <p className="text-sm text-gray-400 uppercase">{provider}</p>
                          <p className="text-2xl font-bold text-white">{count.toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-8 text-gray-400">No hay datos disponibles</div>
            )}
          </div>
        )}

        {/* Email Detail Modal */}
        {selectedEmail && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-auto">
              <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">Detalles del Email</h2>
                <button
                  onClick={() => setSelectedEmail(null)}
                  className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  ✕
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-400">De</label>
                    <p className="text-white">{selectedEmail.fromAddress}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Para</label>
                    <p className="text-white">{selectedEmail.toAddress}</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-400">Asunto</label>
                  <p className="text-white">{selectedEmail.subject}</p>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm text-gray-400">Tipo</label>
                    <p className="text-white">{formatEmailType(selectedEmail.emailType)}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Estado</label>
                    <p className={formatEmailStatus(selectedEmail.status).color}>
                      {formatEmailStatus(selectedEmail.status).label}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Prioridad</label>
                    <p className={formatPriority(selectedEmail.priority).color}>
                      {formatPriority(selectedEmail.priority).label}
                    </p>
                  </div>
                </div>
                {selectedEmail.errorMessage && (
                  <div className="bg-red-600/20 border border-red-600/30 rounded-xl p-4">
                    <label className="text-sm text-red-400">Error</label>
                    <p className="text-red-300">{selectedEmail.errorMessage}</p>
                  </div>
                )}
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="text-gray-400">Creado</label>
                    <p className="text-white">
                      {selectedEmail.createdAt
                        ? new Date(selectedEmail.createdAt).toLocaleString('es-ES')
                        : '-'}
                    </p>
                  </div>
                  {selectedEmail.sentAt && (
                    <div>
                      <label className="text-gray-400">Enviado</label>
                      <p className="text-white">{new Date(selectedEmail.sentAt).toLocaleString('es-ES')}</p>
                    </div>
                  )}
                  {selectedEmail.deliveredAt && (
                    <div>
                      <label className="text-gray-400">Entregado</label>
                      <p className="text-white">{new Date(selectedEmail.deliveredAt).toLocaleString('es-ES')}</p>
                    </div>
                  )}
                  {selectedEmail.openedAt && (
                    <div>
                      <label className="text-gray-400">Abierto</label>
                      <p className="text-white">{new Date(selectedEmail.openedAt).toLocaleString('es-ES')}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Template Preview Modal */}
        {selectedTemplate && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-3xl w-full max-h-[80vh] overflow-auto">
              <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">Vista Previa: {selectedTemplate.name}</h2>
                <button
                  onClick={() => setSelectedTemplate(null)}
                  className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  ✕
                </button>
              </div>
              <div className="p-6">
                <div className="mb-4">
                  <label className="text-sm text-gray-400">Asunto</label>
                  <p className="text-white font-medium">{selectedTemplate.subject}</p>
                </div>
                <div className="bg-white rounded-xl p-4 text-black">
                  <div
                    dangerouslySetInnerHTML={{ __html: selectedTemplate.htmlContent }}
                    className="prose max-w-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Componente para enviar emails
interface SendEmailPanelProps {
  onSendBulk: (data: Parameters<ReturnType<typeof useSendBulkEmail>['mutateAsync']>[0]) => Promise<void>;
  onSendNewsletter: (data: Parameters<ReturnType<typeof useSendNewsletter>['mutateAsync']>[0]) => Promise<void>;
  isLoading: boolean;
}

function SendEmailPanel({ onSendBulk, onSendNewsletter, isLoading }: SendEmailPanelProps) {
  const [sendType, setSendType] = useState<'bulk' | 'newsletter'>('bulk');
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [recipients, setRecipients] = useState('');

  const handleSend = async () => {
    if (!subject || !content) {
      alert('Por favor completa todos los campos');
      return;
    }

    try {
      if (sendType === 'bulk') {
        const recipientList = recipients
          .split('\n')
          .map((email) => email.trim())
          .filter((email) => email)
          .map((email) => ({ email }));

        if (recipientList.length === 0) {
          alert('Por favor agrega al menos un destinatario');
          return;
        }

        await onSendBulk({
          subject,
          template: 'custom',
          recipients: recipientList,
          baseContext: { htmlContent: content },
        });
      } else {
        await onSendNewsletter({
          subject,
          headline: subject,
          contentBlocks: [
            {
              type: 'article',
              title: subject,
              content,
            },
          ],
        });
      }

      // Reset form
      setSubject('');
      setContent('');
      setRecipients('');
      alert('Email enviado correctamente');
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Error al enviar el email');
    }
  };

  return (
    <div className="space-y-6">
      {/* Type Selector */}
      <div className="flex gap-4">
        <button
          onClick={() => setSendType('bulk')}
          className={`flex-1 p-4 rounded-xl border transition-colors ${
            sendType === 'bulk'
              ? 'bg-purple-600/20 border-purple-500 text-purple-400'
              : 'bg-zinc-900/50 border-zinc-800 text-gray-400 hover:border-zinc-700'
          }`}
        >
          <span className="text-2xl block mb-2">📧</span>
          <span className="font-medium">Email Masivo</span>
          <p className="text-sm opacity-70 mt-1">Envía a destinatarios específicos</p>
        </button>
        <button
          onClick={() => setSendType('newsletter')}
          className={`flex-1 p-4 rounded-xl border transition-colors ${
            sendType === 'newsletter'
              ? 'bg-purple-600/20 border-purple-500 text-purple-400'
              : 'bg-zinc-900/50 border-zinc-800 text-gray-400 hover:border-zinc-700'
          }`}
        >
          <span className="text-2xl block mb-2">📰</span>
          <span className="font-medium">Newsletter</span>
          <p className="text-sm opacity-70 mt-1">Envía a todos los suscriptores</p>
        </button>
      </div>

      {/* Form */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 space-y-4">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Asunto</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Asunto del email..."
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
          />
        </div>

        {sendType === 'bulk' && (
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Destinatarios (un email por línea)
            </label>
            <textarea
              value={recipients}
              onChange={(e) => setRecipients(e.target.value)}
              placeholder="email1@ejemplo.com&#10;email2@ejemplo.com&#10;..."
              rows={4}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 font-mono text-sm"
            />
          </div>
        )}

        <div>
          <label className="block text-sm text-gray-400 mb-2">Contenido (HTML)</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="<h1>Título</h1><p>Contenido del email...</p>"
            rows={8}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 font-mono text-sm"
          />
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleSend}
            disabled={isLoading}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-6 py-3 rounded-xl font-semibold transition-colors disabled:opacity-50"
          >
            {isLoading ? 'Enviando...' : `Enviar ${sendType === 'bulk' ? 'Email Masivo' : 'Newsletter'}`}
          </button>
        </div>
      </div>
    </div>
  );
}
