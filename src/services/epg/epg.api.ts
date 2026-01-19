/**
 * API Client para el módulo de EPG (Electronic Program Guide)
 * Programación de contenido y guía electrónica de programas
 */

import { apiClient, type ApiResponse } from '@/lib/api/client';
import type {
  // Interfaces
  IEPGContentSchedule,
  IEPGScheduledContent,
  IEPGEntry,
  IEPGProgramSlot,
  IEPGTimeBlock,
  IEPGScheduleAnalytics,
  IEPGScheduleGap,
  IEPGBroadcastSession,
  IEPGEditorialCalendarEntry,
  EPGStats,
  // DTOs Create
  CreateEPGScheduleDto,
  CreateEPGScheduledContentDto,
  CreateEPGProgramSlotDto,
  CreateEPGTimeBlockDto,
  CreateEPGEditorialEntryDto,
  EPGBulkScheduleDto,
  // DTOs Query
  EPGQueryDto,
  EPGScheduledContentQueryDto,
  EPGGapsQueryDto,
  EPGAnalyticsQueryDto,
  // DTOs Update
  UpdateEPGScheduleDto,
  UpdateEPGScheduledContentDto,
  EPGRescheduleContentDto,
  UpdateEPGBroadcastStatusDto,
  CancelEPGScheduledContentDto,
  EndEPGBroadcastDto,
  // Responses
  PaginatedEPGResponse,
  PaginatedEPGScheduledContentResponse,
  EPGBulkScheduleResponse,
  EPGGapsResponse,
  EPGNowPlayingResponse,
  EPGUpcomingResponse,
} from '@/types/epg.types';

// =============================================================================
// HELPER
// =============================================================================

const ensureAuthToken = (): string => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
  if (!token) {
    throw new Error('No authentication token available');
  }
  return token;
};

// =============================================================================
// CALENDARIOS DE CONTENIDO
// =============================================================================

/**
 * Crear un nuevo calendario de contenido
 */
export const createContentSchedule = async (
  data: CreateEPGScheduleDto
): Promise<ApiResponse<IEPGContentSchedule>> => {
  const token = ensureAuthToken();
  return apiClient.post<IEPGContentSchedule>('/content/schedules', data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

/**
 * Obtener un calendario por ID
 */
export const getContentSchedule = async (
  scheduleId: string
): Promise<ApiResponse<IEPGContentSchedule>> => {
  return apiClient.get<IEPGContentSchedule>(`/content/schedules/${scheduleId}`);
};

/**
 * Obtener calendarios de un canal
 */
export const getChannelSchedules = async (
  channelId: string
): Promise<ApiResponse<IEPGContentSchedule[]>> => {
  return apiClient.get<IEPGContentSchedule[]>(`/content/channels/${channelId}/schedules`);
};

/**
 * Actualizar un calendario
 */
export const updateContentSchedule = async (
  scheduleId: string,
  data: UpdateEPGScheduleDto
): Promise<ApiResponse<IEPGContentSchedule>> => {
  const token = ensureAuthToken();
  return apiClient.put<IEPGContentSchedule>(`/content/schedules/${scheduleId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

/**
 * Eliminar un calendario
 */
export const deleteContentSchedule = async (scheduleId: string): Promise<ApiResponse<void>> => {
  const token = ensureAuthToken();
  return apiClient.delete<void>(`/content/schedules/${scheduleId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

// =============================================================================
// CONTENIDO PROGRAMADO
// =============================================================================

/**
 * Programar contenido
 */
export const createScheduledContent = async (
  data: CreateEPGScheduledContentDto
): Promise<ApiResponse<IEPGScheduledContent>> => {
  const token = ensureAuthToken();
  return apiClient.post<IEPGScheduledContent>('/content/scheduled', data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

/**
 * Programación masiva
 */
export const bulkScheduleContent = async (
  data: EPGBulkScheduleDto
): Promise<ApiResponse<EPGBulkScheduleResponse>> => {
  const token = ensureAuthToken();
  return apiClient.post<EPGBulkScheduleResponse>('/content/scheduled/bulk', data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

/**
 * Obtener contenido programado por ID
 */
export const getScheduledContent = async (
  id: string
): Promise<ApiResponse<IEPGScheduledContent>> => {
  return apiClient.get<IEPGScheduledContent>(`/content/scheduled/${id}`);
};

/**
 * Obtener contenido programado de un calendario
 */
export const getScheduleContent = async (
  scheduleId: string,
  query?: EPGScheduledContentQueryDto
): Promise<ApiResponse<PaginatedEPGScheduledContentResponse>> => {
  const params = new URLSearchParams();
  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, String(value));
      }
    });
  }
  const queryString = params.toString();
  const url = `/content/schedules/${scheduleId}/content${queryString ? `?${queryString}` : ''}`;
  return apiClient.get<PaginatedEPGScheduledContentResponse>(url);
};

/**
 * Actualizar contenido programado
 */
export const updateScheduledContent = async (
  id: string,
  data: UpdateEPGScheduledContentDto
): Promise<ApiResponse<IEPGScheduledContent>> => {
  const token = ensureAuthToken();
  return apiClient.put<IEPGScheduledContent>(`/content/scheduled/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

/**
 * Reprogramar contenido
 */
export const rescheduleContent = async (
  id: string,
  data: EPGRescheduleContentDto
): Promise<ApiResponse<IEPGScheduledContent>> => {
  const token = ensureAuthToken();
  return apiClient.patch<IEPGScheduledContent>(`/content/scheduled/${id}/reschedule`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

/**
 * Cancelar contenido programado
 */
export const cancelScheduledContent = async (
  id: string,
  data?: CancelEPGScheduledContentDto
): Promise<ApiResponse<IEPGScheduledContent>> => {
  const token = ensureAuthToken();
  return apiClient.patch<IEPGScheduledContent>(`/content/scheduled/${id}/cancel`, data || {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

/**
 * Eliminar contenido programado
 */
export const deleteScheduledContent = async (id: string): Promise<ApiResponse<void>> => {
  const token = ensureAuthToken();
  return apiClient.delete<void>(`/content/scheduled/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

// =============================================================================
// EPG (GUÍA ELECTRÓNICA DE PROGRAMACIÓN)
// =============================================================================

/**
 * Obtener EPG completo
 */
export const getEPG = async (
  query?: EPGQueryDto
): Promise<ApiResponse<PaginatedEPGResponse>> => {
  const params = new URLSearchParams();
  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          value.forEach((v) => params.append(`${key}[]`, String(v)));
        } else {
          params.append(key, String(value));
        }
      }
    });
  }
  const queryString = params.toString();
  const url = `/content/epg${queryString ? `?${queryString}` : ''}`;
  return apiClient.get<PaginatedEPGResponse>(url);
};

/**
 * Qué está en vivo ahora
 */
export const getNowPlaying = async (
  channelIds?: string[]
): Promise<ApiResponse<EPGNowPlayingResponse[]>> => {
  const params = new URLSearchParams();
  if (channelIds?.length) {
    channelIds.forEach((id) => params.append('channelIds[]', id));
  }
  const queryString = params.toString();
  const url = `/content/epg/now${queryString ? `?${queryString}` : ''}`;
  return apiClient.get<EPGNowPlayingResponse[]>(url);
};

/**
 * Próximas transmisiones de un canal
 */
export const getChannelUpcoming = async (
  channelId: string,
  limit?: number
): Promise<ApiResponse<EPGUpcomingResponse>> => {
  const params = new URLSearchParams();
  if (limit) params.append('limit', String(limit));
  const queryString = params.toString();
  const url = `/content/channels/${channelId}/upcoming${queryString ? `?${queryString}` : ''}`;
  return apiClient.get<EPGUpcomingResponse>(url);
};

/**
 * Contenido actualmente en transmisión de un canal
 */
export const getChannelNow = async (
  channelId: string
): Promise<ApiResponse<IEPGEntry | null>> => {
  return apiClient.get<IEPGEntry | null>(`/content/channels/${channelId}/now`);
};

// =============================================================================
// SLOTS DE PROGRAMA
// =============================================================================

/**
 * Crear slot de programa
 */
export const createProgramSlot = async (
  data: CreateEPGProgramSlotDto
): Promise<ApiResponse<IEPGProgramSlot>> => {
  const token = ensureAuthToken();
  return apiClient.post<IEPGProgramSlot>('/content/program-slots', data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

/**
 * Obtener slots de un calendario
 */
export const getScheduleProgramSlots = async (
  scheduleId: string
): Promise<ApiResponse<IEPGProgramSlot[]>> => {
  return apiClient.get<IEPGProgramSlot[]>(`/content/schedules/${scheduleId}/program-slots`);
};

/**
 * Actualizar slot de programa
 */
export const updateProgramSlot = async (
  slotId: string,
  data: Partial<CreateEPGProgramSlotDto>
): Promise<ApiResponse<IEPGProgramSlot>> => {
  const token = ensureAuthToken();
  return apiClient.put<IEPGProgramSlot>(`/content/program-slots/${slotId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

/**
 * Eliminar slot de programa
 */
export const deleteProgramSlot = async (slotId: string): Promise<ApiResponse<void>> => {
  const token = ensureAuthToken();
  return apiClient.delete<void>(`/content/program-slots/${slotId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

// =============================================================================
// BLOQUES DE TIEMPO
// =============================================================================

/**
 * Crear bloque de tiempo
 */
export const createTimeBlock = async (
  data: CreateEPGTimeBlockDto
): Promise<ApiResponse<IEPGTimeBlock>> => {
  const token = ensureAuthToken();
  return apiClient.post<IEPGTimeBlock>('/content/time-blocks', data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

/**
 * Obtener bloques de tiempo de un calendario
 */
export const getScheduleTimeBlocks = async (
  scheduleId: string
): Promise<ApiResponse<IEPGTimeBlock[]>> => {
  return apiClient.get<IEPGTimeBlock[]>(`/content/schedules/${scheduleId}/time-blocks`);
};

/**
 * Actualizar bloque de tiempo
 */
export const updateTimeBlock = async (
  blockId: string,
  data: Partial<CreateEPGTimeBlockDto>
): Promise<ApiResponse<IEPGTimeBlock>> => {
  const token = ensureAuthToken();
  return apiClient.put<IEPGTimeBlock>(`/content/time-blocks/${blockId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

/**
 * Eliminar bloque de tiempo
 */
export const deleteTimeBlock = async (blockId: string): Promise<ApiResponse<void>> => {
  const token = ensureAuthToken();
  return apiClient.delete<void>(`/content/time-blocks/${blockId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

// =============================================================================
// CALENDARIO EDITORIAL
// =============================================================================

/**
 * Crear entrada editorial
 */
export const createEditorialEntry = async (
  data: CreateEPGEditorialEntryDto
): Promise<ApiResponse<IEPGEditorialCalendarEntry>> => {
  const token = ensureAuthToken();
  return apiClient.post<IEPGEditorialCalendarEntry>('/content/editorial', data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

/**
 * Obtener entradas editoriales
 */
export const getEditorialEntries = async (
  query?: { startDate?: string; endDate?: string; status?: string }
): Promise<ApiResponse<IEPGEditorialCalendarEntry[]>> => {
  const params = new URLSearchParams();
  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
  }
  const queryString = params.toString();
  const url = `/content/editorial${queryString ? `?${queryString}` : ''}`;
  return apiClient.get<IEPGEditorialCalendarEntry[]>(url);
};

/**
 * Actualizar entrada editorial
 */
export const updateEditorialEntry = async (
  entryId: string,
  data: Partial<CreateEPGEditorialEntryDto>
): Promise<ApiResponse<IEPGEditorialCalendarEntry>> => {
  const token = ensureAuthToken();
  return apiClient.put<IEPGEditorialCalendarEntry>(`/content/editorial/${entryId}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

/**
 * Eliminar entrada editorial
 */
export const deleteEditorialEntry = async (entryId: string): Promise<ApiResponse<void>> => {
  const token = ensureAuthToken();
  return apiClient.delete<void>(`/content/editorial/${entryId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

// =============================================================================
// ANÁLISIS DE PROGRAMACIÓN
// =============================================================================

/**
 * Encontrar huecos en la programación
 */
export const getScheduleGaps = async (
  scheduleId: string,
  query: EPGGapsQueryDto
): Promise<ApiResponse<EPGGapsResponse>> => {
  const token = ensureAuthToken();
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.append(key, String(value));
    }
  });
  return apiClient.get<EPGGapsResponse>(
    `/content/schedules/${scheduleId}/gaps?${params.toString()}`,
    undefined,
    { headers: { Authorization: `Bearer ${token}` } }
  );
};

/**
 * Obtener analíticas del calendario
 */
export const getScheduleAnalytics = async (
  scheduleId: string,
  query: EPGAnalyticsQueryDto
): Promise<ApiResponse<IEPGScheduleAnalytics>> => {
  const token = ensureAuthToken();
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value) params.append(key, value);
  });
  return apiClient.get<IEPGScheduleAnalytics>(
    `/content/schedules/${scheduleId}/analytics?${params.toString()}`,
    undefined,
    { headers: { Authorization: `Bearer ${token}` } }
  );
};

/**
 * Obtener estadísticas generales de EPG
 */
export const getEPGStats = async (): Promise<ApiResponse<EPGStats>> => {
  const token = ensureAuthToken();
  return apiClient.get<EPGStats>('/content/epg/stats', undefined, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

// =============================================================================
// CONTROL DE TRANSMISIÓN
// =============================================================================

/**
 * Iniciar transmisión
 */
export const startBroadcast = async (
  scheduledContentId: string
): Promise<ApiResponse<IEPGBroadcastSession>> => {
  const token = ensureAuthToken();
  return apiClient.post<IEPGBroadcastSession>(
    `/content/scheduled/${scheduledContentId}/broadcast/start`,
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
};

/**
 * Finalizar transmisión
 */
export const endBroadcast = async (
  scheduledContentId: string,
  data?: EndEPGBroadcastDto
): Promise<ApiResponse<IEPGBroadcastSession>> => {
  const token = ensureAuthToken();
  return apiClient.post<IEPGBroadcastSession>(
    `/content/scheduled/${scheduledContentId}/broadcast/end`,
    data || {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
};

/**
 * Actualizar estado de transmisión
 */
export const updateBroadcastStatus = async (
  scheduledContentId: string,
  data: UpdateEPGBroadcastStatusDto
): Promise<ApiResponse<IEPGBroadcastSession>> => {
  const token = ensureAuthToken();
  return apiClient.patch<IEPGBroadcastSession>(
    `/content/scheduled/${scheduledContentId}/broadcast/status`,
    data,
    { headers: { Authorization: `Bearer ${token}` } }
  );
};

/**
 * Obtener sesión de transmisión actual
 */
export const getBroadcastSession = async (
  scheduledContentId: string
): Promise<ApiResponse<IEPGBroadcastSession | null>> => {
  return apiClient.get<IEPGBroadcastSession | null>(
    `/content/scheduled/${scheduledContentId}/broadcast`
  );
};

// =============================================================================
// EXPORT NAMESPACE
// =============================================================================

export const epgApi = {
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
  
  // Slots
  createProgramSlot,
  getScheduleProgramSlots,
  updateProgramSlot,
  deleteProgramSlot,
  
  // Bloques de tiempo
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
};

export default epgApi;
