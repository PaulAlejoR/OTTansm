/**
 * Service Layer para el módulo de Email
 * Proporciona caché y lógica de negocio adicional
 */

import { emailApi } from './email.api';
import {
  EmailType,
  EmailStatus,
  EmailPriority,
} from '@/types/email.types';
import type {
  EmailEntity,
  EmailTemplateEntity,
  EmailStats,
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
  QueryEmailsDto,
  EmailStatsQueryDto,
  MarkEmailDeliveredDto,
  MarkEmailBouncedDto,
  RetryEmailDto,
  CancelEmailDto,
  UnsubscribeDto,
  CreateEmailTemplateDto,
  UpdateEmailTemplateDto,
  QueryEmailTemplatesDto,
  SendEmailResponse,
  BulkEmailResponse,
  NewsletterResponse,
  RetryEmailResponse,
  PaginatedEmailsResponse,
  PaginatedEmailTemplatesResponse,
} from '@/types/email.types';

// =============================================================================
// Cache Configuration
// =============================================================================

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  expiry: number;
}

const CACHE_TTL = {
  EMAIL_DETAIL: 5 * 60 * 1000,         // 5 minutos
  EMAIL_LIST: 2 * 60 * 1000,           // 2 minutos
  EMAIL_STATS: 5 * 60 * 1000,          // 5 minutos
  TEMPLATE_LIST: 10 * 60 * 1000,       // 10 minutos
  TEMPLATE_DETAIL: 10 * 60 * 1000,     // 10 minutos
};

const cache = new Map<string, CacheEntry<unknown>>();

/**
 * Helper para obtener datos de caché
 */
function getCached<T>(key: string): T | null {
  const entry = cache.get(key) as CacheEntry<T> | undefined;
  if (!entry) return null;

  if (Date.now() > entry.timestamp + entry.expiry) {
    cache.delete(key);
    return null;
  }

  return entry.data;
}

/**
 * Helper para guardar datos en caché
 */
function setCache<T>(key: string, data: T, ttl: number): void {
  cache.set(key, {
    data,
    timestamp: Date.now(),
    expiry: ttl,
  });
}

/**
 * Invalidar caché por patrón
 */
function invalidateCache(pattern: string): void {
  const keys = Array.from(cache.keys());
  keys.forEach((key) => {
    if (key.includes(pattern)) {
      cache.delete(key);
    }
  });
}

// =============================================================================
// Email Service
// =============================================================================

export const emailService = {
  // ===========================================================================
  // Configuración
  // ===========================================================================

  /**
   * Configurar token de autenticación
   */
  setAuthToken(token: string) {
    emailApi.setAuthToken(token);
  },

  /**
   * Limpiar toda la caché
   */
  clearCache(): void {
    cache.clear();
  },

  /**
   * Invalidar caché de emails
   */
  invalidateEmailCache(): void {
    invalidateCache('email');
  },

  /**
   * Invalidar caché de templates
   */
  invalidateTemplateCache(): void {
    invalidateCache('template');
  },

  // ===========================================================================
  // ENVÍO DE EMAILS - Transaccionales
  // ===========================================================================

  /**
   * Enviar email genérico
   */
  async sendEmail(data: SendEmailDto): Promise<SendEmailResponse> {
    const result = await emailApi.sendEmail(data);
    invalidateCache('email_list');
    invalidateCache('email_stats');
    return result;
  },

  /**
   * Enviar email de bienvenida
   */
  async sendWelcomeEmail(data: SendWelcomeEmailDto): Promise<SendEmailResponse> {
    const result = await emailApi.sendWelcomeEmail(data);
    invalidateCache('email_list');
    invalidateCache('email_stats');
    return result;
  },

  /**
   * Enviar email de reseteo de contraseña
   */
  async sendPasswordResetEmail(data: SendPasswordResetEmailDto): Promise<SendEmailResponse> {
    return emailApi.sendPasswordResetEmail(data);
  },

  /**
   * Enviar email de verificación
   */
  async sendEmailVerification(data: SendEmailVerificationDto): Promise<SendEmailResponse> {
    const result = await emailApi.sendEmailVerification(data);
    invalidateCache('email_list');
    return result;
  },

  /**
   * Enviar notificación por email
   */
  async sendNotificationEmail(data: SendNotificationEmailDto): Promise<SendEmailResponse> {
    const result = await emailApi.sendNotificationEmail(data);
    invalidateCache('email_list');
    return result;
  },

  /**
   * Enviar digest de notificaciones
   */
  async sendNotificationDigest(data: SendNotificationDigestDto): Promise<SendEmailResponse> {
    const result = await emailApi.sendNotificationDigest(data);
    invalidateCache('email_list');
    return result;
  },

  /**
   * Enviar alerta de seguridad
   */
  async sendSecurityAlert(data: SendSecurityAlertDto): Promise<SendEmailResponse> {
    const result = await emailApi.sendSecurityAlert(data);
    invalidateCache('email_list');
    return result;
  },

  /**
   * Enviar código 2FA
   */
  async sendTwoFactorCode(data: SendTwoFactorCodeDto): Promise<SendEmailResponse> {
    return emailApi.sendTwoFactorCode(data);
  },

  /**
   * Enviar confirmación de suscripción
   */
  async sendSubscriptionConfirmation(data: SendSubscriptionConfirmationDto): Promise<SendEmailResponse> {
    const result = await emailApi.sendSubscriptionConfirmation(data);
    invalidateCache('email_list');
    return result;
  },

  /**
   * Enviar confirmación de pago
   */
  async sendPaymentConfirmation(data: SendPaymentConfirmationDto): Promise<SendEmailResponse> {
    const result = await emailApi.sendPaymentConfirmation(data);
    invalidateCache('email_list');
    return result;
  },

  // ===========================================================================
  // ENVÍO DE EMAILS - Masivos
  // ===========================================================================

  /**
   * Enviar email masivo
   */
  async sendBulkEmail(data: SendBulkEmailDto): Promise<BulkEmailResponse> {
    const result = await emailApi.sendBulkEmail(data);
    invalidateCache('email_list');
    invalidateCache('email_stats');
    return result;
  },

  /**
   * Enviar newsletter
   */
  async sendNewsletter(data: SendNewsletterDto): Promise<NewsletterResponse> {
    const result = await emailApi.sendNewsletter(data);
    invalidateCache('email_list');
    invalidateCache('email_stats');
    return result;
  },

  // ===========================================================================
  // CONSULTA DE EMAILS
  // ===========================================================================

  /**
   * Listar emails con caché
   */
  async getEmails(params?: QueryEmailsDto): Promise<PaginatedEmailsResponse> {
    const cacheKey = `email_list_${JSON.stringify(params || {})}`;
    const cached = getCached<PaginatedEmailsResponse>(cacheKey);
    if (cached) return cached;

    const result = await emailApi.getEmails(params);
    setCache(cacheKey, result, CACHE_TTL.EMAIL_LIST);
    return result;
  },

  /**
   * Obtener email por ID con caché
   */
  async getEmailById(id: string): Promise<EmailEntity> {
    const cacheKey = `email_detail_${id}`;
    const cached = getCached<EmailEntity>(cacheKey);
    if (cached) return cached;

    const result = await emailApi.getEmailById(id);
    setCache(cacheKey, result, CACHE_TTL.EMAIL_DETAIL);
    return result;
  },

  /**
   * Obtener estadísticas con caché
   */
  async getEmailStats(params: EmailStatsQueryDto): Promise<EmailStats> {
    const cacheKey = `email_stats_${JSON.stringify(params)}`;
    const cached = getCached<EmailStats>(cacheKey);
    if (cached) return cached;

    const result = await emailApi.getEmailStats(params);
    setCache(cacheKey, result, CACHE_TTL.EMAIL_STATS);
    return result;
  },

  // ===========================================================================
  // ACCIONES DE EMAIL
  // ===========================================================================

  /**
   * Reintentar envío de email
   */
  async retryEmail(id: string, data?: Omit<RetryEmailDto, 'emailId'>): Promise<RetryEmailResponse> {
    const result = await emailApi.retryEmail(id, data);
    cache.delete(`email_detail_${id}`);
    invalidateCache('email_list');
    invalidateCache('email_stats');
    return result;
  },

  /**
   * Cancelar email en cola
   */
  async cancelEmail(id: string, data?: Omit<CancelEmailDto, 'emailId'>): Promise<void> {
    await emailApi.cancelEmail(id, data);
    cache.delete(`email_detail_${id}`);
    invalidateCache('email_list');
  },

  // ===========================================================================
  // TRACKING
  // ===========================================================================

  /**
   * Marcar email como entregado
   */
  async markEmailDelivered(id: string, data?: Omit<MarkEmailDeliveredDto, 'emailId'>): Promise<EmailEntity> {
    const result = await emailApi.markEmailDelivered(id, data);
    cache.delete(`email_detail_${id}`);
    invalidateCache('email_list');
    setCache(`email_detail_${id}`, result, CACHE_TTL.EMAIL_DETAIL);
    return result;
  },

  /**
   * Marcar email como rebotado
   */
  async markEmailBounced(id: string, data: Omit<MarkEmailBouncedDto, 'emailId'>): Promise<EmailEntity> {
    const result = await emailApi.markEmailBounced(id, data);
    cache.delete(`email_detail_${id}`);
    invalidateCache('email_list');
    invalidateCache('email_stats');
    setCache(`email_detail_${id}`, result, CACHE_TTL.EMAIL_DETAIL);
    return result;
  },

  // ===========================================================================
  // DESUSCRIPCIÓN
  // ===========================================================================

  /**
   * Procesar desuscripción
   */
  async unsubscribe(data: UnsubscribeDto): Promise<void> {
    await emailApi.unsubscribe(data);
  },

  /**
   * Obtener URL de desuscripción
   */
  getUnsubscribeUrl(token: string): string {
    return emailApi.getUnsubscribeUrl(token);
  },

  // ===========================================================================
  // PLANTILLAS DE EMAIL
  // ===========================================================================

  /**
   * Listar plantillas con caché
   */
  async getTemplates(params?: QueryEmailTemplatesDto): Promise<PaginatedEmailTemplatesResponse> {
    const cacheKey = `template_list_${JSON.stringify(params || {})}`;
    const cached = getCached<PaginatedEmailTemplatesResponse>(cacheKey);
    if (cached) return cached;

    const result = await emailApi.getTemplates(params);
    setCache(cacheKey, result, CACHE_TTL.TEMPLATE_LIST);
    return result;
  },

  /**
   * Obtener plantilla por ID con caché
   */
  async getTemplateById(id: string): Promise<EmailTemplateEntity> {
    const cacheKey = `template_detail_${id}`;
    const cached = getCached<EmailTemplateEntity>(cacheKey);
    if (cached) return cached;

    const result = await emailApi.getTemplateById(id);
    setCache(cacheKey, result, CACHE_TTL.TEMPLATE_DETAIL);
    return result;
  },

  /**
   * Obtener plantilla por nombre con caché
   */
  async getTemplateByName(name: string): Promise<EmailTemplateEntity> {
    const cacheKey = `template_name_${name}`;
    const cached = getCached<EmailTemplateEntity>(cacheKey);
    if (cached) return cached;

    const result = await emailApi.getTemplateByName(name);
    setCache(cacheKey, result, CACHE_TTL.TEMPLATE_DETAIL);
    return result;
  },

  /**
   * Crear plantilla
   */
  async createTemplate(data: CreateEmailTemplateDto): Promise<EmailTemplateEntity> {
    const result = await emailApi.createTemplate(data);
    invalidateCache('template_list');
    return result;
  },

  /**
   * Actualizar plantilla
   */
  async updateTemplate(id: string, data: UpdateEmailTemplateDto): Promise<EmailTemplateEntity> {
    const result = await emailApi.updateTemplate(id, data);
    cache.delete(`template_detail_${id}`);
    invalidateCache(`template_name`);
    invalidateCache('template_list');
    setCache(`template_detail_${id}`, result, CACHE_TTL.TEMPLATE_DETAIL);
    return result;
  },

  /**
   * Eliminar plantilla
   */
  async deleteTemplate(id: string): Promise<void> {
    await emailApi.deleteTemplate(id);
    cache.delete(`template_detail_${id}`);
    invalidateCache('template_name');
    invalidateCache('template_list');
  },

  /**
   * Activar/desactivar plantilla
   */
  async toggleTemplateStatus(id: string, isActive: boolean): Promise<EmailTemplateEntity> {
    const result = await emailApi.toggleTemplateStatus(id, isActive);
    cache.delete(`template_detail_${id}`);
    invalidateCache('template_list');
    setCache(`template_detail_${id}`, result, CACHE_TTL.TEMPLATE_DETAIL);
    return result;
  },

  /**
   * Preview de plantilla
   */
  async previewTemplate(id: string, context?: Record<string, unknown>): Promise<{ html: string; text?: string }> {
    return emailApi.previewTemplate(id, context);
  },

  // ===========================================================================
  // UTILIDADES
  // ===========================================================================

  /**
   * Verificar si un tipo de email requiere autenticación
   */
  isPublicEmailType(type: EmailType): boolean {
    const publicTypes: EmailType[] = [
      EmailType.PASSWORD_RESET,
      EmailType.TWO_FACTOR_CODE,
    ];
    return publicTypes.includes(type);
  },

  /**
   * Obtener prioridad sugerida para tipo de email
   */
  getSuggestedPriority(type: EmailType): EmailPriority {
    const criticalTypes: EmailType[] = [
      EmailType.SECURITY_ALERT,
      EmailType.TWO_FACTOR_CODE,
      EmailType.PASSWORD_RESET,
    ];
    const highTypes: EmailType[] = [
      EmailType.EMAIL_VERIFICATION,
      EmailType.ACCOUNT_SUSPENDED,
      EmailType.PAYMENT_FAILED,
    ];

    if (criticalTypes.includes(type)) return EmailPriority.CRITICAL;
    if (highTypes.includes(type)) return EmailPriority.HIGH;
    return EmailPriority.NORMAL;
  },

  /**
   * Verificar si un email puede ser cancelado
   */
  canCancelEmail(status: EmailStatus): boolean {
    return status === EmailStatus.QUEUED;
  },

  /**
   * Verificar si un email puede ser reintentado
   */
  canRetryEmail(status: EmailStatus): boolean {
    return [EmailStatus.FAILED, EmailStatus.BOUNCED].includes(status);
  },

  /**
   * Formatear estado de email para mostrar
   */
  formatEmailStatus(status: EmailStatus): { label: string; color: string } {
    const statusMap: Record<EmailStatus, { label: string; color: string }> = {
      [EmailStatus.QUEUED]: { label: 'En cola', color: 'blue' },
      [EmailStatus.SENDING]: { label: 'Enviando', color: 'yellow' },
      [EmailStatus.SENT]: { label: 'Enviado', color: 'green' },
      [EmailStatus.FAILED]: { label: 'Fallido', color: 'red' },
      [EmailStatus.BOUNCED]: { label: 'Rebotado', color: 'red' },
    };
    return statusMap[status] || { label: status, color: 'gray' };
  },

  /**
   * Formatear prioridad de email para mostrar
   */
  formatEmailPriority(priority: EmailPriority): { label: string; color: string } {
    const priorityMap: Record<EmailPriority, { label: string; color: string }> = {
      [EmailPriority.LOW]: { label: 'Baja', color: 'gray' },
      [EmailPriority.NORMAL]: { label: 'Normal', color: 'blue' },
      [EmailPriority.HIGH]: { label: 'Alta', color: 'orange' },
      [EmailPriority.CRITICAL]: { label: 'Crítica', color: 'red' },
    };
    return priorityMap[priority] || { label: priority, color: 'gray' };
  },

  /**
   * Formatear tipo de email para mostrar
   */
  formatEmailType(type: EmailType): string {
    const typeMap: Record<EmailType, string> = {
      [EmailType.WELCOME]: 'Bienvenida',
      [EmailType.PASSWORD_RESET]: 'Reseteo de contraseña',
      [EmailType.EMAIL_VERIFICATION]: 'Verificación de email',
      [EmailType.NOTIFICATION]: 'Notificación',
      [EmailType.NOTIFICATION_DIGEST]: 'Digest de notificaciones',
      [EmailType.NEWSLETTER]: 'Newsletter',
      [EmailType.SUBSCRIPTION_CONFIRMATION]: 'Confirmación de suscripción',
      [EmailType.SUBSCRIPTION_CANCELLED]: 'Suscripción cancelada',
      [EmailType.PAYMENT_CONFIRMATION]: 'Confirmación de pago',
      [EmailType.PAYMENT_FAILED]: 'Pago fallido',
      [EmailType.ACCOUNT_SUSPENDED]: 'Cuenta suspendida',
      [EmailType.ACCOUNT_REACTIVATED]: 'Cuenta reactivada',
      [EmailType.TWO_FACTOR_CODE]: 'Código 2FA',
      [EmailType.SECURITY_ALERT]: 'Alerta de seguridad',
      [EmailType.NEW_DEVICE_LOGIN]: 'Inicio de sesión nuevo dispositivo',
      [EmailType.CHANNEL_UPDATE]: 'Actualización de canal',
      [EmailType.VIDEO_PUBLISHED]: 'Video publicado',
      [EmailType.COMMENT_REPLY]: 'Respuesta a comentario',
      [EmailType.NEW_FOLLOWER]: 'Nuevo seguidor',
      [EmailType.CUSTOM]: 'Personalizado',
    };
    return typeMap[type] || type;
  },
};

export default emailService;
