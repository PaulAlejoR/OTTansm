/**
 * SMS Types - Sistema de Mensajes de Texto
 * Tipos, enums e interfaces para el módulo de SMS
 */

// =============================================================================
// ENUMS
// =============================================================================

/**
 * Tipos de SMS
 */
export enum SmsType {
  /** Verificación de cuenta */
  VERIFICATION = 'verification',
  /** Notificación general */
  NOTIFICATION = 'notification',
  /** Marketing/promocional */
  MARKETING = 'marketing',
  /** Alertas importantes */
  ALERT = 'alert',
  /** Autenticación de dos factores */
  TWO_FACTOR = 'two_factor',
  /** Restablecimiento de contraseña */
  PASSWORD_RESET = 'password_reset',
  /** Bienvenida */
  WELCOME = 'welcome',
  /** Recordatorio */
  REMINDER = 'reminder',
  /** Transaccional */
  TRANSACTIONAL = 'transactional',
}

/**
 * Estados del SMS
 */
export enum SmsStatus {
  /** En cola para envío */
  QUEUED = 'queued',
  /** Enviando */
  SENDING = 'sending',
  /** Enviado al proveedor */
  SENT = 'sent',
  /** Entregado al destinatario */
  DELIVERED = 'delivered',
  /** Fallido */
  FAILED = 'failed',
  /** Rechazado */
  REJECTED = 'rejected',
  /** Expirado */
  EXPIRED = 'expired',
}

/**
 * Proveedores de SMS
 */
export enum SmsProvider {
  /** Twilio */
  TWILIO = 'twilio',
  /** Vonage (Nexmo) */
  NEXMO = 'nexmo',
  /** Amazon SNS */
  AWS_SNS = 'aws_sns',
  /** Plivo */
  PLIVO = 'plivo',
  /** MessageBird */
  MESSAGEBIRD = 'messagebird',
}

// =============================================================================
// INTERFACES - ENTIDADES
// =============================================================================

/**
 * Entidad SMS base
 */
export interface ISms {
  id: string;
  userId?: string;
  toNumber: string;
  fromNumber?: string;
  message: string;
  smsType: SmsType;
  status: SmsStatus;
  sentAt?: string;
  deliveredAt?: string;
  failedAt?: string;
  errorMessage?: string;
  errorCode?: string;
  provider?: string;
  externalId?: string;
  cost?: number;
  currency?: string;
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

/**
 * SMS con información del usuario
 */
export interface ISmsWithUser extends ISms {
  user?: {
    id: string;
    username: string;
    phone?: string;
  };
}

/**
 * Estadísticas de SMS
 */
export interface ISmsStatistics {
  total: number;
  queued: number;
  sending: number;
  sent: number;
  delivered: number;
  failed: number;
  deliveryRate: number;
  totalCost: number;
  byType: Array<{ type: SmsType; count: number }>;
  byProvider: Array<{ provider: string; count: number }>;
}

/**
 * Estadísticas de costos
 */
export interface ISmsCostStatistics {
  totalCost: number;
  currency: string;
  byProvider: Array<{
    provider: string;
    cost: number;
    count: number;
    averageCost: number;
  }>;
  byType: Array<{
    type: SmsType;
    cost: number;
    count: number;
  }>;
  byDate: Array<{
    date: string;
    cost: number;
    count: number;
  }>;
}

/**
 * Resultado de envío individual
 */
export interface ISmsSendResult {
  id: string;
  success: boolean;
  externalId?: string;
  error?: string;
}

/**
 * Resultado de envío masivo
 */
export interface IBulkSmsResult {
  total: number;
  successful: number;
  failed: number;
  results: ISmsSendResult[];
}

/**
 * Resultado de verificación
 */
export interface IVerificationResult {
  success: boolean;
  phoneNumber: string;
  expiresAt?: string;
  message?: string;
}

/**
 * Resultado de código verificado
 */
export interface IVerifyCodeResult {
  success: boolean;
  phoneNumber: string;
  verified: boolean;
  verifiedAt?: string;
  error?: string;
  attemptsRemaining?: number;
}

/**
 * Proveedor de SMS
 */
export interface ISmsProviderInfo {
  name: SmsProvider;
  displayName: string;
  isActive: boolean;
  isDefault: boolean;
  supportedCountries: string[];
  costPerSms: number;
  currency: string;
  features: string[];
  lastHealthCheck?: string;
  healthStatus: 'healthy' | 'degraded' | 'down';
}

/**
 * Resultado de prueba de proveedor
 */
export interface IProviderTestResult {
  provider: string;
  success: boolean;
  latencyMs: number;
  error?: string;
  timestamp: string;
}

// =============================================================================
// DTOs - DATA TRANSFER OBJECTS
// =============================================================================

/**
 * DTO para enviar SMS individual
 */
export interface SendSmsDto {
  toNumber: string;
  message: string;
  smsType: SmsType;
  userId?: string;
  metadata?: Record<string, unknown>;
  scheduledAt?: string;
}

/**
 * DTO para envío masivo
 */
export interface BulkSmsDto {
  numbers: string[];
  message: string;
  smsType: SmsType;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para enviar verificación
 */
export interface SendVerificationDto {
  phoneNumber: string;
  userId?: string;
  codeLength?: number;
  expirationMinutes?: number;
}

/**
 * DTO para verificar código
 */
export interface VerifyCodeDto {
  phoneNumber: string;
  code: string;
}

/**
 * DTO para consulta de SMS
 */
export interface SmsQueryDto {
  page?: number;
  limit?: number;
  status?: SmsStatus;
  smsType?: SmsType;
  userId?: string;
  toNumber?: string;
  fromDate?: string;
  toDate?: string;
  provider?: string;
  sortBy?: 'createdAt' | 'sentAt' | 'status' | 'cost';
  sortOrder?: 'asc' | 'desc';
}

/**
 * DTO para consulta de estadísticas
 */
export interface SmsStatisticsQueryDto {
  fromDate?: string;
  toDate?: string;
  provider?: string;
  smsType?: SmsType;
}

/**
 * DTO para toggle de proveedor
 */
export interface ToggleProviderDto {
  name: string;
  isActive: boolean;
}

// =============================================================================
// RESPONSES
// =============================================================================

/**
 * Respuesta paginada de SMS
 */
export interface PaginatedSmsResponse {
  data: ISmsWithUser[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

/**
 * Respuesta de SMS individual
 */
export interface SmsResponse {
  data: ISms;
}

/**
 * Respuesta de estadísticas
 */
export interface SmsStatisticsResponse {
  data: ISmsStatistics;
}

/**
 * Respuesta de costos
 */
export interface SmsCostResponse {
  data: ISmsCostStatistics;
}

/**
 * Respuesta de proveedores
 */
export interface SmsProvidersResponse {
  data: ISmsProviderInfo[];
}

// =============================================================================
// CONSTANTES
// =============================================================================

/**
 * Longitud máxima de SMS
 */
export const SMS_MAX_LENGTH = {
  SINGLE: 160,
  CONCATENATED: 320,
  UNICODE_SINGLE: 70,
  UNICODE_CONCATENATED: 134,
};

/**
 * Configuración por defecto de verificación
 */
export const DEFAULT_VERIFICATION_CONFIG = {
  codeLength: 6,
  expirationMinutes: 10,
  maxAttempts: 3,
};

/**
 * Colores por estado
 */
export const SMS_STATUS_COLORS: Record<SmsStatus, string> = {
  [SmsStatus.QUEUED]: 'text-gray-400',
  [SmsStatus.SENDING]: 'text-blue-400',
  [SmsStatus.SENT]: 'text-cyan-400',
  [SmsStatus.DELIVERED]: 'text-green-400',
  [SmsStatus.FAILED]: 'text-red-400',
  [SmsStatus.REJECTED]: 'text-orange-400',
  [SmsStatus.EXPIRED]: 'text-yellow-400',
};

/**
 * Colores por tipo
 */
export const SMS_TYPE_COLORS: Record<SmsType, string> = {
  [SmsType.VERIFICATION]: 'text-blue-400',
  [SmsType.NOTIFICATION]: 'text-purple-400',
  [SmsType.MARKETING]: 'text-pink-400',
  [SmsType.ALERT]: 'text-red-400',
  [SmsType.TWO_FACTOR]: 'text-cyan-400',
  [SmsType.PASSWORD_RESET]: 'text-orange-400',
  [SmsType.WELCOME]: 'text-green-400',
  [SmsType.REMINDER]: 'text-yellow-400',
  [SmsType.TRANSACTIONAL]: 'text-indigo-400',
};

/**
 * Íconos por tipo
 */
export const SMS_TYPE_ICONS: Record<SmsType, string> = {
  [SmsType.VERIFICATION]: '✅',
  [SmsType.NOTIFICATION]: '🔔',
  [SmsType.MARKETING]: '📢',
  [SmsType.ALERT]: '🚨',
  [SmsType.TWO_FACTOR]: '🔐',
  [SmsType.PASSWORD_RESET]: '🔑',
  [SmsType.WELCOME]: '👋',
  [SmsType.REMINDER]: '⏰',
  [SmsType.TRANSACTIONAL]: '💳',
};

/**
 * Íconos por estado
 */
export const SMS_STATUS_ICONS: Record<SmsStatus, string> = {
  [SmsStatus.QUEUED]: '⏳',
  [SmsStatus.SENDING]: '📤',
  [SmsStatus.SENT]: '✈️',
  [SmsStatus.DELIVERED]: '✅',
  [SmsStatus.FAILED]: '❌',
  [SmsStatus.REJECTED]: '🚫',
  [SmsStatus.EXPIRED]: '⌛',
};

/**
 * Íconos por proveedor
 */
export const SMS_PROVIDER_ICONS: Record<SmsProvider, string> = {
  [SmsProvider.TWILIO]: '📱',
  [SmsProvider.NEXMO]: '📞',
  [SmsProvider.AWS_SNS]: '☁️',
  [SmsProvider.PLIVO]: '📲',
  [SmsProvider.MESSAGEBIRD]: '🐦',
};

/**
 * Nombres de proveedores
 */
export const SMS_PROVIDER_NAMES: Record<SmsProvider, string> = {
  [SmsProvider.TWILIO]: 'Twilio',
  [SmsProvider.NEXMO]: 'Vonage (Nexmo)',
  [SmsProvider.AWS_SNS]: 'Amazon SNS',
  [SmsProvider.PLIVO]: 'Plivo',
  [SmsProvider.MESSAGEBIRD]: 'MessageBird',
};

/**
 * Nombres de tipos en español
 */
export const SMS_TYPE_NAMES: Record<SmsType, string> = {
  [SmsType.VERIFICATION]: 'Verificación',
  [SmsType.NOTIFICATION]: 'Notificación',
  [SmsType.MARKETING]: 'Marketing',
  [SmsType.ALERT]: 'Alerta',
  [SmsType.TWO_FACTOR]: '2FA',
  [SmsType.PASSWORD_RESET]: 'Reset Password',
  [SmsType.WELCOME]: 'Bienvenida',
  [SmsType.REMINDER]: 'Recordatorio',
  [SmsType.TRANSACTIONAL]: 'Transaccional',
};

/**
 * Nombres de estados en español
 */
export const SMS_STATUS_NAMES: Record<SmsStatus, string> = {
  [SmsStatus.QUEUED]: 'En cola',
  [SmsStatus.SENDING]: 'Enviando',
  [SmsStatus.SENT]: 'Enviado',
  [SmsStatus.DELIVERED]: 'Entregado',
  [SmsStatus.FAILED]: 'Fallido',
  [SmsStatus.REJECTED]: 'Rechazado',
  [SmsStatus.EXPIRED]: 'Expirado',
};
