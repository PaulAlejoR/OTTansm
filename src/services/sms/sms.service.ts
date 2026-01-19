/**
 * SMS Service - Servicio de SMS con cache y utilidades
 * Funciones de formateo y helpers para el módulo de SMS
 */

import { smsApi } from './sms.api';
import { extractData } from '@/lib/api/helpers';
import type {
  ISms,
  ISmsStatistics,
  ISmsCostStatistics,
  ISmsProviderInfo,
  SendSmsDto,
  BulkSmsDto,
  SendVerificationDto,
  VerifyCodeDto,
  SmsQueryDto,
  SmsStatisticsQueryDto,
  PaginatedSmsResponse,
} from '@/types/sms.types';
import {
  SmsType,
  SmsStatus,
  SmsProvider,
  SMS_TYPE_NAMES,
  SMS_TYPE_COLORS,
  SMS_TYPE_ICONS,
  SMS_STATUS_NAMES,
  SMS_STATUS_COLORS,
  SMS_STATUS_ICONS,
  SMS_PROVIDER_NAMES,
  SMS_PROVIDER_ICONS,
  SMS_MAX_LENGTH,
} from '@/types/sms.types';

// =============================================================================
// CACHE CONFIGURATION
// =============================================================================

const CACHE_TTL = {
  SMS_LIST: 2 * 60 * 1000,      // 2 minutos
  SMS_DETAIL: 5 * 60 * 1000,    // 5 minutos
  STATISTICS: 5 * 60 * 1000,    // 5 minutos
  PROVIDERS: 10 * 60 * 1000,    // 10 minutos
};

// =============================================================================
// SERVICE
// =============================================================================

export const smsService = {
  // ===========================================================================
  // API WRAPPERS CON CACHE
  // ===========================================================================

  /**
   * Enviar SMS
   */
  sendSms: async (data: SendSmsDto) => {
    return extractData(await smsApi.sendSms(data));
  },

  /**
   * Enviar SMS masivo
   */
  sendBulkSms: async (data: BulkSmsDto) => {
    return extractData(await smsApi.sendBulkSms(data));
  },

  /**
   * Enviar verificación
   */
  sendVerification: async (data: SendVerificationDto) => {
    return extractData(await smsApi.sendVerification(data));
  },

  /**
   * Verificar código
   */
  verifyCode: async (data: VerifyCodeDto) => {
    return extractData(await smsApi.verifyCode(data));
  },

  /**
   * Obtener lista de SMS
   */
  getAllSms: async (query?: SmsQueryDto): Promise<PaginatedSmsResponse> => {
    return extractData(await smsApi.getAllSms(query));
  },

  /**
   * Obtener SMS por ID
   */
  getSmsById: async (id: string) => {
    return extractData(await smsApi.getSmsById(id));
  },

  /**
   * Obtener estadísticas
   */
  getStatistics: async (query?: SmsStatisticsQueryDto) => {
    return extractData(await smsApi.getStatistics(query));
  },

  /**
   * Obtener proveedores
   */
  getProviders: async () => {
    return extractData(await smsApi.getProviders());
  },

  // ===========================================================================
  // FORMATTERS
  // ===========================================================================

  /**
   * Formatear tipo de SMS
   */
  formatSmsType: (type: SmsType): { label: string; icon: string; color: string } => {
    return {
      label: SMS_TYPE_NAMES[type] || type,
      icon: SMS_TYPE_ICONS[type] || '📱',
      color: SMS_TYPE_COLORS[type] || 'text-gray-400',
    };
  },

  /**
   * Formatear estado de SMS
   */
  formatSmsStatus: (status: SmsStatus): { label: string; icon: string; color: string } => {
    return {
      label: SMS_STATUS_NAMES[status] || status,
      icon: SMS_STATUS_ICONS[status] || '❓',
      color: SMS_STATUS_COLORS[status] || 'text-gray-400',
    };
  },

  /**
   * Formatear proveedor
   */
  formatProvider: (provider: SmsProvider | string): { label: string; icon: string } => {
    const providerEnum = provider as SmsProvider;
    return {
      label: SMS_PROVIDER_NAMES[providerEnum] || provider,
      icon: SMS_PROVIDER_ICONS[providerEnum] || '📱',
    };
  },

  /**
   * Formatear número de teléfono para mostrar
   */
  formatPhoneNumber: (phone: string): string => {
    // Formato: +1 (234) 567-8901
    const cleaned = phone.replace(/\D/g, '');
    
    if (cleaned.length === 11 && cleaned.startsWith('1')) {
      return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
    }
    
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    }
    
    // Formato internacional genérico
    if (phone.startsWith('+')) {
      return phone.replace(/(\d{2})(\d{3})(\d{3})(\d{4})/, '+$1 $2 $3 $4');
    }
    
    return phone;
  },

  /**
   * Formatear costo
   */
  formatCost: (cost: number, currency: string = 'USD'): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 4,
    }).format(cost);
  },

  /**
   * Formatear fecha/hora
   */
  formatDateTime: (dateString: string): string => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  },

  /**
   * Formatear tiempo relativo
   */
  formatRelativeTime: (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Ahora mismo';
    if (diffMins < 60) return `Hace ${diffMins} min`;
    if (diffHours < 24) return `Hace ${diffHours}h`;
    if (diffDays < 7) return `Hace ${diffDays}d`;
    
    return smsService.formatDateTime(dateString);
  },

  /**
   * Formatear porcentaje
   */
  formatPercentage: (value: number): string => {
    return `${value.toFixed(1)}%`;
  },

  // ===========================================================================
  // UTILITIES
  // ===========================================================================

  /**
   * Calcular longitud de mensaje
   */
  calculateMessageLength: (message: string): {
    length: number;
    segments: number;
    isUnicode: boolean;
    maxLength: number;
    remaining: number;
  } => {
    const hasUnicode = /[^\x00-\x7F]/.test(message);
    const length = message.length;
    
    let maxLength: number;
    let segmentLength: number;
    
    if (hasUnicode) {
      maxLength = SMS_MAX_LENGTH.UNICODE_CONCATENATED;
      segmentLength = length <= SMS_MAX_LENGTH.UNICODE_SINGLE 
        ? SMS_MAX_LENGTH.UNICODE_SINGLE 
        : SMS_MAX_LENGTH.UNICODE_CONCATENATED;
    } else {
      maxLength = SMS_MAX_LENGTH.CONCATENATED;
      segmentLength = length <= SMS_MAX_LENGTH.SINGLE 
        ? SMS_MAX_LENGTH.SINGLE 
        : SMS_MAX_LENGTH.CONCATENATED;
    }

    const segments = Math.ceil(length / segmentLength) || 1;
    const remaining = segmentLength - (length % segmentLength || segmentLength);

    return {
      length,
      segments,
      isUnicode: hasUnicode,
      maxLength,
      remaining,
    };
  },

  /**
   * Validar número de teléfono E.164
   */
  isValidE164: (phone: string): boolean => {
    const e164Regex = /^\+[1-9]\d{1,14}$/;
    return e164Regex.test(phone);
  },

  /**
   * Normalizar número a E.164
   */
  normalizeToE164: (phone: string, defaultCountryCode: string = '+1'): string => {
    let cleaned = phone.replace(/\D/g, '');
    
    if (!phone.startsWith('+')) {
      // Si no tiene código de país, añadir el default
      if (cleaned.length === 10) {
        cleaned = defaultCountryCode.replace('+', '') + cleaned;
      }
    }
    
    return '+' + cleaned;
  },

  /**
   * Obtener color de tasa de entrega
   */
  getDeliveryRateColor: (rate: number): string => {
    if (rate >= 95) return 'text-green-400';
    if (rate >= 85) return 'text-yellow-400';
    if (rate >= 70) return 'text-orange-400';
    return 'text-red-400';
  },

  /**
   * Obtener badge variant por estado
   */
  getStatusBadgeVariant: (status: SmsStatus): 'success' | 'warning' | 'danger' | 'info' | 'default' => {
    switch (status) {
      case SmsStatus.DELIVERED:
        return 'success';
      case SmsStatus.SENT:
      case SmsStatus.SENDING:
        return 'info';
      case SmsStatus.QUEUED:
        return 'default';
      case SmsStatus.FAILED:
      case SmsStatus.REJECTED:
        return 'danger';
      case SmsStatus.EXPIRED:
        return 'warning';
      default:
        return 'default';
    }
  },

  /**
   * Obtener color de salud del proveedor
   */
  getProviderHealthColor: (status: 'healthy' | 'degraded' | 'down'): string => {
    switch (status) {
      case 'healthy':
        return 'text-green-400';
      case 'degraded':
        return 'text-yellow-400';
      case 'down':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  },

  /**
   * Agrupar SMS por estado
   */
  groupByStatus: (smsList: ISms[]): Record<SmsStatus, ISms[]> => {
    return smsList.reduce((acc, sms) => {
      if (!acc[sms.status]) {
        acc[sms.status] = [];
      }
      acc[sms.status].push(sms);
      return acc;
    }, {} as Record<SmsStatus, ISms[]>);
  },

  /**
   * Agrupar SMS por tipo
   */
  groupByType: (smsList: ISms[]): Record<SmsType, ISms[]> => {
    return smsList.reduce((acc, sms) => {
      if (!acc[sms.smsType]) {
        acc[sms.smsType] = [];
      }
      acc[sms.smsType].push(sms);
      return acc;
    }, {} as Record<SmsType, ISms[]>);
  },

  /**
   * Calcular estadísticas locales
   */
  calculateLocalStats: (smsList: ISms[]): {
    total: number;
    byStatus: Record<SmsStatus, number>;
    byType: Record<SmsType, number>;
    deliveryRate: number;
    totalCost: number;
  } => {
    const byStatus = {} as Record<SmsStatus, number>;
    const byType = {} as Record<SmsType, number>;
    let totalCost = 0;
    let delivered = 0;
    let totalSent = 0;

    smsList.forEach(sms => {
      // Por estado
      byStatus[sms.status] = (byStatus[sms.status] || 0) + 1;
      
      // Por tipo
      byType[sms.smsType] = (byType[sms.smsType] || 0) + 1;
      
      // Costo
      if (sms.cost) totalCost += sms.cost;
      
      // Delivery rate
      if (sms.status === SmsStatus.DELIVERED) delivered++;
      if ([SmsStatus.SENT, SmsStatus.DELIVERED, SmsStatus.FAILED].includes(sms.status)) {
        totalSent++;
      }
    });

    return {
      total: smsList.length,
      byStatus,
      byType,
      deliveryRate: totalSent > 0 ? (delivered / totalSent) * 100 : 0,
      totalCost,
    };
  },

  /**
   * Truncar mensaje para preview
   */
  truncateMessage: (message: string, maxLength: number = 50): string => {
    if (message.length <= maxLength) return message;
    return message.slice(0, maxLength - 3) + '...';
  },

  /**
   * Obtener tiempo estimado de entrega
   */
  getEstimatedDeliveryTime: (provider: SmsProvider): string => {
    const times: Record<SmsProvider, string> = {
      [SmsProvider.TWILIO]: '1-3 segundos',
      [SmsProvider.NEXMO]: '2-5 segundos',
      [SmsProvider.AWS_SNS]: '1-3 segundos',
      [SmsProvider.PLIVO]: '2-5 segundos',
      [SmsProvider.MESSAGEBIRD]: '2-4 segundos',
    };
    return times[provider] || 'Variable';
  },

  /**
   * Verificar si el SMS es reciente
   */
  isRecent: (dateString: string, thresholdMinutes: number = 5): boolean => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    return diffMs < thresholdMinutes * 60 * 1000;
  },
};

export default smsService;
