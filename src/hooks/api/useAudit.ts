/**
 * useAudit Hook
 * React Query hooks para el módulo de auditoría y compliance
 */

import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryOptions,
  type UseMutationOptions,
} from '@tanstack/react-query';

import {
  // API Functions
  getAuditLogs,
  getAuditLogById,
  createAuditLog,
  createBulkAuditLogs,
  exportAuditLogs,
  getAuditSummary,
  purgeOldLogs,
  getUserConsents,
  checkConsent,
  saveConsent,
  withdrawConsent,
  withdrawAllConsents,
  getConsentHistory,
  getGDPRRequests,
  getGDPRRequestById,
  createGDPRRequest,
  updateGDPRRequestStatus,
  assignGDPRRequest,
  extendGDPRRequestDeadline,
  verifyGDPRRequestIdentity,
  completeGDPRRequest,
  rejectGDPRRequest,
  getDataRetentionPolicies,
  getDataRetentionPolicyById,
  createDataRetentionPolicy,
  updateDataRetentionPolicy,
  deleteDataRetentionPolicy,
  executeRetentionPolicy,
  previewRetentionPolicyExecution,
  getSecurityEvents,
  getSecurityEventById,
  createSecurityEvent,
  resolveSecurityEvent,
  escalateSecurityEvent,
  getSecurityEventsSummary,
  requestDataExport,
  getDataExportStatus,
  requestDataDeletion,
  getDataDeletionStatus,
  cancelDataDeletionRequest,
  generateComplianceReport,
  getComplianceReportStatus,
  listComplianceReports,
  getComplianceSettings,
  updateComplianceSettings,
} from '@/services/audit/audit.api';

import type {
  IAuditLog,
  IAuditLogsResponse,
  IAuditSummary,
  IConsent,
  IConsentCheckResponse,
  IGDPRRequest,
  IGDPRRequestsResponse,
  IDataRetentionPolicy,
  IRetentionExecutionResponse,
  ISecurityEvent,
  ISecurityEventsResponse,
  IDataExportRequest,
  IDataDeletionRequest,
  IComplianceSettings,
  IComplianceReportResponse,
  CreateAuditLogDto,
  CreateBulkAuditLogDto,
  QueryAuditLogsDto,
  CreateConsentDto,
  WithdrawAllConsentsDto,
  CreateGDPRRequestDto,
  UpdateGDPRRequestStatusDto,
  ExtendGDPRRequestDeadlineDto,
  AssignGDPRRequestDto,
  CreateDataRetentionPolicyDto,
  UpdateDataRetentionPolicyDto,
  ExecuteRetentionPolicyDto,
  CreateSecurityEventDto,
  ResolveSecurityEventDto,
  EscalateSecurityEventDto,
  QuerySecurityEventsDto,
  RequestDataExportDto,
  RequestDataDeletionDto,
  GenerateComplianceReportDto,
  UpdateComplianceSettingsDto,
  GetAuditSummaryDto,
  ConsentType,
} from '@/types/audit.types';

// ============================================================================
// QUERY KEYS
// ============================================================================

export const auditKeys = {
  all: ['audit'] as const,
  
  // Audit Logs
  logs: () => [...auditKeys.all, 'logs'] as const,
  logsList: (filters: QueryAuditLogsDto) => [...auditKeys.logs(), 'list', filters] as const,
  logDetail: (id: string) => [...auditKeys.logs(), 'detail', id] as const,
  logsSummary: (params: GetAuditSummaryDto) => [...auditKeys.logs(), 'summary', params] as const,
  
  // Consents
  consents: () => [...auditKeys.all, 'consents'] as const,
  userConsents: (userId: string) => [...auditKeys.consents(), 'user', userId] as const,
  consentCheck: (userId: string, consentType: ConsentType) => 
    [...auditKeys.consents(), 'check', userId, consentType] as const,
  consentHistory: (userId: string, consentType?: ConsentType) => 
    [...auditKeys.consents(), 'history', userId, consentType] as const,
  
  // GDPR
  gdpr: () => [...auditKeys.all, 'gdpr'] as const,
  gdprRequests: (filters?: Record<string, unknown>) => [...auditKeys.gdpr(), 'requests', filters] as const,
  gdprRequestDetail: (id: string) => [...auditKeys.gdpr(), 'request', id] as const,
  
  // Data Retention
  retention: () => [...auditKeys.all, 'retention'] as const,
  retentionPolicies: () => [...auditKeys.retention(), 'policies'] as const,
  retentionPolicyDetail: (id: string) => [...auditKeys.retention(), 'policy', id] as const,
  retentionPreview: (policyId: string) => [...auditKeys.retention(), 'preview', policyId] as const,
  
  // Security Events
  security: () => [...auditKeys.all, 'security'] as const,
  securityEvents: (filters?: QuerySecurityEventsDto) => [...auditKeys.security(), 'events', filters] as const,
  securityEventDetail: (id: string) => [...auditKeys.security(), 'event', id] as const,
  securitySummary: (params?: { period?: string }) => [...auditKeys.security(), 'summary', params] as const,
  
  // Data Operations
  dataOps: () => [...auditKeys.all, 'data-ops'] as const,
  exportRequest: (id: string) => [...auditKeys.dataOps(), 'export', id] as const,
  deletionRequest: (id: string) => [...auditKeys.dataOps(), 'deletion', id] as const,
  
  // Compliance
  compliance: () => [...auditKeys.all, 'compliance'] as const,
  complianceSettings: () => [...auditKeys.compliance(), 'settings'] as const,
  complianceReports: (filters?: Record<string, unknown>) => [...auditKeys.compliance(), 'reports', filters] as const,
  complianceReportDetail: (id: string) => [...auditKeys.compliance(), 'report', id] as const,
};

// ============================================================================
// AUDIT LOGS HOOKS
// ============================================================================

/**
 * Hook para obtener logs de auditoría
 */
export function useAuditLogs(
  filters: QueryAuditLogsDto = {},
  options?: Omit<UseQueryOptions<IAuditLogsResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.logsList(filters),
    queryFn: () => getAuditLogs(filters),
    ...options,
  });
}

/**
 * Hook para obtener un log de auditoría por ID
 */
export function useAuditLog(
  id: string,
  options?: Omit<UseQueryOptions<IAuditLog>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.logDetail(id),
    queryFn: () => getAuditLogById(id),
    enabled: !!id,
    ...options,
  });
}

/**
 * Hook para obtener resumen de auditoría
 */
export function useAuditSummary(
  params: GetAuditSummaryDto,
  options?: Omit<UseQueryOptions<IAuditSummary>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.logsSummary(params),
    queryFn: () => getAuditSummary(params),
    ...options,
  });
}

/**
 * Hook para crear log de auditoría
 */
export function useCreateAuditLog(
  options?: UseMutationOptions<IAuditLog, Error, CreateAuditLogDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createAuditLog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: auditKeys.logs() });
    },
    ...options,
  });
}

/**
 * Hook para crear múltiples logs de auditoría
 */
export function useCreateBulkAuditLogs(
  options?: UseMutationOptions<{ created: number }, Error, CreateBulkAuditLogDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBulkAuditLogs,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: auditKeys.logs() });
    },
    ...options,
  });
}

/**
 * Hook para exportar logs de auditoría
 */
export function useExportAuditLogs(
  options?: UseMutationOptions<Blob, Error, QueryAuditLogsDto & { format?: 'csv' | 'json' }>
) {
  return useMutation({
    mutationFn: exportAuditLogs,
    ...options,
  });
}

/**
 * Hook para purgar logs antiguos
 */
export function usePurgeOldLogs(
  options?: UseMutationOptions<{ deleted: number }, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: purgeOldLogs,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: auditKeys.logs() });
    },
    ...options,
  });
}

// ============================================================================
// CONSENT HOOKS
// ============================================================================

/**
 * Hook para obtener consentimientos de un usuario
 */
export function useUserConsents(
  userId: string,
  options?: Omit<UseQueryOptions<IConsent[]>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.userConsents(userId),
    queryFn: () => getUserConsents(userId),
    enabled: !!userId,
    ...options,
  });
}

/**
 * Hook para verificar un consentimiento específico
 */
export function useCheckConsent(
  userId: string,
  consentType: ConsentType,
  options?: Omit<UseQueryOptions<IConsentCheckResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.consentCheck(userId, consentType),
    queryFn: () => checkConsent(userId, consentType),
    enabled: !!userId && !!consentType,
    ...options,
  });
}

/**
 * Hook para obtener historial de consentimientos
 */
export function useConsentHistory(
  userId: string,
  consentType?: ConsentType,
  options?: Omit<UseQueryOptions<IConsent[]>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.consentHistory(userId, consentType),
    queryFn: () => getConsentHistory(userId, consentType),
    enabled: !!userId,
    ...options,
  });
}

/**
 * Hook para guardar un consentimiento
 */
export function useSaveConsent(
  options?: UseMutationOptions<IConsent, Error, CreateConsentDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveConsent,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: auditKeys.userConsents(variables.userId) });
      queryClient.invalidateQueries({ 
        queryKey: auditKeys.consentCheck(variables.userId, variables.consentType) 
      });
    },
    ...options,
  });
}

/**
 * Hook para retirar un consentimiento
 */
export function useWithdrawConsent(
  options?: UseMutationOptions<IConsent, Error, { userId: string; consentType: ConsentType }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, consentType }) => withdrawConsent(userId, consentType),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: auditKeys.userConsents(variables.userId) });
      queryClient.invalidateQueries({ 
        queryKey: auditKeys.consentCheck(variables.userId, variables.consentType) 
      });
    },
    ...options,
  });
}

/**
 * Hook para retirar todos los consentimientos
 */
export function useWithdrawAllConsents(
  options?: UseMutationOptions<{ withdrawn: number }, Error, WithdrawAllConsentsDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: withdrawAllConsents,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: auditKeys.userConsents(variables.userId) });
    },
    ...options,
  });
}

// ============================================================================
// GDPR HOOKS
// ============================================================================

/**
 * Hook para obtener solicitudes GDPR
 */
export function useGDPRRequests(
  filters: {
    page?: number;
    limit?: number;
    status?: string;
    requestType?: string;
    userId?: string;
    assignedTo?: string;
  } = {},
  options?: Omit<UseQueryOptions<IGDPRRequestsResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.gdprRequests(filters),
    queryFn: () => getGDPRRequests(filters),
    ...options,
  });
}

/**
 * Hook para obtener una solicitud GDPR por ID
 */
export function useGDPRRequest(
  id: string,
  options?: Omit<UseQueryOptions<IGDPRRequest>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.gdprRequestDetail(id),
    queryFn: () => getGDPRRequestById(id),
    enabled: !!id,
    ...options,
  });
}

/**
 * Hook para crear solicitud GDPR
 */
export function useCreateGDPRRequest(
  options?: UseMutationOptions<IGDPRRequest, Error, CreateGDPRRequestDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createGDPRRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: auditKeys.gdprRequests() });
    },
    ...options,
  });
}

/**
 * Hook para actualizar estado de solicitud GDPR
 */
export function useUpdateGDPRRequestStatus(
  options?: UseMutationOptions<IGDPRRequest, Error, { id: string; data: UpdateGDPRRequestStatusDto }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => updateGDPRRequestStatus(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: auditKeys.gdprRequestDetail(variables.id) });
      queryClient.invalidateQueries({ queryKey: auditKeys.gdprRequests() });
    },
    ...options,
  });
}

/**
 * Hook para asignar solicitud GDPR
 */
export function useAssignGDPRRequest(
  options?: UseMutationOptions<IGDPRRequest, Error, { id: string; data: AssignGDPRRequestDto }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => assignGDPRRequest(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: auditKeys.gdprRequestDetail(variables.id) });
      queryClient.invalidateQueries({ queryKey: auditKeys.gdprRequests() });
    },
    ...options,
  });
}

/**
 * Hook para extender deadline de GDPR
 */
export function useExtendGDPRDeadline(
  options?: UseMutationOptions<IGDPRRequest, Error, { id: string; data: ExtendGDPRRequestDeadlineDto }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => extendGDPRRequestDeadline(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: auditKeys.gdprRequestDetail(variables.id) });
      queryClient.invalidateQueries({ queryKey: auditKeys.gdprRequests() });
    },
    ...options,
  });
}

/**
 * Hook para verificar identidad GDPR
 */
export function useVerifyGDPRIdentity(
  options?: UseMutationOptions<IGDPRRequest, Error, { id: string; verified: boolean }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, verified }) => verifyGDPRRequestIdentity(id, verified),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: auditKeys.gdprRequestDetail(variables.id) });
      queryClient.invalidateQueries({ queryKey: auditKeys.gdprRequests() });
    },
    ...options,
  });
}

/**
 * Hook para completar solicitud GDPR
 */
export function useCompleteGDPRRequest(
  options?: UseMutationOptions<IGDPRRequest, Error, { id: string; notes?: string }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, notes }) => completeGDPRRequest(id, notes),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: auditKeys.gdprRequestDetail(variables.id) });
      queryClient.invalidateQueries({ queryKey: auditKeys.gdprRequests() });
    },
    ...options,
  });
}

/**
 * Hook para rechazar solicitud GDPR
 */
export function useRejectGDPRRequest(
  options?: UseMutationOptions<IGDPRRequest, Error, { id: string; reason: string }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, reason }) => rejectGDPRRequest(id, reason),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: auditKeys.gdprRequestDetail(variables.id) });
      queryClient.invalidateQueries({ queryKey: auditKeys.gdprRequests() });
    },
    ...options,
  });
}

// ============================================================================
// DATA RETENTION HOOKS
// ============================================================================

/**
 * Hook para obtener políticas de retención
 */
export function useDataRetentionPolicies(
  options?: Omit<UseQueryOptions<IDataRetentionPolicy[]>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.retentionPolicies(),
    queryFn: getDataRetentionPolicies,
    ...options,
  });
}

/**
 * Hook para obtener una política de retención por ID
 */
export function useDataRetentionPolicy(
  id: string,
  options?: Omit<UseQueryOptions<IDataRetentionPolicy>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.retentionPolicyDetail(id),
    queryFn: () => getDataRetentionPolicyById(id),
    enabled: !!id,
    ...options,
  });
}

/**
 * Hook para vista previa de ejecución de política
 */
export function useRetentionPolicyPreview(
  policyId: string,
  options?: Omit<UseQueryOptions<{ affectedRecords: number; dataCategories: string[] }>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.retentionPreview(policyId),
    queryFn: () => previewRetentionPolicyExecution(policyId),
    enabled: !!policyId,
    ...options,
  });
}

/**
 * Hook para crear política de retención
 */
export function useCreateRetentionPolicy(
  options?: UseMutationOptions<IDataRetentionPolicy, Error, CreateDataRetentionPolicyDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createDataRetentionPolicy,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: auditKeys.retentionPolicies() });
    },
    ...options,
  });
}

/**
 * Hook para actualizar política de retención
 */
export function useUpdateRetentionPolicy(
  options?: UseMutationOptions<IDataRetentionPolicy, Error, { id: string; data: UpdateDataRetentionPolicyDto }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => updateDataRetentionPolicy(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: auditKeys.retentionPolicyDetail(variables.id) });
      queryClient.invalidateQueries({ queryKey: auditKeys.retentionPolicies() });
    },
    ...options,
  });
}

/**
 * Hook para eliminar política de retención
 */
export function useDeleteRetentionPolicy(
  options?: UseMutationOptions<void, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteDataRetentionPolicy,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: auditKeys.retentionPolicies() });
    },
    ...options,
  });
}

/**
 * Hook para ejecutar política de retención
 */
export function useExecuteRetentionPolicy(
  options?: UseMutationOptions<IRetentionExecutionResponse, Error, ExecuteRetentionPolicyDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: executeRetentionPolicy,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: auditKeys.retentionPolicies() });
    },
    ...options,
  });
}

// ============================================================================
// SECURITY EVENTS HOOKS
// ============================================================================

/**
 * Hook para obtener eventos de seguridad
 */
export function useSecurityEvents(
  filters: QuerySecurityEventsDto = {},
  options?: Omit<UseQueryOptions<ISecurityEventsResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.securityEvents(filters),
    queryFn: () => getSecurityEvents(filters),
    ...options,
  });
}

/**
 * Hook para obtener un evento de seguridad por ID
 */
export function useSecurityEvent(
  id: string,
  options?: Omit<UseQueryOptions<ISecurityEvent>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.securityEventDetail(id),
    queryFn: () => getSecurityEventById(id),
    enabled: !!id,
    ...options,
  });
}

/**
 * Hook para obtener resumen de eventos de seguridad
 */
export function useSecurityEventsSummary(
  params: { period?: 'day' | 'week' | 'month' } = {},
  options?: Omit<UseQueryOptions<{
    total: number;
    unresolved: number;
    bySeverity: { severity: string; count: number }[];
    byType: { type: string; count: number }[];
    trend: { date: string; count: number }[];
  }>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.securitySummary(params),
    queryFn: () => getSecurityEventsSummary(params),
    ...options,
  });
}

/**
 * Hook para crear evento de seguridad
 */
export function useCreateSecurityEvent(
  options?: UseMutationOptions<ISecurityEvent, Error, CreateSecurityEventDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSecurityEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: auditKeys.securityEvents() });
      queryClient.invalidateQueries({ queryKey: auditKeys.securitySummary() });
    },
    ...options,
  });
}

/**
 * Hook para resolver evento de seguridad
 */
export function useResolveSecurityEvent(
  options?: UseMutationOptions<ISecurityEvent, Error, { id: string; data: ResolveSecurityEventDto }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => resolveSecurityEvent(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: auditKeys.securityEventDetail(variables.id) });
      queryClient.invalidateQueries({ queryKey: auditKeys.securityEvents() });
      queryClient.invalidateQueries({ queryKey: auditKeys.securitySummary() });
    },
    ...options,
  });
}

/**
 * Hook para escalar evento de seguridad
 */
export function useEscalateSecurityEvent(
  options?: UseMutationOptions<ISecurityEvent, Error, { id: string; data: EscalateSecurityEventDto }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => escalateSecurityEvent(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: auditKeys.securityEventDetail(variables.id) });
      queryClient.invalidateQueries({ queryKey: auditKeys.securityEvents() });
      queryClient.invalidateQueries({ queryKey: auditKeys.securitySummary() });
    },
    ...options,
  });
}

// ============================================================================
// DATA OPERATIONS HOOKS
// ============================================================================

/**
 * Hook para solicitar exportación de datos
 */
export function useRequestDataExport(
  options?: UseMutationOptions<IDataExportRequest, Error, RequestDataExportDto>
) {
  return useMutation({
    mutationFn: requestDataExport,
    ...options,
  });
}

/**
 * Hook para obtener estado de exportación
 */
export function useDataExportStatus(
  requestId: string,
  options?: Omit<UseQueryOptions<IDataExportRequest>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.exportRequest(requestId),
    queryFn: () => getDataExportStatus(requestId),
    enabled: !!requestId,
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      if (status === 'pending' || status === 'processing') {
        return 5000; // Poll every 5 seconds while processing
      }
      return false;
    },
    ...options,
  });
}

/**
 * Hook para solicitar eliminación de datos
 */
export function useRequestDataDeletion(
  options?: UseMutationOptions<IDataDeletionRequest, Error, RequestDataDeletionDto>
) {
  return useMutation({
    mutationFn: requestDataDeletion,
    ...options,
  });
}

/**
 * Hook para obtener estado de eliminación
 */
export function useDataDeletionStatus(
  requestId: string,
  options?: Omit<UseQueryOptions<IDataDeletionRequest>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.deletionRequest(requestId),
    queryFn: () => getDataDeletionStatus(requestId),
    enabled: !!requestId,
    ...options,
  });
}

/**
 * Hook para cancelar eliminación de datos
 */
export function useCancelDataDeletion(
  options?: UseMutationOptions<IDataDeletionRequest, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelDataDeletionRequest,
    onSuccess: (_, requestId) => {
      queryClient.invalidateQueries({ queryKey: auditKeys.deletionRequest(requestId) });
    },
    ...options,
  });
}

// ============================================================================
// COMPLIANCE HOOKS
// ============================================================================

/**
 * Hook para obtener configuración de compliance
 */
export function useComplianceSettings(
  options?: Omit<UseQueryOptions<IComplianceSettings>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.complianceSettings(),
    queryFn: getComplianceSettings,
    ...options,
  });
}

/**
 * Hook para actualizar configuración de compliance
 */
export function useUpdateComplianceSettings(
  options?: UseMutationOptions<IComplianceSettings, Error, UpdateComplianceSettingsDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateComplianceSettings,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: auditKeys.complianceSettings() });
    },
    ...options,
  });
}

/**
 * Hook para generar reporte de compliance
 */
export function useGenerateComplianceReport(
  options?: UseMutationOptions<IComplianceReportResponse, Error, GenerateComplianceReportDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: generateComplianceReport,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: auditKeys.complianceReports() });
    },
    ...options,
  });
}

/**
 * Hook para obtener estado de reporte
 */
export function useComplianceReportStatus(
  reportId: string,
  options?: Omit<UseQueryOptions<IComplianceReportResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.complianceReportDetail(reportId),
    queryFn: () => getComplianceReportStatus(reportId),
    enabled: !!reportId,
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      if (status === 'pending' || status === 'generating') {
        return 5000;
      }
      return false;
    },
    ...options,
  });
}

/**
 * Hook para listar reportes de compliance
 */
export function useComplianceReports(
  filters: { page?: number; limit?: number; reportType?: string } = {},
  options?: Omit<UseQueryOptions<{ data: IComplianceReportResponse[]; total: number }>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: auditKeys.complianceReports(filters),
    queryFn: () => listComplianceReports(filters),
    ...options,
  });
}
