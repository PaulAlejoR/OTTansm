'use client';

import { useState } from 'react';
import {
  Shield,
  AlertTriangle,
  AlertCircle,
  CheckCircle,
  XCircle,
  Filter,
  Eye,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Clock,
  UserX,
  Lock,
  Wifi,
} from 'lucide-react';
import {
  useSecurityEvents,
  useSecurityEventsSummary,
  useResolveSecurityEvent,
  useEscalateSecurityEvent,
} from '@/hooks/api/useAudit';
import { AuditSeverity, type ISecurityEvent } from '@/types/audit.types';
import { getSeverityColor, formatRelativeDate } from '@/services/audit/audit.api';

export default function SecurityEventsPage() {
  const [page, setPage] = useState(1);
  const [severityFilter, setSeverityFilter] = useState<string>('');
  const [resolvedFilter, setResolvedFilter] = useState<string>('');
  const [selectedEvent, setSelectedEvent] = useState<ISecurityEvent | null>(null);
  const [actionTaken, setActionTaken] = useState('');
  const [showResolveModal, setShowResolveModal] = useState(false);

  const { data, isLoading, error, refetch } = useSecurityEvents({
    page,
    limit: 15,
    severity: severityFilter as AuditSeverity || undefined,
    resolved: resolvedFilter === '' ? undefined : resolvedFilter === 'true',
  });

  const { data: summaryData } = useSecurityEventsSummary({ period: 'week' });

  const resolveEvent = useResolveSecurityEvent();
  const escalateEvent = useEscalateSecurityEvent();

  const handleResolve = async () => {
    if (selectedEvent && actionTaken) {
      await resolveEvent.mutateAsync({
        id: selectedEvent.id,
        data: {
          actionTaken,
          resolved: true,
        },
      });
      setShowResolveModal(false);
      setSelectedEvent(null);
      setActionTaken('');
    }
  };

  const handleEscalate = async (event: ISecurityEvent) => {
    const newSeverity = event.severity === AuditSeverity.WARNING 
      ? AuditSeverity.ERROR 
      : AuditSeverity.CRITICAL;
    
    await escalateEvent.mutateAsync({
      id: event.id,
      data: {
        newSeverity,
        reason: 'Escalado manualmente por el administrador',
        sendUrgentNotification: newSeverity === AuditSeverity.CRITICAL,
      },
    });
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case AuditSeverity.CRITICAL:
        return <XCircle className="w-4 h-4" />;
      case AuditSeverity.ERROR:
        return <AlertCircle className="w-4 h-4" />;
      case AuditSeverity.WARNING:
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <CheckCircle className="w-4 h-4" />;
    }
  };

  const getEventTypeIcon = (eventType: string) => {
    if (eventType.includes('login') || eventType.includes('auth')) {
      return <UserX className="w-4 h-4" />;
    }
    if (eventType.includes('rate') || eventType.includes('ddos')) {
      return <Wifi className="w-4 h-4" />;
    }
    if (eventType.includes('access') || eventType.includes('permission')) {
      return <Lock className="w-4 h-4" />;
    }
    return <AlertTriangle className="w-4 h-4" />;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Shield className="w-7 h-7 text-red-500" />
            Eventos de Seguridad
          </h1>
          <p className="text-gray-400 mt-1">
            Monitoreo y gestión de alertas de seguridad
          </p>
        </div>
        <button
          onClick={() => refetch()}
          className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Actualizar
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-500/20 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Total eventos</p>
              <p className="text-xl font-bold text-white">
                {summaryData?.total || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-500/20 rounded-lg">
              <Clock className="w-5 h-5 text-yellow-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Sin resolver</p>
              <p className="text-xl font-bold text-white">
                {summaryData?.unresolved || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <XCircle className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Críticos</p>
              <p className="text-xl font-bold text-white">
                {summaryData?.bySeverity.find(s => s.severity === 'critical')?.count || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <TrendingUp className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Esta semana</p>
              <p className="text-xl font-bold text-white">
                {summaryData?.trend.reduce((acc, t) => acc + t.count, 0) || 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Severity Distribution */}
      {summaryData && (
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h3 className="text-sm font-medium text-gray-400 mb-3">Distribución por severidad</h3>
          <div className="flex gap-4">
            {summaryData.bySeverity.map((item) => (
              <div key={item.severity} className="flex items-center gap-2">
                <span className={`px-2 py-1 rounded text-xs font-medium ${getSeverityColor(item.severity)}`}>
                  {item.severity.toUpperCase()}
                </span>
                <span className="text-white font-medium">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
        <div className="flex items-center gap-4">
          <Filter className="w-5 h-5 text-gray-400" />
          
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-red-500 focus:outline-none"
          >
            <option value="">Todas las severidades</option>
            <option value={AuditSeverity.CRITICAL}>Crítico</option>
            <option value={AuditSeverity.ERROR}>Error</option>
            <option value={AuditSeverity.WARNING}>Advertencia</option>
            <option value={AuditSeverity.INFO}>Info</option>
          </select>

          <select
            value={resolvedFilter}
            onChange={(e) => setResolvedFilter(e.target.value)}
            className="bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-red-500 focus:outline-none"
          >
            <option value="">Todos los estados</option>
            <option value="false">Sin resolver</option>
            <option value="true">Resueltos</option>
          </select>
        </div>
      </div>

      {/* Events List */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <RefreshCw className="w-8 h-8 text-red-500 animate-spin" />
          </div>
        ) : error ? (
          <div className="text-center py-12 text-red-400">
            Error al cargar eventos de seguridad
          </div>
        ) : (
          <div className="divide-y divide-gray-700">
            {data?.data.map((event) => (
              <div
                key={event.id}
                className={`p-4 hover:bg-gray-700/30 ${
                  !event.resolved && event.severity === AuditSeverity.CRITICAL
                    ? 'bg-red-900/10 border-l-4 border-red-500'
                    : !event.resolved && event.severity === AuditSeverity.ERROR
                    ? 'bg-orange-900/10 border-l-4 border-orange-500'
                    : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${
                      event.severity === AuditSeverity.CRITICAL ? 'bg-red-500/20' :
                      event.severity === AuditSeverity.ERROR ? 'bg-orange-500/20' :
                      event.severity === AuditSeverity.WARNING ? 'bg-yellow-500/20' :
                      'bg-blue-500/20'
                    }`}>
                      {getEventTypeIcon(event.eventType)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-white font-medium">{event.eventType}</h4>
                        <span className={`flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${getSeverityColor(event.severity)}`}>
                          {getSeverityIcon(event.severity)}
                          {event.severity}
                        </span>
                        {event.requiresAction && !event.resolved && (
                          <span className="px-2 py-0.5 rounded text-xs font-medium bg-red-500/20 text-red-400">
                            Requiere acción
                          </span>
                        )}
                        {event.resolved && (
                          <span className="px-2 py-0.5 rounded text-xs font-medium bg-green-500/20 text-green-400">
                            Resuelto
                          </span>
                        )}
                      </div>
                      <p className="text-gray-400 text-sm mt-1">{event.description}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        <span>IP: {event.ipAddress || 'N/A'}</span>
                        {event.user && (
                          <span>Usuario: {event.user.username}</span>
                        )}
                        <span>{formatRelativeDate(event.createdAt)}</span>
                      </div>
                      {event.resolved && event.actionTaken && (
                        <div className="mt-2 p-2 bg-green-900/20 rounded text-xs text-green-400">
                          <strong>Acción tomada:</strong> {event.actionTaken}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      className="p-1.5 hover:bg-gray-600 rounded-lg transition-colors"
                      title="Ver detalles"
                    >
                      <Eye className="w-4 h-4 text-gray-400" />
                    </button>
                    
                    {!event.resolved && (
                      <>
                        <button
                          onClick={() => {
                            setSelectedEvent(event);
                            setShowResolveModal(true);
                          }}
                          className="px-3 py-1.5 text-xs bg-green-600 hover:bg-green-700 text-white rounded transition-colors"
                        >
                          Resolver
                        </button>
                        {event.severity !== AuditSeverity.CRITICAL && (
                          <button
                            onClick={() => handleEscalate(event)}
                            className="px-3 py-1.5 text-xs bg-orange-600 hover:bg-orange-700 text-white rounded transition-colors"
                          >
                            Escalar
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {data && data.totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-700">
            <div className="text-sm text-gray-400">
              Página {page} de {data.totalPages} ({data.total} eventos)
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-2 hover:bg-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPage(p => Math.min(data.totalPages, p + 1))}
                disabled={page === data.totalPages}
                className="p-2 hover:bg-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Resolve Modal */}
      {showResolveModal && selectedEvent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-2">
              Resolver evento de seguridad
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              {selectedEvent.eventType}: {selectedEvent.description}
            </p>
            <textarea
              value={actionTaken}
              onChange={(e) => setActionTaken(e.target.value)}
              placeholder="Describe la acción tomada para resolver este evento..."
              className="w-full h-32 bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-green-500 focus:outline-none resize-none"
            />
            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => {
                  setShowResolveModal(false);
                  setSelectedEvent(null);
                  setActionTaken('');
                }}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
              >
                Cancelar
              </button>
              <button
                onClick={handleResolve}
                disabled={!actionTaken.trim()}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg disabled:opacity-50"
              >
                Resolver
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
