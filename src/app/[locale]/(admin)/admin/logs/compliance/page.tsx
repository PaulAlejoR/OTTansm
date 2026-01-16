'use client';

import { useState } from 'react';
import {
  FileBarChart,
  Download,
  RefreshCw,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  Shield,
  Users,
  Database,
  TrendingUp,
  Settings,
} from 'lucide-react';
import {
  useComplianceReports,
  useGenerateComplianceReport,
  useComplianceSettings,
  useUpdateComplianceSettings,
  useAuditSummary,
} from '@/hooks/api/useAudit';
import { AuditSeverity } from '@/types/audit.types';

const reportTypes = [
  { value: 'gdpr', label: 'Reporte GDPR', description: 'Solicitudes y cumplimiento RGPD', icon: FileText },
  { value: 'security', label: 'Reporte de Seguridad', description: 'Eventos y alertas de seguridad', icon: Shield },
  { value: 'access', label: 'Reporte de Accesos', description: 'Logs de acceso y autenticación', icon: Users },
  { value: 'data_inventory', label: 'Inventario de Datos', description: 'Categorización de datos almacenados', icon: Database },
  { value: 'breach', label: 'Reporte de Brechas', description: 'Incidentes de seguridad', icon: AlertCircle },
  { value: 'consent', label: 'Reporte de Consentimientos', description: 'Estado de consentimientos', icon: CheckCircle },
];

export default function CompliancePage() {
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [selectedReportType, setSelectedReportType] = useState('gdpr');
  const [dateRange, setDateRange] = useState({
    fromDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    toDate: new Date().toISOString().split('T')[0],
  });

  const { data: reports, isLoading, refetch } = useComplianceReports();
  const { data: settings } = useComplianceSettings();
  const { data: auditSummary } = useAuditSummary({ period: 'month' });
  
  const generateReport = useGenerateComplianceReport();
  const updateSettings = useUpdateComplianceSettings();

  const handleGenerate = async () => {
    await generateReport.mutateAsync({
      reportType: selectedReportType as 'gdpr' | 'security' | 'access' | 'data_inventory' | 'breach' | 'consent',
      fromDate: dateRange.fromDate,
      toDate: dateRange.toDate,
      format: 'pdf',
      includeDetails: true,
    });
    setShowGenerateModal(false);
    refetch();
  };

  const handleUpdateSettings = async (key: string, value: unknown) => {
    await updateSettings.mutateAsync({
      [key]: value,
    });
  };

  const getReportStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return (
          <span className="flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-green-500/20 text-green-400">
            <CheckCircle className="w-3 h-3" />
            Completado
          </span>
        );
      case 'generating':
      case 'pending':
        return (
          <span className="flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-blue-500/20 text-blue-400">
            <RefreshCw className="w-3 h-3 animate-spin" />
            Generando
          </span>
        );
      case 'failed':
        return (
          <span className="flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-red-500/20 text-red-400">
            <AlertCircle className="w-3 h-3" />
            Error
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <FileBarChart className="w-7 h-7 text-indigo-500" />
            Reportes de Compliance
          </h1>
          <p className="text-gray-400 mt-1">
            Generación y gestión de reportes de cumplimiento normativo
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowSettingsModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
          >
            <Settings className="w-4 h-4" />
            Configuración
          </button>
          <button
            onClick={() => setShowGenerateModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
          >
            <FileBarChart className="w-4 h-4" />
            Generar reporte
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 rounded-lg">
              <FileBarChart className="w-5 h-5 text-indigo-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Reportes generados</p>
              <p className="text-xl font-bold text-white">{reports?.data.length || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <TrendingUp className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Logs del mes</p>
              <p className="text-xl font-bold text-white">{auditSummary?.totalLogs || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Audit logging</p>
              <p className="text-xl font-bold text-white">
                {settings?.auditLoggingEnabled ? 'Activo' : 'Inactivo'}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <Clock className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-gray-400">GDPR plazo</p>
              <p className="text-xl font-bold text-white">{settings?.gdprResponseDays || 30} días</p>
            </div>
          </div>
        </div>
      </div>

      {/* Report Types Quick Actions */}
      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
        <h3 className="text-sm font-medium text-gray-400 mb-3">Generar reporte rápido</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {reportTypes.map((type) => (
            <button
              key={type.value}
              onClick={() => {
                setSelectedReportType(type.value);
                setShowGenerateModal(true);
              }}
              className="flex flex-col items-center p-4 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors text-center"
            >
              <type.icon className="w-6 h-6 text-indigo-400 mb-2" />
              <span className="text-sm text-white font-medium">{type.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Reports */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        <div className="p-4 border-b border-gray-700">
          <h3 className="text-lg font-semibold text-white">Reportes recientes</h3>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <RefreshCw className="w-8 h-8 text-indigo-500 animate-spin" />
          </div>
        ) : reports?.data.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <FileBarChart className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No hay reportes generados</p>
            <button
              onClick={() => setShowGenerateModal(true)}
              className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
            >
              Generar primer reporte
            </button>
          </div>
        ) : (
          <div className="divide-y divide-gray-700">
            {reports?.data.map((report) => {
              const reportType = reportTypes.find(t => t.value === report.reportType);
              
              return (
                <div key={report.id} className="p-4 hover:bg-gray-700/30">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {reportType && <reportType.icon className="w-5 h-5 text-indigo-400" />}
                      <div>
                        <h4 className="text-white font-medium">
                          {reportType?.label || report.reportType}
                        </h4>
                        <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(report.createdAt).toLocaleDateString()}
                          </span>
                          {report.completedAt && (
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {new Date(report.completedAt).toLocaleTimeString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      {getReportStatusBadge(report.status)}
                      {report.status === 'completed' && report.fileUrl && (
                        <a
                          href={report.fileUrl}
                          className="p-2 hover:bg-gray-600 rounded-lg transition-colors"
                          title="Descargar"
                          download
                        >
                          <Download className="w-4 h-4 text-green-400" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Generate Modal */}
      {showGenerateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">
              Generar reporte de compliance
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Tipo de reporte</label>
                <select
                  value={selectedReportType}
                  onChange={(e) => setSelectedReportType(e.target.value)}
                  className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-indigo-500 focus:outline-none"
                >
                  {reportTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Desde</label>
                  <input
                    type="date"
                    value={dateRange.fromDate}
                    onChange={(e) => setDateRange({ ...dateRange, fromDate: e.target.value })}
                    className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Hasta</label>
                  <input
                    type="date"
                    value={dateRange.toDate}
                    onChange={(e) => setDateRange({ ...dateRange, toDate: e.target.value })}
                    className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowGenerateModal(false)}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
              >
                Cancelar
              </button>
              <button
                onClick={handleGenerate}
                disabled={generateReport.isPending}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg disabled:opacity-50 flex items-center gap-2"
              >
                {generateReport.isPending && <RefreshCw className="w-4 h-4 animate-spin" />}
                Generar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettingsModal && settings && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">
              Configuración de Compliance
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Audit logging</p>
                  <p className="text-sm text-gray-400">Registrar todas las acciones</p>
                </div>
                <button
                  onClick={() => handleUpdateSettings('auditLoggingEnabled', !settings.auditLoggingEnabled)}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    settings.auditLoggingEnabled ? 'bg-green-500' : 'bg-gray-600'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.auditLoggingEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Consentimiento granular</p>
                  <p className="text-sm text-gray-400">Permisos detallados por tipo</p>
                </div>
                <button
                  onClick={() => handleUpdateSettings('granularConsentEnabled', !settings.granularConsentEnabled)}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    settings.granularConsentEnabled ? 'bg-green-500' : 'bg-gray-600'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.granularConsentEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Auto-notificar brechas</p>
                  <p className="text-sm text-gray-400">Alertas automáticas de seguridad</p>
                </div>
                <button
                  onClick={() => handleUpdateSettings('autoNotifyBreaches', !settings.autoNotifyBreaches)}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    settings.autoNotifyBreaches ? 'bg-green-500' : 'bg-gray-600'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.autoNotifyBreaches ? 'translate-x-6' : 'translate-x-1'
                  }`} />
                </button>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Retención de logs (días)</label>
                <input
                  type="number"
                  value={settings.logRetentionDays}
                  onChange={(e) => handleUpdateSettings('logRetentionDays', parseInt(e.target.value))}
                  className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Plazo respuesta GDPR (días)</label>
                <input
                  type="number"
                  value={settings.gdprResponseDays}
                  onChange={(e) => handleUpdateSettings('gdprResponseDays', parseInt(e.target.value))}
                  className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Umbral de alerta</label>
                <select
                  value={settings.alertSeverityThreshold}
                  onChange={(e) => handleUpdateSettings('alertSeverityThreshold', e.target.value)}
                  className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 border border-gray-600 focus:border-indigo-500 focus:outline-none"
                >
                  <option value={AuditSeverity.INFO}>Info</option>
                  <option value={AuditSeverity.WARNING}>Advertencia</option>
                  <option value={AuditSeverity.ERROR}>Error</option>
                  <option value={AuditSeverity.CRITICAL}>Crítico</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => setShowSettingsModal(false)}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
