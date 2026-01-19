/**
 * Servicio de EPG (Electronic Program Guide)
 * Capa de servicio con caché, formatters y utilidades
 */

import * as epgApi from './epg.api';
import { extractData } from '@/lib/api/helpers';
import type {
  IEPGContentSchedule,
  IEPGScheduledContent,
  IEPGEntry,
  IEPGProgramSlot,
  IEPGTimeBlock,
  IEPGScheduleAnalytics,
  IEPGEditorialCalendarEntry,
  IEPGBroadcastSession,
  EPGStats,
  CreateEPGScheduleDto,
  CreateEPGScheduledContentDto,
  CreateEPGProgramSlotDto,
  CreateEPGTimeBlockDto,
  CreateEPGEditorialEntryDto,
  EPGBulkScheduleDto,
  EPGQueryDto,
  EPGScheduledContentQueryDto,
  EPGGapsQueryDto,
  EPGAnalyticsQueryDto,
  UpdateEPGScheduleDto,
  UpdateEPGScheduledContentDto,
  EPGRescheduleContentDto,
  UpdateEPGBroadcastStatusDto,
  CancelEPGScheduledContentDto,
  EndEPGBroadcastDto,
  PaginatedEPGResponse,
  PaginatedEPGScheduledContentResponse,
  EPGBulkScheduleResponse,
  EPGGapsResponse,
  EPGNowPlayingResponse,
  EPGUpcomingResponse,
  EPGDayOfWeek,
} from '@/types/epg.types';

// Import enums as values (not types)
import {
  EPGContentType,
  EPGScheduleStatus,
  EPGSchedulePriority,
  EPGBroadcastStatus,
  EPGEntryType,
  EPGEditorialStatus,
  EPGRecurrenceType,
  EPG_DAY_NAMES,
  EPG_DAY_ABBREVIATIONS,
} from '@/types/epg.types';

// =============================================================================
// CACHE CONFIG
// =============================================================================

export const CACHE_TTL = {
  epg: 2 * 60 * 1000,           // 2 minutos
  schedules: 5 * 60 * 1000,      // 5 minutos
  scheduledContent: 2 * 60 * 1000, // 2 minutos
  nowPlaying: 30 * 1000,         // 30 segundos
  stats: 5 * 60 * 1000,          // 5 minutos
  analytics: 10 * 60 * 1000,     // 10 minutos
};

// =============================================================================
// CALENDARIOS DE CONTENIDO
// =============================================================================

/**
 * Crear calendario de contenido
 */
export const createContentSchedule = async (
  data: CreateEPGScheduleDto
): Promise<IEPGContentSchedule> => {
  return extractData(await epgApi.createContentSchedule(data));
};

/**
 * Obtener calendario por ID
 */
export const getContentSchedule = async (
  scheduleId: string
): Promise<IEPGContentSchedule> => {
  return extractData(await epgApi.getContentSchedule(scheduleId));
};

/**
 * Obtener calendarios de un canal
 */
export const getChannelSchedules = async (
  channelId: string
): Promise<IEPGContentSchedule[]> => {
  return extractData(await epgApi.getChannelSchedules(channelId));
};

/**
 * Actualizar calendario
 */
export const updateContentSchedule = async (
  scheduleId: string,
  data: UpdateEPGScheduleDto
): Promise<IEPGContentSchedule> => {
  return extractData(await epgApi.updateContentSchedule(scheduleId, data));
};

/**
 * Eliminar calendario
 */
export const deleteContentSchedule = async (scheduleId: string): Promise<void> => {
  return extractData(await epgApi.deleteContentSchedule(scheduleId));
};

// =============================================================================
// CONTENIDO PROGRAMADO
// =============================================================================

/**
 * Programar contenido
 */
export const createScheduledContent = async (
  data: CreateEPGScheduledContentDto
): Promise<IEPGScheduledContent> => {
  return extractData(await epgApi.createScheduledContent(data));
};

/**
 * Programación masiva
 */
export const bulkScheduleContent = async (
  data: EPGBulkScheduleDto
): Promise<EPGBulkScheduleResponse> => {
  return extractData(await epgApi.bulkScheduleContent(data));
};

/**
 * Obtener contenido programado
 */
export const getScheduledContent = async (
  id: string
): Promise<IEPGScheduledContent> => {
  return extractData(await epgApi.getScheduledContent(id));
};

/**
 * Obtener contenido de un calendario
 */
export const getScheduleContent = async (
  scheduleId: string,
  query?: EPGScheduledContentQueryDto
): Promise<PaginatedEPGScheduledContentResponse> => {
  return extractData(await epgApi.getScheduleContent(scheduleId, query));
};

/**
 * Actualizar contenido programado
 */
export const updateScheduledContent = async (
  id: string,
  data: UpdateEPGScheduledContentDto
): Promise<IEPGScheduledContent> => {
  return extractData(await epgApi.updateScheduledContent(id, data));
};

/**
 * Reprogramar contenido
 */
export const rescheduleContent = async (
  id: string,
  data: EPGRescheduleContentDto
): Promise<IEPGScheduledContent> => {
  return extractData(await epgApi.rescheduleContent(id, data));
};

/**
 * Cancelar contenido programado
 */
export const cancelScheduledContent = async (
  id: string,
  data?: CancelEPGScheduledContentDto
): Promise<IEPGScheduledContent> => {
  return extractData(await epgApi.cancelScheduledContent(id, data));
};

/**
 * Eliminar contenido programado
 */
export const deleteScheduledContent = async (id: string): Promise<void> => {
  return extractData(await epgApi.deleteScheduledContent(id));
};

// =============================================================================
// EPG
// =============================================================================

/**
 * Obtener EPG
 */
export const getEPG = async (
  query?: EPGQueryDto
): Promise<PaginatedEPGResponse> => {
  return extractData(await epgApi.getEPG(query));
};

/**
 * Qué está en vivo ahora
 */
export const getNowPlaying = async (
  channelIds?: string[]
): Promise<EPGNowPlayingResponse[]> => {
  return extractData(await epgApi.getNowPlaying(channelIds));
};

/**
 * Próximas transmisiones
 */
export const getChannelUpcoming = async (
  channelId: string,
  limit?: number
): Promise<EPGUpcomingResponse> => {
  return extractData(await epgApi.getChannelUpcoming(channelId, limit));
};

/**
 * En transmisión ahora
 */
export const getChannelNow = async (
  channelId: string
): Promise<IEPGEntry | null> => {
  return extractData(await epgApi.getChannelNow(channelId));
};

// =============================================================================
// SLOTS Y BLOQUES
// =============================================================================

/**
 * Crear slot de programa
 */
export const createProgramSlot = async (
  data: CreateEPGProgramSlotDto
): Promise<IEPGProgramSlot> => {
  return extractData(await epgApi.createProgramSlot(data));
};

/**
 * Obtener slots de programa
 */
export const getScheduleProgramSlots = async (
  scheduleId: string
): Promise<IEPGProgramSlot[]> => {
  return extractData(await epgApi.getScheduleProgramSlots(scheduleId));
};

/**
 * Actualizar slot
 */
export const updateProgramSlot = async (
  slotId: string,
  data: Partial<CreateEPGProgramSlotDto>
): Promise<IEPGProgramSlot> => {
  return extractData(await epgApi.updateProgramSlot(slotId, data));
};

/**
 * Eliminar slot
 */
export const deleteProgramSlot = async (slotId: string): Promise<void> => {
  return extractData(await epgApi.deleteProgramSlot(slotId));
};

/**
 * Crear bloque de tiempo
 */
export const createTimeBlock = async (
  data: CreateEPGTimeBlockDto
): Promise<IEPGTimeBlock> => {
  return extractData(await epgApi.createTimeBlock(data));
};

/**
 * Obtener bloques de tiempo
 */
export const getScheduleTimeBlocks = async (
  scheduleId: string
): Promise<IEPGTimeBlock[]> => {
  return extractData(await epgApi.getScheduleTimeBlocks(scheduleId));
};

/**
 * Actualizar bloque
 */
export const updateTimeBlock = async (
  blockId: string,
  data: Partial<CreateEPGTimeBlockDto>
): Promise<IEPGTimeBlock> => {
  return extractData(await epgApi.updateTimeBlock(blockId, data));
};

/**
 * Eliminar bloque
 */
export const deleteTimeBlock = async (blockId: string): Promise<void> => {
  return extractData(await epgApi.deleteTimeBlock(blockId));
};

// =============================================================================
// EDITORIAL
// =============================================================================

/**
 * Crear entrada editorial
 */
export const createEditorialEntry = async (
  data: CreateEPGEditorialEntryDto
): Promise<IEPGEditorialCalendarEntry> => {
  return extractData(await epgApi.createEditorialEntry(data));
};

/**
 * Obtener entradas editoriales
 */
export const getEditorialEntries = async (
  query?: { startDate?: string; endDate?: string; status?: string }
): Promise<IEPGEditorialCalendarEntry[]> => {
  return extractData(await epgApi.getEditorialEntries(query));
};

/**
 * Actualizar entrada editorial
 */
export const updateEditorialEntry = async (
  entryId: string,
  data: Partial<CreateEPGEditorialEntryDto>
): Promise<IEPGEditorialCalendarEntry> => {
  return extractData(await epgApi.updateEditorialEntry(entryId, data));
};

/**
 * Eliminar entrada editorial
 */
export const deleteEditorialEntry = async (entryId: string): Promise<void> => {
  return extractData(await epgApi.deleteEditorialEntry(entryId));
};

// =============================================================================
// ANÁLISIS
// =============================================================================

/**
 * Obtener huecos en programación
 */
export const getScheduleGaps = async (
  scheduleId: string,
  query: EPGGapsQueryDto
): Promise<EPGGapsResponse> => {
  return extractData(await epgApi.getScheduleGaps(scheduleId, query));
};

/**
 * Obtener analíticas
 */
export const getScheduleAnalytics = async (
  scheduleId: string,
  query: EPGAnalyticsQueryDto
): Promise<IEPGScheduleAnalytics> => {
  return extractData(await epgApi.getScheduleAnalytics(scheduleId, query));
};

/**
 * Estadísticas generales
 */
export const getEPGStats = async (): Promise<EPGStats> => {
  return extractData(await epgApi.getEPGStats());
};

// =============================================================================
// TRANSMISIÓN
// =============================================================================

/**
 * Iniciar transmisión
 */
export const startBroadcast = async (
  scheduledContentId: string
): Promise<IEPGBroadcastSession> => {
  return extractData(await epgApi.startBroadcast(scheduledContentId));
};

/**
 * Finalizar transmisión
 */
export const endBroadcast = async (
  scheduledContentId: string,
  data?: EndEPGBroadcastDto
): Promise<IEPGBroadcastSession> => {
  return extractData(await epgApi.endBroadcast(scheduledContentId, data));
};

/**
 * Actualizar estado de transmisión
 */
export const updateBroadcastStatus = async (
  scheduledContentId: string,
  data: UpdateEPGBroadcastStatusDto
): Promise<IEPGBroadcastSession> => {
  return extractData(await epgApi.updateBroadcastStatus(scheduledContentId, data));
};

/**
 * Obtener sesión de transmisión
 */
export const getBroadcastSession = async (
  scheduledContentId: string
): Promise<IEPGBroadcastSession | null> => {
  return extractData(await epgApi.getBroadcastSession(scheduledContentId));
};

// =============================================================================
// FORMATTERS
// =============================================================================

/**
 * Formatear tipo de contenido
 */
export const formatContentType = (type: EPGContentType): { label: string; icon: string; color: string } => {
  const types: Record<EPGContentType, { label: string; icon: string; color: string }> = {
    [EPGContentType.VIDEO]: { label: 'Video', icon: '🎬', color: 'text-blue-400' },
    [EPGContentType.LIVE_STREAM]: { label: 'En vivo', icon: '📡', color: 'text-red-400' },
    [EPGContentType.MOVIE]: { label: 'Película', icon: '🎥', color: 'text-purple-400' },
    [EPGContentType.SERIES_EPISODE]: { label: 'Serie', icon: '📺', color: 'text-indigo-400' },
    [EPGContentType.DOCUMENTARY]: { label: 'Documental', icon: '🎞️', color: 'text-cyan-400' },
    [EPGContentType.NEWS]: { label: 'Noticias', icon: '📰', color: 'text-blue-300' },
    [EPGContentType.SPORTS]: { label: 'Deportes', icon: '⚽', color: 'text-green-400' },
    [EPGContentType.MUSIC]: { label: 'Música', icon: '🎵', color: 'text-pink-400' },
    [EPGContentType.KIDS]: { label: 'Infantil', icon: '🧸', color: 'text-yellow-400' },
    [EPGContentType.PROMO]: { label: 'Promocional', icon: '📢', color: 'text-orange-400' },
    [EPGContentType.AD_BLOCK]: { label: 'Publicidad', icon: '📣', color: 'text-gray-400' },
    [EPGContentType.FILLER]: { label: 'Relleno', icon: '⏳', color: 'text-gray-500' },
  };
  return types[type] || { label: type, icon: '📋', color: 'text-gray-400' };
};

/**
 * Formatear estado de programación
 */
export const formatScheduleStatus = (status: EPGScheduleStatus): { label: string; icon: string; color: string } => {
  const statuses: Record<EPGScheduleStatus, { label: string; icon: string; color: string }> = {
    [EPGScheduleStatus.DRAFT]: { label: 'Borrador', icon: '📝', color: 'text-gray-400' },
    [EPGScheduleStatus.SCHEDULED]: { label: 'Programado', icon: '📅', color: 'text-blue-400' },
    [EPGScheduleStatus.APPROVED]: { label: 'Aprobado', icon: '✅', color: 'text-green-400' },
    [EPGScheduleStatus.LIVE]: { label: 'En vivo', icon: '🔴', color: 'text-red-400' },
    [EPGScheduleStatus.COMPLETED]: { label: 'Completado', icon: '✓', color: 'text-green-500' },
    [EPGScheduleStatus.CANCELLED]: { label: 'Cancelado', icon: '❌', color: 'text-red-500' },
    [EPGScheduleStatus.SKIPPED]: { label: 'Omitido', icon: '⏭️', color: 'text-yellow-400' },
    [EPGScheduleStatus.ERROR]: { label: 'Error', icon: '⚠️', color: 'text-red-600' },
  };
  return statuses[status] || { label: status, icon: '❓', color: 'text-gray-400' };
};

/**
 * Formatear prioridad
 */
export const formatPriority = (priority: EPGSchedulePriority): { label: string; icon: string; color: string } => {
  const priorities: Record<EPGSchedulePriority, { label: string; icon: string; color: string }> = {
    [EPGSchedulePriority.LOW]: { label: 'Baja', icon: '🔽', color: 'text-gray-400' },
    [EPGSchedulePriority.NORMAL]: { label: 'Normal', icon: '➖', color: 'text-blue-400' },
    [EPGSchedulePriority.HIGH]: { label: 'Alta', icon: '🔼', color: 'text-orange-400' },
    [EPGSchedulePriority.CRITICAL]: { label: 'Crítica', icon: '🔺', color: 'text-red-400' },
  };
  return priorities[priority] || { label: priority, icon: '❓', color: 'text-gray-400' };
};

/**
 * Formatear estado de transmisión
 */
export const formatBroadcastStatus = (status: EPGBroadcastStatus): { label: string; icon: string; color: string } => {
  const statuses: Record<EPGBroadcastStatus, { label: string; icon: string; color: string }> = {
    [EPGBroadcastStatus.PENDING]: { label: 'Pendiente', icon: '⏳', color: 'text-gray-400' },
    [EPGBroadcastStatus.BUFFERING]: { label: 'Buffering', icon: '🔄', color: 'text-yellow-400' },
    [EPGBroadcastStatus.BROADCASTING]: { label: 'Transmitiendo', icon: '📡', color: 'text-green-400' },
    [EPGBroadcastStatus.PAUSED]: { label: 'Pausado', icon: '⏸️', color: 'text-yellow-500' },
    [EPGBroadcastStatus.COMPLETED]: { label: 'Completado', icon: '✓', color: 'text-green-500' },
    [EPGBroadcastStatus.FAILED]: { label: 'Fallido', icon: '❌', color: 'text-red-500' },
  };
  return statuses[status] || { label: status, icon: '❓', color: 'text-gray-400' };
};

/**
 * Formatear tipo de entrada EPG
 */
export const formatEntryType = (type: EPGEntryType): { label: string; icon: string } => {
  const types: Record<EPGEntryType, { label: string; icon: string }> = {
    [EPGEntryType.PROGRAM]: { label: 'Programa', icon: '📺' },
    [EPGEntryType.COMMERCIAL]: { label: 'Comercial', icon: '📣' },
    [EPGEntryType.STATION_ID]: { label: 'ID Estación', icon: '📻' },
    [EPGEntryType.FILLER]: { label: 'Relleno', icon: '⏳' },
    [EPGEntryType.LIVE_EVENT]: { label: 'Evento en vivo', icon: '🎪' },
  };
  return types[type] || { label: type, icon: '📋' };
};

/**
 * Formatear estado editorial
 */
export const formatEditorialStatus = (status: EPGEditorialStatus): { label: string; icon: string; color: string } => {
  const statuses: Record<EPGEditorialStatus, { label: string; icon: string; color: string }> = {
    [EPGEditorialStatus.PENDING_REVIEW]: { label: 'Pendiente', icon: '⏳', color: 'text-gray-400' },
    [EPGEditorialStatus.IN_REVIEW]: { label: 'En revisión', icon: '👀', color: 'text-blue-400' },
    [EPGEditorialStatus.APPROVED]: { label: 'Aprobado', icon: '✅', color: 'text-green-400' },
    [EPGEditorialStatus.REJECTED]: { label: 'Rechazado', icon: '❌', color: 'text-red-400' },
    [EPGEditorialStatus.NEEDS_REVISION]: { label: 'Requiere revisión', icon: '🔄', color: 'text-yellow-400' },
    [EPGEditorialStatus.PUBLISHED]: { label: 'Publicado', icon: '📢', color: 'text-green-500' },
    [EPGEditorialStatus.ARCHIVED]: { label: 'Archivado', icon: '📦', color: 'text-gray-500' },
  };
  return statuses[status] || { label: status, icon: '❓', color: 'text-gray-400' };
};

/**
 * Formatear tipo de recurrencia
 */
export const formatRecurrenceType = (type: EPGRecurrenceType): string => {
  const types: Record<EPGRecurrenceType, string> = {
    [EPGRecurrenceType.NONE]: 'Sin recurrencia',
    [EPGRecurrenceType.DAILY]: 'Diario',
    [EPGRecurrenceType.WEEKLY]: 'Semanal',
    [EPGRecurrenceType.BIWEEKLY]: 'Quincenal',
    [EPGRecurrenceType.MONTHLY]: 'Mensual',
    [EPGRecurrenceType.CUSTOM]: 'Personalizado',
  };
  return types[type] || type;
};

/**
 * Obtener nombre del día
 */
export const getDayName = (day: EPGDayOfWeek): string => {
  return EPG_DAY_NAMES[day] || String(day);
};

/**
 * Obtener abreviación del día
 */
export const getDayAbbreviation = (day: EPGDayOfWeek): string => {
  return EPG_DAY_ABBREVIATIONS[day] || String(day);
};

// =============================================================================
// UTILITIES
// =============================================================================

/**
 * Formatear duración en segundos a string legible
 */
export const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  }
  return `${secs}s`;
};

/**
 * Formatear duración en minutos
 */
export const formatDurationMinutes = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours > 0) {
    return `${hours}h ${mins > 0 ? `${mins}m` : ''}`;
  }
  return `${mins}m`;
};

/**
 * Formatear hora (HH:mm)
 */
export const formatTime = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
};

/**
 * Formatear fecha y hora
 */
export const formatDateTime = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleString('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Formatear fecha
 */
export const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

/**
 * Calcular progreso de transmisión
 */
export const calculateProgress = (startTime: Date | string, endTime: Date | string): number => {
  const now = new Date().getTime();
  const start = typeof startTime === 'string' ? new Date(startTime).getTime() : startTime.getTime();
  const end = typeof endTime === 'string' ? new Date(endTime).getTime() : endTime.getTime();
  
  if (now < start) return 0;
  if (now > end) return 100;
  
  return Math.round(((now - start) / (end - start)) * 100);
};

/**
 * Verificar si está en vivo ahora
 */
export const isLiveNow = (startTime: Date | string, endTime: Date | string): boolean => {
  const now = new Date().getTime();
  const start = typeof startTime === 'string' ? new Date(startTime).getTime() : startTime.getTime();
  const end = typeof endTime === 'string' ? new Date(endTime).getTime() : endTime.getTime();
  return now >= start && now <= end;
};

/**
 * Verificar si es próximo (dentro de las próximas horas)
 */
export const isUpcoming = (startTime: Date | string, hoursAhead: number = 2): boolean => {
  const now = new Date().getTime();
  const start = typeof startTime === 'string' ? new Date(startTime).getTime() : startTime.getTime();
  const threshold = now + (hoursAhead * 60 * 60 * 1000);
  return start > now && start <= threshold;
};

/**
 * Calcular fill rate de programación
 */
export const calculateFillRate = (filledMinutes: number, totalMinutes: number): number => {
  if (totalMinutes === 0) return 0;
  return Math.round((filledMinutes / totalMinutes) * 100);
};

/**
 * Generar color basado en fill rate
 */
export const getFillRateColor = (fillRate: number): string => {
  if (fillRate >= 90) return 'text-green-400';
  if (fillRate >= 70) return 'text-yellow-400';
  if (fillRate >= 50) return 'text-orange-400';
  return 'text-red-400';
};

/**
 * Agrupar entradas EPG por canal
 */
export const groupByChannel = (entries: IEPGEntry[]): Record<string, IEPGEntry[]> => {
  return entries.reduce((acc, entry) => {
    if (!acc[entry.channelId]) {
      acc[entry.channelId] = [];
    }
    acc[entry.channelId].push(entry);
    return acc;
  }, {} as Record<string, IEPGEntry[]>);
};

/**
 * Agrupar entradas EPG por fecha
 */
export const groupByDate = (entries: IEPGEntry[]): Record<string, IEPGEntry[]> => {
  return entries.reduce((acc, entry) => {
    const date = formatDate(entry.startTime);
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(entry);
    return acc;
  }, {} as Record<string, IEPGEntry[]>);
};

// =============================================================================
// EXPORT SERVICE
// =============================================================================

export const epgService = {
  // Calendarios
  createContentSchedule,
  getContentSchedule,
  getChannelSchedules,
  updateContentSchedule,
  deleteContentSchedule,
  
  // Contenido programado
  createScheduledContent,
  bulkScheduleContent,
  getScheduledContent,
  getScheduleContent,
  updateScheduledContent,
  rescheduleContent,
  cancelScheduledContent,
  deleteScheduledContent,
  
  // EPG
  getEPG,
  getNowPlaying,
  getChannelUpcoming,
  getChannelNow,
  
  // Slots y bloques
  createProgramSlot,
  getScheduleProgramSlots,
  updateProgramSlot,
  deleteProgramSlot,
  createTimeBlock,
  getScheduleTimeBlocks,
  updateTimeBlock,
  deleteTimeBlock,
  
  // Editorial
  createEditorialEntry,
  getEditorialEntries,
  updateEditorialEntry,
  deleteEditorialEntry,
  
  // Análisis
  getScheduleGaps,
  getScheduleAnalytics,
  getEPGStats,
  
  // Transmisión
  startBroadcast,
  endBroadcast,
  updateBroadcastStatus,
  getBroadcastSession,
  
  // Formatters
  formatContentType,
  formatScheduleStatus,
  formatPriority,
  formatBroadcastStatus,
  formatEntryType,
  formatEditorialStatus,
  formatRecurrenceType,
  getDayName,
  getDayAbbreviation,
  
  // Utilities
  formatDuration,
  formatDurationMinutes,
  formatTime,
  formatDateTime,
  formatDate,
  calculateProgress,
  isLiveNow,
  isUpcoming,
  calculateFillRate,
  getFillRateColor,
  groupByChannel,
  groupByDate,
  
  // Cache TTL export
  CACHE_TTL,
};

export default epgService;
