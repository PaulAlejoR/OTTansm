/**
 * React Query Hooks para el módulo de Email
 * @module hooks/useEmail
 */

import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryOptions,
  type UseMutationOptions,
} from '@tanstack/react-query';
import { emailService } from '@/services/email';
import type {
  // Entities
  EmailEntity,
  EmailTemplateEntity,
  EmailStats,
  // DTOs - Envío
  SendEmailDto,
  SendWelcomeEmailDto,
  SendPasswordResetEmailDto,
  SendEmailVerificationDto,
  SendNotificationEmailDto,
  SendNotificationDigestDto,
  SendNewsletterDto,
  SendSubscriptionConfirmationDto,
  SendPaymentConfirmationDto,
  SendSecurityAlertDto,
  SendTwoFactorCodeDto,
  SendBulkEmailDto,
  // DTOs - Consulta
  QueryEmailsDto,
  EmailStatsQueryDto,
  // DTOs - Actualización
  MarkEmailBouncedDto,
  RetryEmailDto,
  CancelEmailDto,
  UnsubscribeDto,
  // DTOs - Plantillas
  CreateEmailTemplateDto,
  UpdateEmailTemplateDto,
  QueryEmailTemplatesDto,
  // Responses
  SendEmailResponse,
  BulkEmailResponse,
  NewsletterResponse,
  RetryEmailResponse,
  PaginatedEmailsResponse,
  PaginatedEmailTemplatesResponse,
} from '@/types/email.types';

// =============================================================================
// Query Keys
// =============================================================================

export const emailKeys = {
  all: ['emails'] as const,
  lists: () => [...emailKeys.all, 'list'] as const,
  list: (params?: QueryEmailsDto) => [...emailKeys.lists(), params] as const,
  details: () => [...emailKeys.all, 'detail'] as const,
  detail: (id: string) => [...emailKeys.details(), id] as const,
  stats: (params: EmailStatsQueryDto) => [...emailKeys.all, 'stats', params] as const,

  // Templates
  templates: ['email-templates'] as const,
  templateLists: () => [...emailKeys.templates, 'list'] as const,
  templateList: (params?: QueryEmailTemplatesDto) => [...emailKeys.templateLists(), params] as const,
  templateDetails: () => [...emailKeys.templates, 'detail'] as const,
  templateDetail: (id: string) => [...emailKeys.templateDetails(), id] as const,
  templateByName: (name: string) => [...emailKeys.templates, 'name', name] as const,
};

// =============================================================================
// QUERIES - Emails
// =============================================================================

/**
 * Hook para listar emails
 */
export function useEmails(
  params?: QueryEmailsDto,
  options?: Omit<UseQueryOptions<PaginatedEmailsResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: emailKeys.list(params),
    queryFn: () => emailService.getEmails(params),
    staleTime: 2 * 60 * 1000, // 2 minutos
    ...options,
  });
}

/**
 * Hook para obtener email por ID
 */
export function useEmail(
  id: string,
  options?: Omit<UseQueryOptions<EmailEntity, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: emailKeys.detail(id),
    queryFn: () => emailService.getEmailById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutos
    ...options,
  });
}

/**
 * Hook para obtener estadísticas de email
 */
export function useEmailStats(
  params: EmailStatsQueryDto,
  options?: Omit<UseQueryOptions<EmailStats, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: emailKeys.stats(params),
    queryFn: () => emailService.getEmailStats(params),
    staleTime: 5 * 60 * 1000, // 5 minutos
    ...options,
  });
}

// =============================================================================
// QUERIES - Templates
// =============================================================================

/**
 * Hook para listar plantillas
 */
export function useEmailTemplates(
  params?: QueryEmailTemplatesDto,
  options?: Omit<UseQueryOptions<PaginatedEmailTemplatesResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: emailKeys.templateList(params),
    queryFn: () => emailService.getTemplates(params),
    staleTime: 10 * 60 * 1000, // 10 minutos
    ...options,
  });
}

/**
 * Hook para obtener plantilla por ID
 */
export function useEmailTemplate(
  id: string,
  options?: Omit<UseQueryOptions<EmailTemplateEntity, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: emailKeys.templateDetail(id),
    queryFn: () => emailService.getTemplateById(id),
    enabled: !!id,
    staleTime: 10 * 60 * 1000, // 10 minutos
    ...options,
  });
}

/**
 * Hook para obtener plantilla por nombre
 */
export function useEmailTemplateByName(
  name: string,
  options?: Omit<UseQueryOptions<EmailTemplateEntity, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: emailKeys.templateByName(name),
    queryFn: () => emailService.getTemplateByName(name),
    enabled: !!name,
    staleTime: 10 * 60 * 1000, // 10 minutos
    ...options,
  });
}

// =============================================================================
// MUTATIONS - Envío de Emails Transaccionales
// =============================================================================

/**
 * Hook para enviar email genérico
 */
export function useSendEmail(
  options?: UseMutationOptions<SendEmailResponse, Error, SendEmailDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SendEmailDto) => emailService.sendEmail(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: emailKeys.lists() });
      queryClient.invalidateQueries({ queryKey: emailKeys.all });
    },
    ...options,
  });
}

/**
 * Hook para enviar email de bienvenida
 */
export function useSendWelcomeEmail(
  options?: UseMutationOptions<SendEmailResponse, Error, SendWelcomeEmailDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SendWelcomeEmailDto) => emailService.sendWelcomeEmail(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: emailKeys.lists() });
    },
    ...options,
  });
}

/**
 * Hook para enviar email de reseteo de contraseña
 */
export function useSendPasswordResetEmail(
  options?: UseMutationOptions<SendEmailResponse, Error, SendPasswordResetEmailDto>
) {
  return useMutation({
    mutationFn: (data: SendPasswordResetEmailDto) => emailService.sendPasswordResetEmail(data),
    ...options,
  });
}

/**
 * Hook para enviar email de verificación
 */
export function useSendEmailVerification(
  options?: UseMutationOptions<SendEmailResponse, Error, SendEmailVerificationDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SendEmailVerificationDto) => emailService.sendEmailVerification(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: emailKeys.lists() });
    },
    ...options,
  });
}

/**
 * Hook para enviar notificación por email
 */
export function useSendNotificationEmail(
  options?: UseMutationOptions<SendEmailResponse, Error, SendNotificationEmailDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SendNotificationEmailDto) => emailService.sendNotificationEmail(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: emailKeys.lists() });
    },
    ...options,
  });
}

/**
 * Hook para enviar digest de notificaciones
 */
export function useSendNotificationDigest(
  options?: UseMutationOptions<SendEmailResponse, Error, SendNotificationDigestDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SendNotificationDigestDto) => emailService.sendNotificationDigest(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: emailKeys.lists() });
    },
    ...options,
  });
}

/**
 * Hook para enviar alerta de seguridad
 */
export function useSendSecurityAlert(
  options?: UseMutationOptions<SendEmailResponse, Error, SendSecurityAlertDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SendSecurityAlertDto) => emailService.sendSecurityAlert(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: emailKeys.lists() });
    },
    ...options,
  });
}

/**
 * Hook para enviar código 2FA
 */
export function useSendTwoFactorCode(
  options?: UseMutationOptions<SendEmailResponse, Error, SendTwoFactorCodeDto>
) {
  return useMutation({
    mutationFn: (data: SendTwoFactorCodeDto) => emailService.sendTwoFactorCode(data),
    ...options,
  });
}

/**
 * Hook para enviar confirmación de suscripción
 */
export function useSendSubscriptionConfirmation(
  options?: UseMutationOptions<SendEmailResponse, Error, SendSubscriptionConfirmationDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SendSubscriptionConfirmationDto) => emailService.sendSubscriptionConfirmation(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: emailKeys.lists() });
    },
    ...options,
  });
}

/**
 * Hook para enviar confirmación de pago
 */
export function useSendPaymentConfirmation(
  options?: UseMutationOptions<SendEmailResponse, Error, SendPaymentConfirmationDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SendPaymentConfirmationDto) => emailService.sendPaymentConfirmation(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: emailKeys.lists() });
    },
    ...options,
  });
}

// =============================================================================
// MUTATIONS - Envío de Emails Masivos
// =============================================================================

/**
 * Hook para enviar email masivo
 */
export function useSendBulkEmail(
  options?: UseMutationOptions<BulkEmailResponse, Error, SendBulkEmailDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SendBulkEmailDto) => emailService.sendBulkEmail(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: emailKeys.all });
    },
    ...options,
  });
}

/**
 * Hook para enviar newsletter
 */
export function useSendNewsletter(
  options?: UseMutationOptions<NewsletterResponse, Error, SendNewsletterDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SendNewsletterDto) => emailService.sendNewsletter(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: emailKeys.all });
    },
    ...options,
  });
}

// =============================================================================
// MUTATIONS - Acciones de Email
// =============================================================================

/**
 * Hook para reintentar envío de email
 */
export function useRetryEmail(
  options?: UseMutationOptions<
    RetryEmailResponse,
    Error,
    { id: string; data?: Omit<RetryEmailDto, 'emailId'> }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => emailService.retryEmail(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: emailKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: emailKeys.lists() });
    },
    ...options,
  });
}

/**
 * Hook para cancelar email
 */
export function useCancelEmail(
  options?: UseMutationOptions<
    void,
    Error,
    { id: string; data?: Omit<CancelEmailDto, 'emailId'> }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => emailService.cancelEmail(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: emailKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: emailKeys.lists() });
    },
    ...options,
  });
}

// =============================================================================
// MUTATIONS - Tracking
// =============================================================================

/**
 * Hook para marcar email como entregado
 */
export function useMarkEmailDelivered(
  options?: UseMutationOptions<EmailEntity, Error, { id: string }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }) => emailService.markEmailDelivered(id),
    onSuccess: (data, variables) => {
      queryClient.setQueryData(emailKeys.detail(variables.id), data);
      queryClient.invalidateQueries({ queryKey: emailKeys.lists() });
    },
    ...options,
  });
}

/**
 * Hook para marcar email como rebotado
 */
export function useMarkEmailBounced(
  options?: UseMutationOptions<
    EmailEntity,
    Error,
    { id: string; data: Omit<MarkEmailBouncedDto, 'emailId'> }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => emailService.markEmailBounced(id, data),
    onSuccess: (data, variables) => {
      queryClient.setQueryData(emailKeys.detail(variables.id), data);
      queryClient.invalidateQueries({ queryKey: emailKeys.lists() });
      queryClient.invalidateQueries({ queryKey: emailKeys.all });
    },
    ...options,
  });
}

// =============================================================================
// MUTATIONS - Desuscripción
// =============================================================================

/**
 * Hook para procesar desuscripción
 */
export function useUnsubscribe(
  options?: UseMutationOptions<void, Error, UnsubscribeDto>
) {
  return useMutation({
    mutationFn: (data: UnsubscribeDto) => emailService.unsubscribe(data),
    ...options,
  });
}

// =============================================================================
// MUTATIONS - Plantillas
// =============================================================================

/**
 * Hook para crear plantilla
 */
export function useCreateEmailTemplate(
  options?: UseMutationOptions<EmailTemplateEntity, Error, CreateEmailTemplateDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateEmailTemplateDto) => emailService.createTemplate(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: emailKeys.templateLists() });
    },
    ...options,
  });
}

/**
 * Hook para actualizar plantilla
 */
export function useUpdateEmailTemplate(
  options?: UseMutationOptions<
    EmailTemplateEntity,
    Error,
    { id: string; data: UpdateEmailTemplateDto }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => emailService.updateTemplate(id, data),
    onSuccess: (data, variables) => {
      queryClient.setQueryData(emailKeys.templateDetail(variables.id), data);
      queryClient.invalidateQueries({ queryKey: emailKeys.templateLists() });
    },
    ...options,
  });
}

/**
 * Hook para eliminar plantilla
 */
export function useDeleteEmailTemplate(
  options?: UseMutationOptions<void, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => emailService.deleteTemplate(id),
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: emailKeys.templateDetail(id) });
      queryClient.invalidateQueries({ queryKey: emailKeys.templateLists() });
    },
    ...options,
  });
}

/**
 * Hook para activar/desactivar plantilla
 */
export function useToggleEmailTemplateStatus(
  options?: UseMutationOptions<
    EmailTemplateEntity,
    Error,
    { id: string; isActive: boolean }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isActive }) => emailService.toggleTemplateStatus(id, isActive),
    onSuccess: (data, variables) => {
      queryClient.setQueryData(emailKeys.templateDetail(variables.id), data);
      queryClient.invalidateQueries({ queryKey: emailKeys.templateLists() });
    },
    ...options,
  });
}

/**
 * Hook para preview de plantilla
 */
export function usePreviewEmailTemplate(
  options?: UseMutationOptions<
    { html: string; text?: string },
    Error,
    { id: string; context?: Record<string, unknown> }
  >
) {
  return useMutation({
    mutationFn: ({ id, context }) => emailService.previewTemplate(id, context),
    ...options,
  });
}

// =============================================================================
// Hook Combinado
// =============================================================================

/**
 * Hook que combina todas las funcionalidades de email
 */
export function useEmailModule() {
  const queryClient = useQueryClient();

  return {
    // Queries
    useEmails,
    useEmail,
    useEmailStats,
    useEmailTemplates,
    useEmailTemplate,
    useEmailTemplateByName,

    // Mutations - Envío transaccional
    useSendEmail,
    useSendWelcomeEmail,
    useSendPasswordResetEmail,
    useSendEmailVerification,
    useSendNotificationEmail,
    useSendNotificationDigest,
    useSendSecurityAlert,
    useSendTwoFactorCode,
    useSendSubscriptionConfirmation,
    useSendPaymentConfirmation,

    // Mutations - Envío masivo
    useSendBulkEmail,
    useSendNewsletter,

    // Mutations - Acciones
    useRetryEmail,
    useCancelEmail,
    useMarkEmailDelivered,
    useMarkEmailBounced,
    useUnsubscribe,

    // Mutations - Plantillas
    useCreateEmailTemplate,
    useUpdateEmailTemplate,
    useDeleteEmailTemplate,
    useToggleEmailTemplateStatus,
    usePreviewEmailTemplate,

    // Utilidades
    invalidateAllEmails: () => queryClient.invalidateQueries({ queryKey: emailKeys.all }),
    invalidateEmailLists: () => queryClient.invalidateQueries({ queryKey: emailKeys.lists() }),
    invalidateTemplates: () => queryClient.invalidateQueries({ queryKey: emailKeys.templates }),

    // Helpers del servicio
    formatEmailStatus: emailService.formatEmailStatus,
    formatEmailPriority: emailService.formatEmailPriority,
    formatEmailType: emailService.formatEmailType,
    canCancelEmail: emailService.canCancelEmail,
    canRetryEmail: emailService.canRetryEmail,
    getSuggestedPriority: emailService.getSuggestedPriority,
    isPublicEmailType: emailService.isPublicEmailType,
    getUnsubscribeUrl: emailService.getUnsubscribeUrl,
  };
}

export default useEmailModule;
