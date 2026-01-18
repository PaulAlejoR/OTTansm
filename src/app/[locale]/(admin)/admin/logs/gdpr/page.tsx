'use client';

import { useState } from 'react';
import {
  FileUser,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Filter,
  Eye,
  UserCheck,
  Calendar,
  Download,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  useGDPRRequests,
  useUpdateGDPRRequestStatus,
  useCompleteGDPRRequest,
  useRejectGDPRRequest,
  useVerifyGDPRIdentity,
} from '@/hooks/api/useAudit';
import {
  GDPRRequestStatus,
  GDPRRequestType,
} from '@/types/audit.types';
import {
  getGDPRStatusColor,
  getGDPRTypeLabel,
} from '@/services/audit/audit.api';

export default function GDPRRequestsPage() {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<string>('');
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);

  const { data, isLoading, error, refetch } = useGDPRRequests({
    page,
    limit: 100,
    status: statusFilter || undefined,
    requestType: typeFilter || undefined,
  });

  const updateStatus = useUpdateGDPRRequestStatus();
  const completeRequest = useCompleteGDPRRequest();
  const rejectRequest = useRejectGDPRRequest();
  const verifyIdentity = useVerifyGDPRIdentity();

  const handleStartProcessing = async (id: string) => {
    await updateStatus.mutateAsync({
      id,
      data: { status: GDPRRequestStatus.IN_PROGRESS },
    });
  };

  const handleComplete = async (id: string) => {
    await completeRequest.mutateAsync({ id });
  };

  const handleReject = async () => {
    if (selectedRequest && rejectReason) {
      await rejectRequest.mutateAsync({
        id: selectedRequest,
        reason: rejectReason,
      });
      setShowRejectModal(false);
      setSelectedRequest(null);
      setRejectReason('');
    }
  };

  const handleVerifyIdentity = async (id: string, verified: boolean) => {
    await verifyIdentity.mutateAsync({ id, verified });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case GDPRRequestStatus.PENDING:
        return <Clock className="w-4 h-4" />;
      case GDPRRequestStatus.IN_PROGRESS:
        return <RefreshCw className="w-4 h-4 animate-spin" />;
      case GDPRRequestStatus.COMPLETED:
        return <CheckCircle className="w-4 h-4" />;
      case GDPRRequestStatus.REJECTED:
        return <XCircle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getDaysRemaining = (deadline: string) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diffMs = deadlineDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <FileUser className="w-7 h-7 text-blue-500" />
            Solicitudes GDPR
          </h1>
          <p className="text-gray-400 mt-1">
            Gestión de solicitudes de derechos de datos (RGPD)
          </p>
        </div>
        <button
          onClick={() => refetch()}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Actualizar
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-500/20 rounded-lg">
              <Clock className="w-5 h-5 text-yellow-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Pendientes</p>
              <p className="text-xl font-bold text-white">
                {data?.data.filter(r => r.status === GDPRRequestStatus.PENDING).length || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <RefreshCw className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">En proceso</p>
              <p className="text-xl font-bold text-white">
                {data?.data.filter(r => r.status === GDPRRequestStatus.IN_PROGRESS).length || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Completadas</p>
              <p className="text-xl font-bold text-white">
                {data?.data.filter(r => r.status === GDPRRequestStatus.COMPLETED).length || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-500/20 rounded-lg">
              <XCircle className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Rechazadas</p>
              <p className="text-xl font-bold text-white">
                {data?.data.filter(r => r.status === GDPRRequestStatus.REJECTED).length || 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
        <div className="flex items-center gap-4">
          <Filter className="w-5 h-5 text-gray-400" />
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-blue-500 focus:outline-none"
          >
            <option value="">Todos los estados</option>
            <option value={GDPRRequestStatus.PENDING}>Pendiente</option>
            <option value={GDPRRequestStatus.IN_PROGRESS}>En proceso</option>
            <option value={GDPRRequestStatus.COMPLETED}>Completada</option>
            <option value={GDPRRequestStatus.REJECTED}>Rechazada</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-blue-500 focus:outline-none"
          >
            <option value="">Todos los tipos</option>
            <option value={GDPRRequestType.ACCESS}>Acceso</option>
            <option value={GDPRRequestType.RECTIFICATION}>Rectificación</option>
            <option value={GDPRRequestType.ERASURE}>Eliminación</option>
            <option value={GDPRRequestType.PORTABILITY}>Portabilidad</option>
            <option value={GDPRRequestType.RESTRICTION}>Restricción</option>
            <option value={GDPRRequestType.OBJECTION}>Objeción</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <RefreshCw className="w-8 h-8 text-blue-500 animate-spin" />
          </div>
        ) : error ? (
          <div className="text-center py-12 text-red-400">
            Error al cargar solicitudes
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-700/50">
              <tr>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-400">ID</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-400">Usuario</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-400">Tipo</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-400">Estado</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-400">Identidad</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-400">Deadline</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-400">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {data?.data.map((request) => {
                const daysRemaining = getDaysRemaining(request.deadline);
                const isUrgent = daysRemaining <= 7 && request.status !== GDPRRequestStatus.COMPLETED;

                return (
                  <tr key={request.id} className="hover:bg-gray-700/30">
                    <td className="px-4 py-3 text-sm text-gray-300 font-mono">
                      {request.id.slice(0, 8)}...
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm text-white">{request.user?.username || 'N/A'}</div>
                      <div className="text-xs text-gray-400">{request.user?.email}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-purple-500/20 text-purple-400">
                        {getGDPRTypeLabel(request.requestType)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium w-fit ${getGDPRStatusColor(request.status)}`}>
                        {getStatusIcon(request.status)}
                        {request.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {request.identityVerified ? (
                        <span className="flex items-center gap-1 text-green-400 text-sm">
                          <UserCheck className="w-4 h-4" />
                          Verificada
                        </span>
                      ) : (
                        <button
                          onClick={() => handleVerifyIdentity(request.id, true)}
                          className="flex items-center gap-1 text-yellow-400 hover:text-yellow-300 text-sm"
                        >
                          <AlertCircle className="w-4 h-4" />
                          Verificar
                        </button>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className={`flex items-center gap-1 text-sm ${isUrgent ? 'text-red-400' : 'text-gray-400'}`}>
                        <Calendar className="w-4 h-4" />
                        {daysRemaining > 0 ? `${daysRemaining} días` : 'Vencido'}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          className="p-1.5 hover:bg-gray-600 rounded-lg transition-colors"
                          title="Ver detalles"
                        >
                          <Eye className="w-4 h-4 text-gray-400" />
                        </button>
                        
                        {request.status === GDPRRequestStatus.PENDING && (
                          <button
                            onClick={() => handleStartProcessing(request.id)}
                            className="px-2 py-1 text-xs bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
                          >
                            Iniciar
                          </button>
                        )}
                        
                        {request.status === GDPRRequestStatus.IN_PROGRESS && (
                          <>
                            <button
                              onClick={() => handleComplete(request.id)}
                              className="px-2 py-1 text-xs bg-green-600 hover:bg-green-700 text-white rounded transition-colors"
                            >
                              Completar
                            </button>
                            <button
                              onClick={() => {
                                setSelectedRequest(request.id);
                                setShowRejectModal(true);
                              }}
                              className="px-2 py-1 text-xs bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
                            >
                              Rechazar
                            </button>
                          </>
                        )}

                        {request.status === GDPRRequestStatus.COMPLETED && (
                          <button
                            className="p-1.5 hover:bg-gray-600 rounded-lg transition-colors"
                            title="Descargar datos"
                          >
                            <Download className="w-4 h-4 text-green-400" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}

        {/* Pagination */}
        {data && data.totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-700">
            <div className="text-sm text-gray-400">
              Página {page} de {data.totalPages} ({data.total} solicitudes)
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

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">
              Rechazar solicitud GDPR
            </h3>
            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Motivo del rechazo..."
              className="w-full h-32 bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-red-500 focus:outline-none resize-none"
            />
            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => {
                  setShowRejectModal(false);
                  setRejectReason('');
                }}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
              >
                Cancelar
              </button>
              <button
                onClick={handleReject}
                disabled={!rejectReason.trim()}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg disabled:opacity-50"
              >
                Rechazar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
