/**
 * Tipos del módulo de Email
 * Basado en docs/model/EMAIL.md
 */

// =============================================================================
// Enums
// =============================================================================

/**
 * Tipo de email
 */
export enum EmailType {
  WELCOME = 'welcome',
  PASSWORD_RESET = 'password_reset',
  EMAIL_VERIFICATION = 'email_verification',
  NOTIFICATION = 'notification',
  NOTIFICATION_DIGEST = 'notification_digest',
  NEWSLETTER = 'newsletter',
  SUBSCRIPTION_CONFIRMATION = 'subscription_confirmation',
  SUBSCRIPTION_CANCELLED = 'subscription_cancelled',
  PAYMENT_CONFIRMATION = 'payment_confirmation',
  PAYMENT_FAILED = 'payment_failed',
  ACCOUNT_SUSPENDED = 'account_suspended',
  ACCOUNT_REACTIVATED = 'account_reactivated',
  TWO_FACTOR_CODE = 'two_factor_code',
  SECURITY_ALERT = 'security_alert',
  NEW_DEVICE_LOGIN = 'new_device_login',
  CHANNEL_UPDATE = 'channel_update',
  VIDEO_PUBLISHED = 'video_published',
  COMMENT_REPLY = 'comment_reply',
  NEW_FOLLOWER = 'new_follower',
  CUSTOM = 'custom',
}

/**
 * Estado del email
 */
export enum EmailStatus {
  QUEUED = 'queued',
  SENDING = 'sending',
  SENT = 'sent',
  FAILED = 'failed',
  BOUNCED = 'bounced',
}

/**
 * Prioridad del email
 */
export enum EmailPriority {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high',
  CRITICAL = 'critical',
}

/**
 * Proveedor de email
 */
export enum EmailProvider {
  SMTP = 'smtp',
  SENDGRID = 'sendgrid',
  AWS_SES = 'aws_ses',
  MAILGUN = 'mailgun',
  POSTMARK = 'postmark',
}

/**
 * Tipo de rebote
 */
export enum BounceType {
  HARD = 'hard',
  SOFT = 'soft',
  COMPLAINT = 'complaint',
  UNDETERMINED = 'undetermined',
}

// =============================================================================
// Interfaces - Modelos de Datos
// =============================================================================

/**
 * Entidad de Email
 */
export interface EmailEntity {
  id: string;
  userId?: string | null;
  toAddress: string;
  fromAddress: string;
  subject: string;
  bodyText?: string | null;
  bodyHtml?: string | null;
  emailType: EmailType;
  status: EmailStatus;
  priority: EmailPriority;
  // Delivery tracking
  sentAt?: string | null;
  deliveredAt?: string | null;
  openedAt?: string | null;
  clickedAt?: string | null;
  failedAt?: string | null;
  // Error/bounce info
  errorMessage?: string | null;
  bounceType?: BounceType | null;
  // Provider info
  provider?: EmailProvider | null;
  externalId?: string | null;
  // Metadata
  metadata: Record<string, unknown>;
  // Timestamps
  createdAt: string;
  updatedAt: string;
}

/**
 * Plantilla de email
 */
export interface EmailTemplateEntity {
  id: string;
  name: string;
  subject: string;
  htmlContent: string;
  textContent?: string | null;
  description?: string | null;
  category?: string | null;
  version: number;
  isActive: boolean;
  variables: string[];
  createdAt: string;
  updatedAt: string;
}

/**
 * Adjunto de email
 */
export interface EmailAttachment {
  filename: string;
  content?: string;
  path?: string;
  contentType?: string;
  cid?: string;
}

/**
 * Estadísticas de email
 */
export interface EmailStats {
  period: {
    start: string;
    end: string;
  };
  totalSent: number;
  totalDelivered: number;
  totalOpened: number;
  totalClicked: number;
  totalFailed: number;
  totalBounced: number;
  deliveryRate: number;
  openRate: number;
  clickRate: number;
  bounceRate: number;
  typeBreakdown: Record<EmailType, number>;
  providerBreakdown: Record<EmailProvider, number>;
}

/**
 * Bloque de contenido de newsletter
 */
export interface NewsletterContentBlock {
  type: string;
  title: string;
  content?: string;
  imageUrl?: string;
  linkUrl?: string;
  linkText?: string;
}

/**
 * Item de digest de notificaciones
 */
export interface NotificationDigestItem {
  title: string;
  message: string;
  url?: string;
  icon?: string;
  timestamp?: string;
}

/**
 * Destinatario de email masivo
 */
export interface BulkEmailRecipient {
  email: string;
  name?: string;
  context?: Record<string, unknown>;
}

// =============================================================================
// DTOs - Envío de Emails
// =============================================================================

/**
 * DTO para adjunto de email
 */
export interface EmailAttachmentDto {
  filename: string;
  content?: string;
  path?: string;
  contentType?: string;
  cid?: string;
}

/**
 * DTO para enviar email genérico
 */
export interface SendEmailDto {
  to: string | string[];
  cc?: string | string[];
  bcc?: string | string[];
  subject: string;
  template?: string;
  context?: Record<string, unknown>;
  html?: string;
  text?: string;
  attachments?: EmailAttachmentDto[];
  priority?: EmailPriority;
  replyTo?: string;
  headers?: Record<string, string>;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para enviar email de bienvenida
 */
export interface SendWelcomeEmailDto {
  userId: string;
  email: string;
  name: string;
  verificationUrl?: string;
  verificationToken?: string;
  language?: string;
}

/**
 * DTO para enviar email de reseteo de contraseña
 */
export interface SendPasswordResetEmailDto {
  userId: string;
  email: string;
  name: string;
  resetUrl: string;
  expiresIn?: string;
  ipAddress?: string;
  userAgent?: string;
}

/**
 * DTO para enviar email de verificación
 */
export interface SendEmailVerificationDto {
  userId: string;
  email: string;
  name: string;
  verificationUrl: string;
  expiresIn?: string;
}

/**
 * DTO para enviar notificación por email
 */
export interface SendNotificationEmailDto {
  userId: string;
  email: string;
  name: string;
  title: string;
  message: string;
  actionUrl?: string;
  actionText?: string;
  iconUrl?: string;
  notificationType?: string;
}

/**
 * DTO para enviar digest de notificaciones
 */
export interface SendNotificationDigestDto {
  userId: string;
  email: string;
  name: string;
  period: string;
  notifications: NotificationDigestItem[];
  settingsUrl?: string;
}

/**
 * DTO para enviar newsletter
 */
export interface SendNewsletterDto {
  subject: string;
  headline: string;
  preheader?: string;
  contentBlocks: NewsletterContentBlock[];
  targetUserIds?: string[];
  segment?: string;
  scheduledAt?: string;
  campaignId?: string;
}

/**
 * DTO para enviar confirmación de suscripción
 */
export interface SendSubscriptionConfirmationDto {
  userId: string;
  email: string;
  name: string;
  planName: string;
  price: number;
  currency: string;
  billingCycle: string;
  nextBillingDate?: string;
  invoiceUrl?: string;
}

/**
 * DTO para enviar confirmación de pago
 */
export interface SendPaymentConfirmationDto {
  userId: string;
  email: string;
  name: string;
  amount: number;
  currency: string;
  transactionId: string;
  paymentMethodLast4?: string;
  invoiceUrl?: string;
  receiptUrl?: string;
}

/**
 * DTO para enviar alerta de seguridad
 */
export interface SendSecurityAlertDto {
  userId: string;
  email: string;
  name: string;
  alertType: string;
  message: string;
  ipAddress?: string;
  location?: string;
  deviceInfo?: string;
  timestamp?: string;
  securitySettingsUrl?: string;
}

/**
 * DTO para enviar código 2FA
 */
export interface SendTwoFactorCodeDto {
  userId: string;
  email: string;
  name: string;
  code: string;
  expiresInMinutes?: number;
}

/**
 * DTO para enviar email masivo
 */
export interface SendBulkEmailDto {
  recipients: BulkEmailRecipient[];
  subject: string;
  template: string;
  baseContext?: Record<string, unknown>;
  priority?: EmailPriority;
  batchSize?: number;
  batchDelayMs?: number;
  campaignId?: string;
}

// =============================================================================
// DTOs - Consulta
// =============================================================================

/**
 * DTO para consultar emails
 */
export interface QueryEmailsDto {
  userId?: string;
  emailType?: EmailType;
  status?: EmailStatus;
  toAddress?: string;
  fromDate?: string;
  toDate?: string;
  page?: number;
  limit?: number;
}

/**
 * DTO para consultar estadísticas
 */
export interface EmailStatsQueryDto {
  startDate: string;
  endDate: string;
  emailType?: EmailType;
  provider?: EmailProvider;
}

// =============================================================================
// DTOs - Actualización
// =============================================================================

/**
 * DTO para marcar email como entregado
 */
export interface MarkEmailDeliveredDto {
  emailId: string;
  externalId?: string;
  deliveredAt?: string;
}

/**
 * DTO para marcar email como abierto
 */
export interface MarkEmailOpenedDto {
  emailId: string;
  ipAddress?: string;
  userAgent?: string;
  openedAt?: string;
}

/**
 * DTO para marcar email como clickeado
 */
export interface MarkEmailClickedDto {
  emailId: string;
  linkUrl?: string;
  ipAddress?: string;
  clickedAt?: string;
}

/**
 * DTO para marcar email como rebotado
 */
export interface MarkEmailBouncedDto {
  emailId: string;
  bounceType: BounceType;
  bounceReason?: string;
  bouncedAt?: string;
}

/**
 * DTO para reintentar email
 */
export interface RetryEmailDto {
  emailId: string;
  priority?: EmailPriority;
  delaySeconds?: number;
}

/**
 * DTO para cancelar email
 */
export interface CancelEmailDto {
  emailId: string;
  reason?: string;
}

/**
 * DTO para desuscribirse
 */
export interface UnsubscribeDto {
  email: string;
  emailTypes?: string[];
  unsubscribeAll?: boolean;
  reason?: string;
  token?: string;
}

// =============================================================================
// DTOs - Plantillas
// =============================================================================

/**
 * DTO para crear plantilla
 */
export interface CreateEmailTemplateDto {
  name: string;
  subject: string;
  htmlContent: string;
  textContent?: string;
  description?: string;
  category?: string;
  isActive?: boolean;
}

/**
 * DTO para actualizar plantilla
 */
export interface UpdateEmailTemplateDto {
  subject?: string;
  htmlContent?: string;
  textContent?: string;
  description?: string;
  category?: string;
  isActive?: boolean;
}

/**
 * DTO para consultar plantillas
 */
export interface QueryEmailTemplatesDto {
  category?: string;
  isActive?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}

// =============================================================================
// Responses
// =============================================================================

/**
 * Respuesta de envío de email
 */
export interface SendEmailResponse {
  id: string;
  status: EmailStatus;
  externalId?: string;
}

/**
 * Respuesta de envío masivo
 */
export interface BulkEmailResponse {
  queued: number;
  failed: number;
  batchCount: number;
}

/**
 * Respuesta de newsletter
 */
export interface NewsletterResponse {
  recipientCount: number;
  scheduledFor?: string | null;
  campaignId: string;
}

/**
 * Respuesta de reintento
 */
export interface RetryEmailResponse {
  emailId: string;
  status: EmailStatus;
  scheduledFor?: string;
}

/**
 * Respuesta paginada de emails
 */
export interface PaginatedEmailsResponse {
  data: EmailEntity[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

/**
 * Respuesta paginada de plantillas
 */
export interface PaginatedEmailTemplatesResponse {
  data: EmailTemplateEntity[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// =============================================================================
// Webhook Payloads
// =============================================================================

/**
 * Evento de SendGrid
 */
export interface SendGridWebhookEvent {
  event: string;
  email: string;
  timestamp: number;
  sg_message_id: string;
  useragent?: string;
  ip?: string;
  url?: string;
  reason?: string;
  bounce_classification?: string;
}

/**
 * Notificación de AWS SES
 */
export interface AWSSESNotification {
  notificationType: 'Bounce' | 'Complaint' | 'Delivery';
  bounce?: {
    bounceType: string;
    bounceSubType: string;
    bouncedRecipients: Array<{
      emailAddress: string;
      status?: string;
    }>;
    timestamp: string;
  };
  complaint?: {
    complainedRecipients: Array<{
      emailAddress: string;
    }>;
    complaintFeedbackType?: string;
    timestamp: string;
  };
  delivery?: {
    recipients: string[];
    timestamp: string;
  };
  mail: {
    messageId: string;
    source: string;
    destination: string[];
    timestamp: string;
  };
}
