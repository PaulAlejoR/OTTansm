'use client';

import { useState } from 'react';
import {
  Trash2,
  Plus,
  Edit2,
  Clock,
  Archive,
  AlertTriangle,
  Play,
  Pause,
  RefreshCw,
  Database,
  Calendar,
  FileText,
  Eye,
  Check,
  X,
} from 'lucide-react';
import {
  useDataRetentionPolicies,
  useCreateRetentionPolicy,
  useUpdateRetentionPolicy,
  useDeleteRetentionPolicy,
  useExecuteRetentionPolicy,
  useRetentionPolicyPreview,
} from '@/hooks/api/useAudit';
import {
  DataCategory,
  DataRetentionPeriod,
  type IDataRetentionPolicy,
  type CreateDataRetentionPolicyDto,
} from '@/types/audit.types';
import { getRetentionPeriodLabel } from '@/services/audit/audit.api';

const dataCategoryLabels: Record<string, string> = {
  personal: 'Datos personales',
  financial: 'Datos financieros',
  behavioral: 'Datos de comportamiento',
  technical: 'Datos técnicos',
  content: 'Contenido',
  communication: 'Comunicaciones',
  authentication: 'Autenticación',
};

const expirationActionLabels: Record<string, { label: string; icon: React.ReactNode }> = {
  delete: { label: 'Eliminar', icon: <Trash2 className="w-4 h-4" /> },
  anonymize: { label: 'Anonimizar', icon: <FileText className="w-4 h-4" /> },
  archive: { label: 'Archivar', icon: <Archive className="w-4 h-4" /> },
  notify: { label: 'Notificar', icon: <AlertTriangle className="w-4 h-4" /> },
};

export default function DataRetentionPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedPolicy, setSelectedPolicy] = useState<IDataRetentionPolicy | null>(null);
  const [formData, setFormData] = useState<CreateDataRetentionPolicyDto>({
    name: '',
    dataCategory: DataCategory.PERSONAL,
    resourceType: '',
    retentionPeriod: DataRetentionPeriod.YEAR_1,
    description: '',
    legalBasis: '',
    expirationAction: 'delete',
    isActive: true,
  });

  const { data: policies, isLoading, error, refetch } = useDataRetentionPolicies();
  const createPolicy = useCreateRetentionPolicy();
  const updatePolicy = useUpdateRetentionPolicy();
  const deletePolicy = useDeleteRetentionPolicy();
  const executePolicy = useExecuteRetentionPolicy();
  const { data: previewData, isLoading: isPreviewLoading } = useRetentionPolicyPreview(
    selectedPolicy?.id || '',
    { enabled: !!selectedPolicy && showPreviewModal }
  );

  const handleCreate = async () => {
    await createPolicy.mutateAsync(formData);
    setShowCreateModal(false);
    resetForm();
  };

  const handleToggleActive = async (policy: IDataRetentionPolicy) => {
    await updatePolicy.mutateAsync({
      id: policy.id,
      data: { isActive: !policy.isActive },
    });
  };

  const handleDelete = async (id: string) => {
    if (confirm('¿Estás seguro de eliminar esta política?')) {
      await deletePolicy.mutateAsync(id);
    }
  };

  const handleExecute = async (policyId: string, dryRun: boolean = false) => {
    await executePolicy.mutateAsync({
      policyId,
      dryRun,
    });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      dataCategory: DataCategory.PERSONAL,
      resourceType: '',
      retentionPeriod: DataRetentionPeriod.YEAR_1,
      description: '',
      legalBasis: '',
      expirationAction: 'delete',
      isActive: true,
    });
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      personal: 'bg-blue-500/20 text-blue-400',
      financial: 'bg-green-500/20 text-green-400',
      behavioral: 'bg-purple-500/20 text-purple-400',
      technical: 'bg-gray-500/20 text-gray-400',
      content: 'bg-yellow-500/20 text-yellow-400',
      communication: 'bg-pink-500/20 text-pink-400',
      authentication: 'bg-red-500/20 text-red-400',
    };
    return colors[category] || colors.technical;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Database className="w-7 h-7 text-purple-500" />
            Políticas de Retención de Datos
          </h1>
          <p className="text-gray-400 mt-1">
            Gestión del ciclo de vida de los datos según RGPD
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => refetch()}
            className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Actualizar
          </button>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Nueva política
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <FileText className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Total políticas</p>
              <p className="text-xl font-bold text-white">{policies?.length || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <Play className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Activas</p>
              <p className="text-xl font-bold text-white">
                {policies?.filter(p => p.isActive).length || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-500/20 rounded-lg">
              <Pause className="w-5 h-5 text-yellow-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Pausadas</p>
              <p className="text-xl font-bold text-white">
                {policies?.filter(p => !p.isActive).length || 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Policies List */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <RefreshCw className="w-8 h-8 text-purple-500 animate-spin" />
          </div>
        ) : error ? (
          <div className="text-center py-12 text-red-400">
            Error al cargar políticas
          </div>
        ) : policies?.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <Database className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No hay políticas de retención configuradas</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="mt-4 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg"
            >
              Crear primera política
            </button>
          </div>
        ) : (
          <div className="divide-y divide-gray-700">
            {policies?.map((policy) => (
              <div
                key={policy.id}
                className={`p-4 hover:bg-gray-700/30 ${!policy.isActive ? 'opacity-60' : ''}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="text-white font-medium">{policy.name}</h3>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${getCategoryColor(policy.dataCategory)}`}>
                        {dataCategoryLabels[policy.dataCategory] || policy.dataCategory}
                      </span>
                      {!policy.isActive && (
                        <span className="px-2 py-0.5 rounded text-xs font-medium bg-gray-600 text-gray-300">
                          Pausada
                        </span>
                      )}
                    </div>
                    
                    {policy.description && (
                      <p className="text-gray-400 text-sm mt-1">{policy.description}</p>
                    )}
                    
                    <div className="flex items-center gap-6 mt-3 text-sm text-gray-400">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>Retención: {getRetentionPeriodLabel(policy.retentionPeriod)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {expirationActionLabels[policy.expirationAction]?.icon}
                        <span>Acción: {expirationActionLabels[policy.expirationAction]?.label}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Database className="w-4 h-4" />
                        <span>Recurso: {policy.resourceType}</span>
                      </div>
                      {policy.lastExecutedAt && (
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>Última ejecución: {new Date(policy.lastExecutedAt).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>
                    
                    {policy.legalBasis && (
                      <p className="text-xs text-gray-500 mt-2">
                        Base legal: {policy.legalBasis}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2 ml-4">
                    <button
                      onClick={() => {
                        setSelectedPolicy(policy);
                        setShowPreviewModal(true);
                      }}
                      className="p-2 hover:bg-gray-600 rounded-lg transition-colors"
                      title="Vista previa"
                    >
                      <Eye className="w-4 h-4 text-gray-400" />
                    </button>
                    <button
                      onClick={() => handleToggleActive(policy)}
                      className={`p-2 hover:bg-gray-600 rounded-lg transition-colors ${
                        policy.isActive ? 'text-green-400' : 'text-gray-400'
                      }`}
                      title={policy.isActive ? 'Pausar' : 'Activar'}
                    >
                      {policy.isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => handleExecute(policy.id, false)}
                      disabled={!policy.isActive}
                      className="px-3 py-1.5 text-xs bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded transition-colors"
                    >
                      Ejecutar
                    </button>
                    <button
                      onClick={() => handleDelete(policy.id)}
                      className="p-2 hover:bg-red-600/20 rounded-lg transition-colors"
                      title="Eliminar"
                    >
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-lg border border-gray-700 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold text-white mb-4">
              Nueva política de retención
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Nombre</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-purple-500 focus:outline-none"
                  placeholder="Ej: Retención de logs de acceso"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Categoría de datos</label>
                  <select
                    value={formData.dataCategory}
                    onChange={(e) => setFormData({ ...formData, dataCategory: e.target.value as DataCategory })}
                    className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-purple-500 focus:outline-none"
                  >
                    {Object.entries(dataCategoryLabels).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">Tipo de recurso</label>
                  <input
                    type="text"
                    value={formData.resourceType}
                    onChange={(e) => setFormData({ ...formData, resourceType: e.target.value })}
                    className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-purple-500 focus:outline-none"
                    placeholder="Ej: audit_log, user, video"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Período de retención</label>
                  <select
                    value={formData.retentionPeriod}
                    onChange={(e) => setFormData({ ...formData, retentionPeriod: e.target.value as DataRetentionPeriod })}
                    className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-purple-500 focus:outline-none"
                  >
                    {Object.values(DataRetentionPeriod).map((period) => (
                      <option key={period} value={period}>{getRetentionPeriodLabel(period)}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">Acción al expirar</label>
                  <select
                    value={formData.expirationAction}
                    onChange={(e) => setFormData({ ...formData, expirationAction: e.target.value as 'delete' | 'anonymize' | 'archive' | 'notify' })}
                    className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-purple-500 focus:outline-none"
                  >
                    <option value="delete">Eliminar</option>
                    <option value="anonymize">Anonimizar</option>
                    <option value="archive">Archivar</option>
                    <option value="notify">Notificar</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Descripción</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full h-20 bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-purple-500 focus:outline-none resize-none"
                  placeholder="Descripción de la política..."
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Base legal (opcional)</label>
                <input
                  type="text"
                  value={formData.legalBasis}
                  onChange={(e) => setFormData({ ...formData, legalBasis: e.target.value })}
                  className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-purple-500 focus:outline-none"
                  placeholder="Ej: RGPD Art. 17, Obligación legal..."
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="w-4 h-4 rounded bg-gray-700 border-gray-600 text-purple-500 focus:ring-purple-500"
                />
                <label htmlFor="isActive" className="text-sm text-gray-400">
                  Activar política inmediatamente
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setShowCreateModal(false);
                  resetForm();
                }}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
              >
                Cancelar
              </button>
              <button
                onClick={handleCreate}
                disabled={!formData.name || !formData.resourceType}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg disabled:opacity-50"
              >
                Crear política
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {showPreviewModal && selectedPolicy && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">
              Vista previa de ejecución
            </h3>
            
            <div className="mb-4">
              <p className="text-gray-400 text-sm">Política: {selectedPolicy.name}</p>
            </div>

            {isPreviewLoading ? (
              <div className="flex items-center justify-center py-8">
                <RefreshCw className="w-6 h-6 text-purple-500 animate-spin" />
              </div>
            ) : previewData ? (
              <div className="bg-gray-700/50 rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Registros afectados:</span>
                  <span className="text-white font-bold text-lg">{previewData.affectedRecords}</span>
                </div>
                <div>
                  <span className="text-gray-400">Categorías de datos:</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {previewData.dataCategories.map((cat) => (
                      <span key={cat} className={`px-2 py-1 rounded text-xs font-medium ${getCategoryColor(cat)}`}>
                        {dataCategoryLabels[cat] || cat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-gray-400 text-center py-4">No se pudo obtener la vista previa</p>
            )}

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setShowPreviewModal(false);
                  setSelectedPolicy(null);
                }}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
              >
                Cerrar
              </button>
              <button
                onClick={() => {
                  handleExecute(selectedPolicy.id, true);
                  setShowPreviewModal(false);
                  setSelectedPolicy(null);
                }}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg"
              >
                Ejecutar (simulación)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
