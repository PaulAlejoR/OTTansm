/**
 * Audit API Service
 * Funciones de API para el módulo de auditoría y compliance
 */

import {
  type IAuditLog,
  type IAuditLogsResponse,
  type IAuditSummary,
  type IConsent,
  type IConsentCheckResponse,
  type IGDPRRequest,
  type IGDPRRequestsResponse,
  type IDataRetentionPolicy,
  type IRetentionExecutionResponse,
  type ISecurityEvent,
  type ISecurityEventsResponse,
  type IDataExportRequest,
  type IDataDeletionRequest,
  type IComplianceSettings,
  type IComplianceReportResponse,
  type CreateAuditLogDto,
  type CreateBulkAuditLogDto,
  type QueryAuditLogsDto,
  type CreateConsentDto,
  type WithdrawAllConsentsDto,
  type CreateGDPRRequestDto,
  type UpdateGDPRRequestStatusDto,
  type ExtendGDPRRequestDeadlineDto,
  type AssignGDPRRequestDto,
  type CreateDataRetentionPolicyDto,
  type UpdateDataRetentionPolicyDto,
  type ExecuteRetentionPolicyDto,
  type CreateSecurityEventDto,
  type ResolveSecurityEventDto,
  type EscalateSecurityEventDto,
  type QuerySecurityEventsDto,
  type RequestDataExportDto,
  type RequestDataDeletionDto,
  type GenerateComplianceReportDto,
  type UpdateComplianceSettingsDto,
  type GetAuditSummaryDto,
  ConsentType,
} from '@/types/audit.types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  const response = await fetch(url, config);

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'An error occurred' }));
    throw new Error(error.message || `HTTP error ${response.status}`);
  }

  // Handle empty responses
  const text = await response.text();
  if (!text) return {} as T;
  
  return JSON.parse(text);
}

function buildQueryString(params: Record<string, unknown> | object): string {
  const searchParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      if (Array.isArray(value)) {
        value.forEach(v => searchParams.append(key, String(v)));
      } else {
        searchParams.append(key, String(value));
      }
    }
  });
  
  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : '';
}

// ============================================================================
// AUDIT LOGS API
// ============================================================================

/**
 * Obtener logs de auditoría con filtros
 */
export async function getAuditLogs(params: QueryAuditLogsDto = {}): Promise<IAuditLogsResponse> {
  const query = buildQueryString(params);
  return apiRequest<IAuditLogsResponse>(`/audit/logs${query}`);
}

/**
 * Obtener un log de auditoría por ID
 */
export async function getAuditLogById(id: string): Promise<IAuditLog> {
  return apiRequest<IAuditLog>(`/audit/logs/${id}`);
}

/**
 * Crear un nuevo log de auditoría
 */
export async function createAuditLog(data: CreateAuditLogDto): Promise<IAuditLog> {
  return apiRequest<IAuditLog>('/audit/logs', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Crear múltiples logs de auditoría
 */
export async function createBulkAuditLogs(data: CreateBulkAuditLogDto): Promise<{ created: number }> {
  return apiRequest<{ created: number }>('/audit/logs/bulk', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Eliminar logs antiguos
 */
export async function purgeOldLogs(beforeDate: string): Promise<{ deleted: number }> {
  return apiRequest<{ deleted: number }>('/audit/logs/purge', {
    method: 'DELETE',
    body: JSON.stringify({ beforeDate }),
  });
}

/**
 * Exportar logs de auditoría
 */
export async function exportAuditLogs(
  params: QueryAuditLogsDto & { format?: 'csv' | 'json' }
): Promise<Blob> {
  const query = buildQueryString(params);
  const url = `${API_BASE_URL}/audit/logs/export${query}`;
  
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
    },
  });
  
  if (!response.ok) {
    throw new Error(`Export failed: ${response.statusText}`);
  }
  
  return response.blob();
}

/**
 * Obtener resumen de auditoría
 */
export async function getAuditSummary(params: GetAuditSummaryDto): Promise<IAuditSummary> {
  const query = buildQueryString(params);
  return apiRequest<IAuditSummary>(`/audit/summary${query}`);
}

// ============================================================================
// CONSENT API
// ============================================================================

/**
 * Obtener consentimientos de un usuario
 */
export async function getUserConsents(userId: string): Promise<IConsent[]> {
  return apiRequest<IConsent[]>(`/audit/consents/user/${userId}`);
}

/**
 * Verificar si el usuario tiene un consentimiento específico
 */
export async function checkConsent(
  userId: string,
  consentType: ConsentType
): Promise<IConsentCheckResponse> {
  return apiRequest<IConsentCheckResponse>(
    `/audit/consents/check?userId=${userId}&consentType=${consentType}`
  );
}

/**
 * Registrar o actualizar un consentimiento
 */
export async function saveConsent(data: CreateConsentDto): Promise<IConsent> {
  return apiRequest<IConsent>('/audit/consents', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Retirar un consentimiento específico
 */
export async function withdrawConsent(
  userId: string,
  consentType: ConsentType
): Promise<IConsent> {
  return apiRequest<IConsent>(`/audit/consents/withdraw`, {
    method: 'POST',
    body: JSON.stringify({ userId, consentType }),
  });
}

/**
 * Retirar todos los consentimientos de un usuario
 */
export async function withdrawAllConsents(data: WithdrawAllConsentsDto): Promise<{ withdrawn: number }> {
  return apiRequest<{ withdrawn: number }>('/audit/consents/withdraw-all', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Obtener historial de consentimientos
 */
export async function getConsentHistory(
  userId: string,
  consentType?: ConsentType
): Promise<IConsent[]> {
  const query = consentType ? `?consentType=${consentType}` : '';
  return apiRequest<IConsent[]>(`/audit/consents/history/${userId}${query}`);
}

// ============================================================================
// GDPR REQUESTS API
// ============================================================================

/**
 * Obtener solicitudes GDPR con filtros
 */
export async function getGDPRRequests(params: {
  page?: number;
  limit?: number;
  status?: string;
  requestType?: string;
  userId?: string;
  assignedTo?: string;
} = {}): Promise<IGDPRRequestsResponse> {
  const query = buildQueryString(params);
  return apiRequest<IGDPRRequestsResponse>(`/audit/gdpr/requests${query}`);
}

/**
 * Obtener una solicitud GDPR por ID
 */
export async function getGDPRRequestById(id: string): Promise<IGDPRRequest> {
  return apiRequest<IGDPRRequest>(`/audit/gdpr/requests/${id}`);
}

/**
 * Crear una nueva solicitud GDPR
 */
export async function createGDPRRequest(data: CreateGDPRRequestDto): Promise<IGDPRRequest> {
  return apiRequest<IGDPRRequest>('/audit/gdpr/requests', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Actualizar estado de solicitud GDPR
 */
export async function updateGDPRRequestStatus(
  id: string,
  data: UpdateGDPRRequestStatusDto
): Promise<IGDPRRequest> {
  return apiRequest<IGDPRRequest>(`/audit/gdpr/requests/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

/**
 * Asignar solicitud GDPR a un usuario
 */
export async function assignGDPRRequest(
  id: string,
  data: AssignGDPRRequestDto
): Promise<IGDPRRequest> {
  return apiRequest<IGDPRRequest>(`/audit/gdpr/requests/${id}/assign`, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Extender deadline de solicitud GDPR
 */
export async function extendGDPRRequestDeadline(
  id: string,
  data: ExtendGDPRRequestDeadlineDto
): Promise<IGDPRRequest> {
  return apiRequest<IGDPRRequest>(`/audit/gdpr/requests/${id}/extend-deadline`, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Verificar identidad para solicitud GDPR
 */
export async function verifyGDPRRequestIdentity(
  id: string,
  verified: boolean
): Promise<IGDPRRequest> {
  return apiRequest<IGDPRRequest>(`/audit/gdpr/requests/${id}/verify-identity`, {
    method: 'POST',
    body: JSON.stringify({ verified }),
  });
}

/**
 * Completar solicitud GDPR
 */
export async function completeGDPRRequest(
  id: string,
  notes?: string
): Promise<IGDPRRequest> {
  return apiRequest<IGDPRRequest>(`/audit/gdpr/requests/${id}/complete`, {
    method: 'POST',
    body: JSON.stringify({ notes }),
  });
}

/**
 * Rechazar solicitud GDPR
 */
export async function rejectGDPRRequest(
  id: string,
  reason: string
): Promise<IGDPRRequest> {
  return apiRequest<IGDPRRequest>(`/audit/gdpr/requests/${id}/reject`, {
    method: 'POST',
    body: JSON.stringify({ reason }),
  });
}

// ============================================================================
// DATA RETENTION API
// ============================================================================

/**
 * Obtener todas las políticas de retención
 */
export async function getDataRetentionPolicies(): Promise<IDataRetentionPolicy[]> {
  return apiRequest<IDataRetentionPolicy[]>('/audit/retention/policies');
}

/**
 * Obtener una política de retención por ID
 */
export async function getDataRetentionPolicyById(id: string): Promise<IDataRetentionPolicy> {
  return apiRequest<IDataRetentionPolicy>(`/audit/retention/policies/${id}`);
}

/**
 * Crear una nueva política de retención
 */
export async function createDataRetentionPolicy(
  data: CreateDataRetentionPolicyDto
): Promise<IDataRetentionPolicy> {
  return apiRequest<IDataRetentionPolicy>('/audit/retention/policies', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Actualizar una política de retención
 */
export async function updateDataRetentionPolicy(
  id: string,
  data: UpdateDataRetentionPolicyDto
): Promise<IDataRetentionPolicy> {
  return apiRequest<IDataRetentionPolicy>(`/audit/retention/policies/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

/**
 * Eliminar una política de retención
 */
export async function deleteDataRetentionPolicy(id: string): Promise<void> {
  await apiRequest<void>(`/audit/retention/policies/${id}`, {
    method: 'DELETE',
  });
}

/**
 * Ejecutar una política de retención
 */
export async function executeRetentionPolicy(
  data: ExecuteRetentionPolicyDto
): Promise<IRetentionExecutionResponse> {
  return apiRequest<IRetentionExecutionResponse>('/audit/retention/execute', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Vista previa de ejecución de política de retención
 */
export async function previewRetentionPolicyExecution(
  policyId: string
): Promise<{ affectedRecords: number; dataCategories: string[] }> {
  return apiRequest<{ affectedRecords: number; dataCategories: string[] }>(
    `/audit/retention/policies/${policyId}/preview`
  );
}

// ============================================================================
// SECURITY EVENTS API
// ============================================================================

/**
 * Obtener eventos de seguridad con filtros
 */
export async function getSecurityEvents(
  params: QuerySecurityEventsDto = {}
): Promise<ISecurityEventsResponse> {
  const query = buildQueryString(params);
  return apiRequest<ISecurityEventsResponse>(`/audit/security/events${query}`);
}

/**
 * Obtener un evento de seguridad por ID
 */
export async function getSecurityEventById(id: string): Promise<ISecurityEvent> {
  return apiRequest<ISecurityEvent>(`/audit/security/events/${id}`);
}

/**
 * Crear un evento de seguridad
 */
export async function createSecurityEvent(data: CreateSecurityEventDto): Promise<ISecurityEvent> {
  return apiRequest<ISecurityEvent>('/audit/security/events', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Resolver un evento de seguridad
 */
export async function resolveSecurityEvent(
  id: string,
  data: ResolveSecurityEventDto
): Promise<ISecurityEvent> {
  return apiRequest<ISecurityEvent>(`/audit/security/events/${id}/resolve`, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Escalar un evento de seguridad
 */
export async function escalateSecurityEvent(
  id: string,
  data: EscalateSecurityEventDto
): Promise<ISecurityEvent> {
  return apiRequest<ISecurityEvent>(`/audit/security/events/${id}/escalate`, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Obtener resumen de eventos de seguridad
 */
export async function getSecurityEventsSummary(params: {
  period?: 'day' | 'week' | 'month';
}): Promise<{
  total: number;
  unresolved: number;
  bySeverity: { severity: string; count: number }[];
  byType: { type: string; count: number }[];
  trend: { date: string; count: number }[];
}> {
  const query = buildQueryString(params);
  return apiRequest(`/audit/security/summary${query}`);
}

// ============================================================================
// DATA EXPORT / DELETION API
// ============================================================================

/**
 * Solicitar exportación de datos de usuario
 */
export async function requestDataExport(data: RequestDataExportDto): Promise<IDataExportRequest> {
  return apiRequest<IDataExportRequest>('/audit/data/export', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Obtener estado de solicitud de exportación
 */
export async function getDataExportStatus(requestId: string): Promise<IDataExportRequest> {
  return apiRequest<IDataExportRequest>(`/audit/data/export/${requestId}`);
}

/**
 * Solicitar eliminación de datos de usuario
 */
export async function requestDataDeletion(data: RequestDataDeletionDto): Promise<IDataDeletionRequest> {
  return apiRequest<IDataDeletionRequest>('/audit/data/deletion', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Obtener estado de solicitud de eliminación
 */
export async function getDataDeletionStatus(requestId: string): Promise<IDataDeletionRequest> {
  return apiRequest<IDataDeletionRequest>(`/audit/data/deletion/${requestId}`);
}

/**
 * Cancelar solicitud de eliminación
 */
export async function cancelDataDeletionRequest(requestId: string): Promise<IDataDeletionRequest> {
  return apiRequest<IDataDeletionRequest>(`/audit/data/deletion/${requestId}/cancel`, {
    method: 'POST',
  });
}

// ============================================================================
// COMPLIANCE REPORTS API
// ============================================================================

/**
 * Generar reporte de compliance
 */
export async function generateComplianceReport(
  data: GenerateComplianceReportDto
): Promise<IComplianceReportResponse> {
  return apiRequest<IComplianceReportResponse>('/audit/compliance/reports', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Obtener estado de reporte de compliance
 */
export async function getComplianceReportStatus(reportId: string): Promise<IComplianceReportResponse> {
  return apiRequest<IComplianceReportResponse>(`/audit/compliance/reports/${reportId}`);
}

/**
 * Listar reportes de compliance
 */
export async function listComplianceReports(params: {
  page?: number;
  limit?: number;
  reportType?: string;
} = {}): Promise<{ data: IComplianceReportResponse[]; total: number }> {
  const query = buildQueryString(params);
  return apiRequest(`/audit/compliance/reports${query}`);
}

// ============================================================================
// COMPLIANCE SETTINGS API
// ============================================================================

/**
 * Obtener configuración de compliance
 */
export async function getComplianceSettings(): Promise<IComplianceSettings> {
  return apiRequest<IComplianceSettings>('/audit/compliance/settings');
}

/**
 * Actualizar configuración de compliance
 */
export async function updateComplianceSettings(
  data: UpdateComplianceSettingsDto
): Promise<IComplianceSettings> {
  return apiRequest<IComplianceSettings>('/audit/compliance/settings', {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Formatear fecha de auditoría
 */
export function formatAuditDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

/**
 * Formatear fecha relativa
 */
export function formatRelativeDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return 'Hace unos segundos';
  if (diffMins < 60) return `Hace ${diffMins} minuto${diffMins > 1 ? 's' : ''}`;
  if (diffHours < 24) return `Hace ${diffHours} hora${diffHours > 1 ? 's' : ''}`;
  if (diffDays < 7) return `Hace ${diffDays} día${diffDays > 1 ? 's' : ''}`;
  
  return formatAuditDate(dateString);
}

/**
 * Obtener color por severidad
 */
export function getSeverityColor(severity: string): string {
  const colors: Record<string, string> = {
    debug: 'text-gray-500 bg-gray-100',
    info: 'text-blue-600 bg-blue-100',
    warning: 'text-yellow-600 bg-yellow-100',
    error: 'text-red-600 bg-red-100',
    critical: 'text-red-800 bg-red-200',
  };
  return colors[severity] || colors.info;
}

/**
 * Obtener color por estado GDPR
 */
export function getGDPRStatusColor(status: string): string {
  const colors: Record<string, string> = {
    pending: 'text-yellow-600 bg-yellow-100',
    in_progress: 'text-blue-600 bg-blue-100',
    completed: 'text-green-600 bg-green-100',
    rejected: 'text-red-600 bg-red-100',
    cancelled: 'text-gray-600 bg-gray-100',
  };
  return colors[status] || colors.pending;
}

/**
 * Obtener etiqueta de tipo GDPR
 */
export function getGDPRTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    access: 'Acceso a datos',
    rectification: 'Rectificación',
    erasure: 'Eliminación',
    restriction: 'Restricción',
    portability: 'Portabilidad',
    objection: 'Objeción',
  };
  return labels[type] || type;
}

/**
 * Obtener etiqueta de tipo de consentimiento
 */
export function getConsentTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    marketing: 'Marketing',
    analytics: 'Analíticas',
    third_party: 'Terceros',
    personalization: 'Personalización',
    cookies: 'Cookies',
    terms_of_service: 'Términos de servicio',
    privacy_policy: 'Política de privacidad',
    data_processing: 'Procesamiento de datos',
    newsletter: 'Newsletter',
  };
  return labels[type] || type;
}

/**
 * Obtener etiqueta de período de retención
 */
export function getRetentionPeriodLabel(period: string): string {
  const labels: Record<string, string> = {
    '7_days': '7 días',
    '30_days': '30 días',
    '90_days': '90 días',
    '180_days': '180 días',
    '1_year': '1 año',
    '2_years': '2 años',
    '5_years': '5 años',
    '7_years': '7 años',
    permanent: 'Permanente',
  };
  return labels[period] || period;
}
