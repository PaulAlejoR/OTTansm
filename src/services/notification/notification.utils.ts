/**
 * Notification Utilities
 * Utilidades y formateadores para el sistema de notificaciones
 */

import {
  NotificationType,
  NotificationPriority,
  NotificationFrequency,
  NotificationChannel,
  NotificationStatus,
  PushPlatform,
  PRIORITY_COLORS,
  TYPE_COLORS,
  CHANNEL_COLORS,
  STATUS_COLORS,
  HIGH_PRIORITY_TYPES,
  URGENT_TYPES,
} from '@/types/notification.types';
import type { INotification, INotificationSettings } from '@/types/notification.types';

// ============================================================================
// OPCIONES PARA SELECTS
// ============================================================================

export const NOTIFICATION_TYPE_OPTIONS = [
  { value: NotificationType.VIDEO_UPLOADED, label: 'Video Subido', icon: '📹', category: 'video' },
  { value: NotificationType.VIDEO_PROCESSED, label: 'Video Procesado', icon: '⚙️', category: 'video' },
  { value: NotificationType.VIDEO_PUBLISHED, label: 'Video Publicado', icon: '📢', category: 'video' },
  { value: NotificationType.VIDEO_LIKED, label: 'Video Gustado', icon: '❤️', category: 'video' },
  { value: NotificationType.VIDEO_COMMENTED, label: 'Video Comentado', icon: '💬', category: 'video' },
  { value: NotificationType.VIDEO_SHARED, label: 'Video Compartido', icon: '📤', category: 'video' },
  { value: NotificationType.CHANNEL_SUBSCRIBED, label: 'Nueva Suscripción', icon: '🔔', category: 'channel' },
  { value: NotificationType.CHANNEL_MILESTONE, label: 'Hito de Canal', icon: '🏆', category: 'channel' },
  { value: NotificationType.NEW_FOLLOWER, label: 'Nuevo Seguidor', icon: '👤', category: 'social' },
  { value: NotificationType.MENTION, label: 'Mención', icon: '@', category: 'social' },
  { value: NotificationType.REPLY, label: 'Respuesta', icon: '↩️', category: 'social' },
  { value: NotificationType.SYSTEM_ALERT, label: 'Alerta del Sistema', icon: '⚠️', category: 'system' },
  { value: NotificationType.SYSTEM_UPDATE, label: 'Actualización', icon: '🔄', category: 'system' },
  { value: NotificationType.SECURITY_ALERT, label: 'Alerta de Seguridad', icon: '🔒', category: 'system' },
  { value: NotificationType.ACCOUNT_UPDATE, label: 'Actualización de Cuenta', icon: '👤', category: 'system' },
  { value: NotificationType.LIVE_STARTED, label: 'En Vivo', icon: '🔴', category: 'live' },
  { value: NotificationType.LIVE_SCHEDULED, label: 'Stream Programado', icon: '📅', category: 'live' },
  { value: NotificationType.LIVE_REMINDER, label: 'Recordatorio', icon: '⏰', category: 'live' },
  { value: NotificationType.PAYMENT_SUCCESS, label: 'Pago Exitoso', icon: '✅', category: 'payment' },
  { value: NotificationType.PAYMENT_FAILED, label: 'Pago Fallido', icon: '❌', category: 'payment' },
  { value: NotificationType.SUBSCRIPTION_EXPIRING, label: 'Suscripción por Expirar', icon: '⏳', category: 'payment' },
  { value: NotificationType.SUBSCRIPTION_RENEWED, label: 'Suscripción Renovada', icon: '🔄', category: 'payment' },
  { value: NotificationType.CONTENT_FLAGGED, label: 'Contenido Marcado', icon: '🚩', category: 'moderation' },
  { value: NotificationType.CONTENT_REMOVED, label: 'Contenido Eliminado', icon: '🗑️', category: 'moderation' },
  { value: NotificationType.STRIKE_RECEIVED, label: 'Strike Recibido', icon: '⚡', category: 'moderation' },
  { value: NotificationType.CUSTOM, label: 'Personalizado', icon: '📝', category: 'other' },
];

export const PRIORITY_OPTIONS = [
  { value: NotificationPriority.LOW, label: 'Baja', icon: '🔽' },
  { value: NotificationPriority.NORMAL, label: 'Normal', icon: '➖' },
  { value: NotificationPriority.HIGH, label: 'Alta', icon: '🔼' },
  { value: NotificationPriority.URGENT, label: 'Urgente', icon: '🔴' },
];

export const FREQUENCY_OPTIONS = [
  { value: NotificationFrequency.IMMEDIATE, label: 'Inmediato', icon: '⚡' },
  { value: NotificationFrequency.HOURLY, label: 'Cada Hora', icon: '🕐' },
  { value: NotificationFrequency.DAILY, label: 'Diario', icon: '📅' },
  { value: NotificationFrequency.WEEKLY, label: 'Semanal', icon: '📆' },
  { value: NotificationFrequency.NEVER, label: 'Nunca', icon: '🚫' },
];

export const CHANNEL_OPTIONS = [
  { value: NotificationChannel.PUSH, label: 'Push', icon: '📱' },
  { value: NotificationChannel.EMAIL, label: 'Email', icon: '📧' },
  { value: NotificationChannel.SMS, label: 'SMS', icon: '💬' },
  { value: NotificationChannel.IN_APP, label: 'In-App', icon: '🔔' },
  { value: NotificationChannel.WEBSOCKET, label: 'WebSocket', icon: '🌐' },
];

export const PLATFORM_OPTIONS = [
  { value: PushPlatform.IOS, label: 'iOS', icon: '🍎' },
  { value: PushPlatform.ANDROID, label: 'Android', icon: '🤖' },
  { value: PushPlatform.WEB, label: 'Web', icon: '🌐' },
];

// ============================================================================
// FUNCIONES DE TIPO
// ============================================================================

/**
 * Obtener nombre del tipo de notificación
 */
export function getNotificationTypeName(type: NotificationType | string): string {
  const option = NOTIFICATION_TYPE_OPTIONS.find((opt) => opt.value === type);
  return option?.label || type;
}

/**
 * Obtener icono del tipo de notificación
 */
export function getNotificationTypeIcon(type: NotificationType | string): string {
  const option = NOTIFICATION_TYPE_OPTIONS.find((opt) => opt.value === type);
  return option?.icon || '📋';
}

/**
 * Obtener color del tipo de notificación
 */
export function getNotificationTypeColor(type: NotificationType | string): string {
  return TYPE_COLORS[type] || 'gray';
}

/**
 * Obtener categoría del tipo
 */
export function getNotificationTypeCategory(type: NotificationType | string): string {
  const option = NOTIFICATION_TYPE_OPTIONS.find((opt) => opt.value === type);
  return option?.category || 'other';
}

/**
 * Agrupar tipos por categoría
 */
export function getTypesByCategory(): Record<string, typeof NOTIFICATION_TYPE_OPTIONS> {
  return NOTIFICATION_TYPE_OPTIONS.reduce((acc, option) => {
    if (!acc[option.category]) {
      acc[option.category] = [];
    }
    acc[option.category].push(option);
    return acc;
  }, {} as Record<string, typeof NOTIFICATION_TYPE_OPTIONS>);
}

// ============================================================================
// FUNCIONES DE PRIORIDAD
// ============================================================================

/**
 * Obtener nombre de la prioridad
 */
export function getPriorityName(priority: NotificationPriority): string {
  const option = PRIORITY_OPTIONS.find((opt) => opt.value === priority);
  return option?.label || priority;
}

/**
 * Obtener icono de la prioridad
 */
export function getPriorityIcon(priority: NotificationPriority): string {
  const option = PRIORITY_OPTIONS.find((opt) => opt.value === priority);
  return option?.icon || '➖';
}

/**
 * Obtener color de la prioridad
 */
export function getPriorityColor(priority: NotificationPriority): string {
  return PRIORITY_COLORS[priority] || 'gray';
}

/**
 * Obtener nivel de prioridad (1-4)
 */
export function getPriorityLevel(priority: NotificationPriority): number {
  const levels: Record<NotificationPriority, number> = {
    [NotificationPriority.LOW]: 1,
    [NotificationPriority.NORMAL]: 2,
    [NotificationPriority.HIGH]: 3,
    [NotificationPriority.URGENT]: 4,
  };
  return levels[priority] || 2;
}

/**
 * Verificar si es alta prioridad
 */
export function isHighPriority(priority: NotificationPriority): boolean {
  return priority === NotificationPriority.HIGH || priority === NotificationPriority.URGENT;
}

/**
 * Verificar si es urgente
 */
export function isUrgent(priority: NotificationPriority): boolean {
  return priority === NotificationPriority.URGENT;
}

// ============================================================================
// FUNCIONES DE FRECUENCIA
// ============================================================================

/**
 * Obtener nombre de la frecuencia
 */
export function getFrequencyName(frequency: NotificationFrequency): string {
  const option = FREQUENCY_OPTIONS.find((opt) => opt.value === frequency);
  return option?.label || frequency;
}

/**
 * Obtener icono de la frecuencia
 */
export function getFrequencyIcon(frequency: NotificationFrequency): string {
  const option = FREQUENCY_OPTIONS.find((opt) => opt.value === frequency);
  return option?.icon || '🕐';
}

// ============================================================================
// FUNCIONES DE CANAL
// ============================================================================

/**
 * Obtener nombre del canal
 */
export function getChannelName(channel: NotificationChannel): string {
  const option = CHANNEL_OPTIONS.find((opt) => opt.value === channel);
  return option?.label || channel;
}

/**
 * Obtener icono del canal
 */
export function getChannelIcon(channel: NotificationChannel): string {
  const option = CHANNEL_OPTIONS.find((opt) => opt.value === channel);
  return option?.icon || '📢';
}

/**
 * Obtener color del canal
 */
export function getChannelColor(channel: NotificationChannel): string {
  return CHANNEL_COLORS[channel] || 'gray';
}

// ============================================================================
// FUNCIONES DE ESTADO
// ============================================================================

/**
 * Obtener nombre del estado
 */
export function getStatusName(status: NotificationStatus): string {
  const names: Record<NotificationStatus, string> = {
    [NotificationStatus.PENDING]: 'Pendiente',
    [NotificationStatus.SENT]: 'Enviado',
    [NotificationStatus.DELIVERED]: 'Entregado',
    [NotificationStatus.READ]: 'Leído',
    [NotificationStatus.FAILED]: 'Fallido',
  };
  return names[status] || status;
}

/**
 * Obtener icono del estado
 */
export function getStatusIcon(status: NotificationStatus): string {
  const icons: Record<NotificationStatus, string> = {
    [NotificationStatus.PENDING]: '⏳',
    [NotificationStatus.SENT]: '📤',
    [NotificationStatus.DELIVERED]: '✅',
    [NotificationStatus.READ]: '👁️',
    [NotificationStatus.FAILED]: '❌',
  };
  return icons[status] || '📋';
}

/**
 * Obtener color del estado
 */
export function getStatusColor(status: NotificationStatus): string {
  return STATUS_COLORS[status] || 'gray';
}

// ============================================================================
// FUNCIONES DE PLATAFORMA
// ============================================================================

/**
 * Obtener nombre de la plataforma
 */
export function getPlatformName(platform: PushPlatform): string {
  const option = PLATFORM_OPTIONS.find((opt) => opt.value === platform);
  return option?.label || platform;
}

/**
 * Obtener icono de la plataforma
 */
export function getPlatformIcon(platform: PushPlatform): string {
  const option = PLATFORM_OPTIONS.find((opt) => opt.value === platform);
  return option?.icon || '📱';
}

// ============================================================================
// FUNCIONES DE FORMATO
// ============================================================================

/**
 * Formatear fecha relativa
 */
export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffDays > 7) return date.toLocaleDateString('es-ES');
  if (diffDays > 0) return `Hace ${diffDays} día${diffDays > 1 ? 's' : ''}`;
  if (diffHours > 0) return `Hace ${diffHours} hora${diffHours > 1 ? 's' : ''}`;
  if (diffMins > 0) return `Hace ${diffMins} minuto${diffMins > 1 ? 's' : ''}`;
  return 'Ahora';
}

/**
 * Formatear fecha para mostrar
 */
export function formatNotificationDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// ============================================================================
// FUNCIONES DE FILTRADO Y ORDENAMIENTO
// ============================================================================

/**
 * Ordenar notificaciones por prioridad
 */
export function sortByPriority(notifications: INotification[]): INotification[] {
  return [...notifications].sort((a, b) => {
    return getPriorityLevel(b.priority) - getPriorityLevel(a.priority);
  });
}

/**
 * Ordenar notificaciones por fecha
 */
export function sortByDate(
  notifications: INotification[],
  order: 'asc' | 'desc' = 'desc'
): INotification[] {
  return [...notifications].sort((a, b) => {
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return order === 'desc' ? dateB - dateA : dateA - dateB;
  });
}

/**
 * Filtrar no leídas
 */
export function filterUnread(notifications: INotification[]): INotification[] {
  return notifications.filter((n) => !n.isRead);
}

/**
 * Filtrar por tipo
 */
export function filterByType(
  notifications: INotification[],
  type: NotificationType | string
): INotification[] {
  return notifications.filter((n) => n.type === type);
}

/**
 * Filtrar por prioridad
 */
export function filterByPriority(
  notifications: INotification[],
  priority: NotificationPriority
): INotification[] {
  return notifications.filter((n) => n.priority === priority);
}

/**
 * Filtrar urgentes y de alta prioridad
 */
export function filterHighPriority(notifications: INotification[]): INotification[] {
  return notifications.filter((n) => isHighPriority(n.priority));
}

// ============================================================================
// FUNCIONES DE CONFIGURACIÓN
// ============================================================================

/**
 * Verificar si un tipo está habilitado
 */
export function isTypeEnabledForChannel(
  settings: INotificationSettings,
  type: NotificationType,
  channel: 'email' | 'push'
): boolean {
  const typeMapping: Record<string, keyof INotificationSettings> = {
    [`email_${NotificationType.VIDEO_UPLOADED}`]: 'emailVideoUploads',
    [`email_${NotificationType.VIDEO_COMMENTED}`]: 'emailComments',
    [`email_${NotificationType.VIDEO_LIKED}`]: 'emailLikes',
    [`email_${NotificationType.CHANNEL_SUBSCRIBED}`]: 'emailSubscriptions',
    [`push_${NotificationType.VIDEO_UPLOADED}`]: 'pushVideoUploads',
    [`push_${NotificationType.VIDEO_COMMENTED}`]: 'pushComments',
    [`push_${NotificationType.VIDEO_LIKED}`]: 'pushLikes',
    [`push_${NotificationType.LIVE_STARTED}`]: 'pushLiveStreams',
  };

  const key = typeMapping[`${channel}_${type}`];
  if (!key) return true; // Si no hay mapping, asumir habilitado

  const channelEnabled = channel === 'email' ? settings.emailEnabled : settings.pushEnabled;
  return channelEnabled && (settings[key] as boolean);
}

/**
 * Obtener canales habilitados
 */
export function getEnabledChannels(settings: INotificationSettings): NotificationChannel[] {
  const channels: NotificationChannel[] = [];
  if (settings.emailEnabled) channels.push(NotificationChannel.EMAIL);
  if (settings.pushEnabled) channels.push(NotificationChannel.PUSH);
  if (settings.smsEnabled) channels.push(NotificationChannel.SMS);
  if (settings.inappEnabled) channels.push(NotificationChannel.IN_APP);
  return channels;
}

/**
 * Contar canales habilitados
 */
export function countEnabledChannels(settings: INotificationSettings): number {
  return getEnabledChannels(settings).length;
}

// ============================================================================
// FUNCIONES DE VALIDACIÓN
// ============================================================================

/**
 * Verificar si una notificación requiere atención
 */
export function requiresAttention(notification: INotification): boolean {
  return !notification.isRead && isHighPriority(notification.priority);
}

/**
 * Verificar si el tipo es crítico
 */
export function isCriticalType(type: NotificationType | string): boolean {
  return HIGH_PRIORITY_TYPES.includes(type as NotificationType);
}

/**
 * Verificar si el tipo es de sistema
 */
export function isSystemType(type: NotificationType | string): boolean {
  return [
    NotificationType.SYSTEM_ALERT,
    NotificationType.SYSTEM_UPDATE,
    NotificationType.SECURITY_ALERT,
    NotificationType.ACCOUNT_UPDATE,
  ].includes(type as NotificationType);
}

// ============================================================================
// EXPORT DE OPCIONES
// ============================================================================

export function getNotificationTypeOptions() {
  return NOTIFICATION_TYPE_OPTIONS;
}

export function getPriorityOptions() {
  return PRIORITY_OPTIONS;
}

export function getFrequencyOptions() {
  return FREQUENCY_OPTIONS;
}

export function getChannelOptions() {
  return CHANNEL_OPTIONS;
}

export function getPlatformOptions() {
  return PLATFORM_OPTIONS;
}
