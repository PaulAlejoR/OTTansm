/**
 * API Service para el módulo de Email
 * Basado en docs/model/EMAIL.md
 */

import { ApiClient } from '@/lib/api/client';
import type {
  // Types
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
  MarkEmailDeliveredDto,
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
// API Client
// =============================================================================

const emailApiClient = new ApiClient(
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'
);

/**
 * Función para obtener el token del localStorage y configurarlo
 */
function ensureAuthToken() {
  if (typeof window !== 'undefined') {
    let token = localStorage.getItem('accessToken');

    if (!token) {
      const authState = localStorage.getItem('auth-storage');
      if (authState) {
        try {
          const parsed = JSON.parse(authState);
          token = parsed?.state?.accessToken;
        } catch (error) {
          console.error('Error parsing auth token:', error);
        }
      }
    }

    if (token) {
      emailApiClient.setAuthToken(token);
    }
  }
}

// Configurar token al inicio
ensureAuthToken();

/**
 * Helper para construir query strings
 */
function buildQueryString(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value));
    }
  });
  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : '';
}

// =============================================================================
// Base URLs
// =============================================================================
const EMAILS_URL = '/emails';
const ADMIN_EMAILS_URL = '/admin/emails';
const TEMPLATES_URL = '/admin/email-templates';

// =============================================================================
// API Service
// =============================================================================

export const emailApi = {
  // ===========================================================================
  // Configuración
  // ===========================================================================

  /**
   * Configurar token de autenticación
   */
  setAuthToken(token: string) {
    emailApiClient.setAuthToken(token);
  },

  // ===========================================================================
  // ENVÍO DE EMAILS - Transaccionales
  // ===========================================================================

  /**
   * Enviar email genérico (Admin)
   */
  async sendEmail(data: SendEmailDto): Promise<SendEmailResponse> {
    ensureAuthToken();
    const response = await emailApiClient.post<SendEmailResponse>(
      `${EMAILS_URL}/send`,
      data
    );
    return response.data!;
  },

  /**
   * Enviar email de bienvenida (Admin)
   */
  async sendWelcomeEmail(data: SendWelcomeEmailDto): Promise<SendEmailResponse> {
    ensureAuthToken();
    const response = await emailApiClient.post<SendEmailResponse>(
      `${EMAILS_URL}/send/welcome`,
      data
    );
    return response.data!;
  },

  /**
   * Enviar email de reseteo de contraseña (Público)
   */
  async sendPasswordResetEmail(data: SendPasswordResetEmailDto): Promise<SendEmailResponse> {
    const response = await emailApiClient.post<SendEmailResponse>(
      `${EMAILS_URL}/send/password-reset`,
      data
    );
    return response.data!;
  },

  /**
   * Enviar email de verificación (User, Admin)
   */
  async sendEmailVerification(data: SendEmailVerificationDto): Promise<SendEmailResponse> {
    ensureAuthToken();
    const response = await emailApiClient.post<SendEmailResponse>(
      `${EMAILS_URL}/send/verification`,
      data
    );
    return response.data!;
  },

  /**
   * Enviar notificación por email (Admin)
   */
  async sendNotificationEmail(data: SendNotificationEmailDto): Promise<SendEmailResponse> {
    ensureAuthToken();
    const response = await emailApiClient.post<SendEmailResponse>(
      `${EMAILS_URL}/send/notification`,
      data
    );
    return response.data!;
  },

  /**
   * Enviar digest de notificaciones (Admin)
   */
  async sendNotificationDigest(data: SendNotificationDigestDto): Promise<SendEmailResponse> {
    ensureAuthToken();
    const response = await emailApiClient.post<SendEmailResponse>(
      `${EMAILS_URL}/send/notification-digest`,
      data
    );
    return response.data!;
  },

  /**
   * Enviar alerta de seguridad (Admin, SuperAdmin)
   */
  async sendSecurityAlert(data: SendSecurityAlertDto): Promise<SendEmailResponse> {
    ensureAuthToken();
    const response = await emailApiClient.post<SendEmailResponse>(
      `${EMAILS_URL}/send/security-alert`,
      data
    );
    return response.data!;
  },

  /**
   * Enviar código 2FA (Público)
   */
  async sendTwoFactorCode(data: SendTwoFactorCodeDto): Promise<SendEmailResponse> {
    const response = await emailApiClient.post<SendEmailResponse>(
      `${EMAILS_URL}/send/two-factor-code`,
      data
    );
    return response.data!;
  },

  /**
   * Enviar confirmación de suscripción (Admin, SuperAdmin)
   */
  async sendSubscriptionConfirmation(data: SendSubscriptionConfirmationDto): Promise<SendEmailResponse> {
    ensureAuthToken();
    const response = await emailApiClient.post<SendEmailResponse>(
      `${EMAILS_URL}/send/subscription-confirmation`,
      data
    );
    return response.data!;
  },

  /**
   * Enviar confirmación de pago (Admin, SuperAdmin)
   */
  async sendPaymentConfirmation(data: SendPaymentConfirmationDto): Promise<SendEmailResponse> {
    ensureAuthToken();
    const response = await emailApiClient.post<SendEmailResponse>(
      `${EMAILS_URL}/send/payment-confirmation`,
      data
    );
    return response.data!;
  },

  // ===========================================================================
  // ENVÍO DE EMAILS - Masivos
  // ===========================================================================

  /**
   * Enviar email masivo (Admin)
   */
  async sendBulkEmail(data: SendBulkEmailDto): Promise<BulkEmailResponse> {
    ensureAuthToken();
    const response = await emailApiClient.post<BulkEmailResponse>(
      `${EMAILS_URL}/send/bulk`,
      data
    );
    return response.data!;
  },

  /**
   * Enviar newsletter (Admin)
   */
  async sendNewsletter(data: SendNewsletterDto): Promise<NewsletterResponse> {
    ensureAuthToken();
    const response = await emailApiClient.post<NewsletterResponse>(
      `${EMAILS_URL}/send/newsletter`,
      data
    );
    return response.data!;
  },

  // ===========================================================================
  // CONSULTA DE EMAILS
  // ===========================================================================

  /**
   * Listar emails (Admin)
   */
  async getEmails(params?: QueryEmailsDto): Promise<PaginatedEmailsResponse> {
    ensureAuthToken();
    const queryString = params ? buildQueryString(params as unknown as Record<string, unknown>) : '';
    const response = await emailApiClient.get<PaginatedEmailsResponse>(
      `${EMAILS_URL}${queryString}`
    );
    return response.data!;
  },

  /**
   * Obtener email por ID (Admin)
   */
  async getEmailById(id: string): Promise<EmailEntity> {
    ensureAuthToken();
    const response = await emailApiClient.get<EmailEntity>(
      `${EMAILS_URL}/${id}`
    );
    return response.data!;
  },

  /**
   * Obtener estadísticas de email (Admin)
   */
  async getEmailStats(params: EmailStatsQueryDto): Promise<EmailStats> {
    ensureAuthToken();
    const queryString = buildQueryString(params as unknown as Record<string, unknown>);
    const response = await emailApiClient.get<EmailStats>(
      `${EMAILS_URL}/stats${queryString}`
    );
    return response.data!;
  },

  // ===========================================================================
  // ACCIONES DE EMAIL
  // ===========================================================================

  /**
   * Reintentar envío de email (Admin)
   */
  async retryEmail(id: string, data?: Omit<RetryEmailDto, 'emailId'>): Promise<RetryEmailResponse> {
    ensureAuthToken();
    const response = await emailApiClient.post<RetryEmailResponse>(
      `${EMAILS_URL}/${id}/retry`,
      data || {}
    );
    return response.data!;
  },

  /**
   * Cancelar email en cola (Admin)
   */
  async cancelEmail(id: string, data?: Omit<CancelEmailDto, 'emailId'>): Promise<void> {
    ensureAuthToken();
    await emailApiClient.post(`${EMAILS_URL}/${id}/cancel`, data || {});
  },

  // ===========================================================================
  // TRACKING
  // ===========================================================================

  /**
   * Marcar email como entregado (Admin)
   */
  async markEmailDelivered(id: string, data?: Omit<MarkEmailDeliveredDto, 'emailId'>): Promise<EmailEntity> {
    ensureAuthToken();
    const response = await emailApiClient.put<EmailEntity>(
      `${EMAILS_URL}/${id}/delivered`,
      data || {}
    );
    return response.data!;
  },

  /**
   * Marcar email como rebotado (Admin)
   */
  async markEmailBounced(id: string, data: Omit<MarkEmailBouncedDto, 'emailId'>): Promise<EmailEntity> {
    ensureAuthToken();
    const response = await emailApiClient.put<EmailEntity>(
      `${EMAILS_URL}/${id}/bounced`,
      data
    );
    return response.data!;
  },

  // ===========================================================================
  // DESUSCRIPCIÓN
  // ===========================================================================

  /**
   * Procesar desuscripción (Público)
   */
  async unsubscribe(data: UnsubscribeDto): Promise<void> {
    await emailApiClient.post(`${EMAILS_URL}/unsubscribe`, data);
  },

  /**
   * Obtener página de desuscripción (Público)
   */
  getUnsubscribeUrl(token: string): string {
    return `${process.env.NEXT_PUBLIC_API_URL}${EMAILS_URL}/unsubscribe/${token}`;
  },

  // ===========================================================================
  // PLANTILLAS DE EMAIL (Admin)
  // ===========================================================================

  /**
   * Listar plantillas
   */
  async getTemplates(params?: QueryEmailTemplatesDto): Promise<PaginatedEmailTemplatesResponse> {
    ensureAuthToken();
    const queryString = params ? buildQueryString(params as unknown as Record<string, unknown>) : '';
    const response = await emailApiClient.get<PaginatedEmailTemplatesResponse>(
      `${TEMPLATES_URL}${queryString}`
    );
    return response.data!;
  },

  /**
   * Obtener plantilla por ID
   */
  async getTemplateById(id: string): Promise<EmailTemplateEntity> {
    ensureAuthToken();
    const response = await emailApiClient.get<EmailTemplateEntity>(
      `${TEMPLATES_URL}/${id}`
    );
    return response.data!;
  },

  /**
   * Obtener plantilla por nombre
   */
  async getTemplateByName(name: string): Promise<EmailTemplateEntity> {
    ensureAuthToken();
    const response = await emailApiClient.get<EmailTemplateEntity>(
      `${TEMPLATES_URL}/name/${name}`
    );
    return response.data!;
  },

  /**
   * Crear plantilla
   */
  async createTemplate(data: CreateEmailTemplateDto): Promise<EmailTemplateEntity> {
    ensureAuthToken();
    const response = await emailApiClient.post<EmailTemplateEntity>(
      TEMPLATES_URL,
      data
    );
    return response.data!;
  },

  /**
   * Actualizar plantilla
   */
  async updateTemplate(id: string, data: UpdateEmailTemplateDto): Promise<EmailTemplateEntity> {
    ensureAuthToken();
    const response = await emailApiClient.patch<EmailTemplateEntity>(
      `${TEMPLATES_URL}/${id}`,
      data
    );
    return response.data!;
  },

  /**
   * Eliminar plantilla
   */
  async deleteTemplate(id: string): Promise<void> {
    ensureAuthToken();
    await emailApiClient.delete(`${TEMPLATES_URL}/${id}`);
  },

  /**
   * Activar/desactivar plantilla
   */
  async toggleTemplateStatus(id: string, isActive: boolean): Promise<EmailTemplateEntity> {
    ensureAuthToken();
    const response = await emailApiClient.patch<EmailTemplateEntity>(
      `${TEMPLATES_URL}/${id}`,
      { isActive }
    );
    return response.data!;
  },

  /**
   * Preview de plantilla
   */
  async previewTemplate(id: string, context?: Record<string, unknown>): Promise<{ html: string; text?: string }> {
    ensureAuthToken();
    const response = await emailApiClient.post<{ html: string; text?: string }>(
      `${TEMPLATES_URL}/${id}/preview`,
      { context: context || {} }
    );
    return response.data!;
  },
};

export default emailApi;
