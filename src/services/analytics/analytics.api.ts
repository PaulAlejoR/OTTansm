/**
 * Analytics API Service
 * Funciones para interactuar con los endpoints de analytics
 */

import type {
  IAnalyticsEvent,
  IWatchHistory,
  IVideoStats,
  IRealTimeMetrics,
  IAudienceAnalytics,
  IRetentionAnalytics,
  IKPIDashboard,
  ITimeSeries,
  ITopVideo,
  IEventsResponse,
  IWatchHistoryResponse,
  IEventCountByType,
  ICleanupResponse,
  IEventRegisteredResponse,
  IBatchEventResponse,
  CreateAnalyticsEventDto,
  TrackVideoEventDto,
  TrackEngagementEventDto,
  TrackPageViewDto,
  TrackSearchEventDto,
  TrackEventBatchDto,
  UpdateWatchHistoryDto,
  QueryEventsDto,
  TimeSeriesQueryDto,
  AudienceQueryDto,
  RetentionQueryDto,
  KPIQueryDto,
  VideoStatsQueryDto,
  IncrementVideoStatsDto,
  CleanupDto,
} from '@/types/analytics.types';
import { DeviceType } from '@/types/analytics.types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

// ============================================================================
// Helper Functions
// ============================================================================

async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Error desconocido' }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

function buildQueryString(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      if (Array.isArray(value)) {
        value.forEach((v) => searchParams.append(key, String(v)));
      } else {
        searchParams.append(key, String(value));
      }
    }
  });
  
  const query = searchParams.toString();
  return query ? `?${query}` : '';
}

// ============================================================================
// Tracking de Eventos (Público)
// ============================================================================

/**
 * Registrar un evento individual
 */
export async function trackEvent(
  data: CreateAnalyticsEventDto
): Promise<IEventRegisteredResponse> {
  return fetchApi<IEventRegisteredResponse>('/analytics/events', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Registrar lote de eventos (1-100)
 */
export async function trackEventBatch(
  data: TrackEventBatchDto
): Promise<IBatchEventResponse> {
  return fetchApi<IBatchEventResponse>('/analytics/events/batch', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Registrar evento de video
 */
export async function trackVideoEvent(
  data: TrackVideoEventDto
): Promise<IEventRegisteredResponse> {
  return fetchApi<IEventRegisteredResponse>('/analytics/events/video', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Registrar evento de engagement (requiere autenticación)
 */
export async function trackEngagementEvent(
  data: TrackEngagementEventDto,
  token: string
): Promise<IEventRegisteredResponse> {
  return fetchApi<IEventRegisteredResponse>('/analytics/events/engagement', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  });
}

/**
 * Registrar page view
 */
export async function trackPageView(
  data: TrackPageViewDto
): Promise<IEventRegisteredResponse> {
  return fetchApi<IEventRegisteredResponse>('/analytics/events/page-view', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Registrar evento de búsqueda
 */
export async function trackSearchEvent(
  data: TrackSearchEventDto
): Promise<IEventRegisteredResponse> {
  return fetchApi<IEventRegisteredResponse>('/analytics/events/search', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// ============================================================================
// Consultas de Eventos (Admin)
// ============================================================================

/**
 * Obtener eventos con filtros
 */
export async function getEvents(
  params: QueryEventsDto,
  token: string
): Promise<IEventsResponse> {
  const query = buildQueryString(params as unknown as Record<string, unknown>);
  return fetchApi<IEventsResponse>(`/analytics/events${query}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

/**
 * Obtener evento por ID
 */
export async function getEventById(
  id: string,
  token: string
): Promise<IAnalyticsEvent> {
  return fetchApi<IAnalyticsEvent>(`/analytics/events/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

/**
 * Contar eventos agrupados por tipo
 */
export async function getEventCountByType(
  params: { startDate?: string; endDate?: string },
  token: string
): Promise<IEventCountByType[]> {
  const query = buildQueryString(params);
  return fetchApi<IEventCountByType[]>(`/analytics/events/count/by-type${query}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

// ============================================================================
// Video Stats (Admin)
// ============================================================================

/**
 * Obtener estadísticas de un video
 */
export async function getVideoStats(
  videoId: string,
  params: VideoStatsQueryDto,
  token: string
): Promise<IVideoStats> {
  const query = buildQueryString(params as unknown as Record<string, unknown>);
  return fetchApi<IVideoStats>(`/analytics/videos/${videoId}/stats${query}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

/**
 * Incrementar estadísticas de video manualmente
 */
export async function incrementVideoStats(
  videoId: string,
  data: IncrementVideoStatsDto,
  token: string
): Promise<IVideoStats> {
  return fetchApi<IVideoStats>(`/analytics/videos/${videoId}/stats/increment`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  });
}

/**
 * Obtener top videos por vistas
 */
export async function getTopVideos(
  params: { startDate: string; endDate: string; limit?: number },
  token: string
): Promise<ITopVideo[]> {
  const query = buildQueryString(params);
  return fetchApi<ITopVideo[]>(`/analytics/videos/top${query}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

/**
 * Obtener series temporales de un video
 */
export async function getVideoTimeSeries(
  videoId: string,
  params: TimeSeriesQueryDto,
  token: string
): Promise<ITimeSeries> {
  const query = buildQueryString(params as unknown as Record<string, unknown>);
  return fetchApi<ITimeSeries>(`/analytics/videos/${videoId}/time-series${query}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

// ============================================================================
// Watch History (Usuario)
// ============================================================================

/**
 * Obtener historial de reproducción del usuario
 */
export async function getWatchHistory(
  params: { page?: number; limit?: number; completed?: boolean },
  token: string
): Promise<IWatchHistoryResponse> {
  const query = buildQueryString(params);
  return fetchApi<IWatchHistoryResponse>(`/analytics/watch-history${query}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

/**
 * Actualizar progreso de video
 */
export async function updateWatchHistory(
  data: UpdateWatchHistoryDto,
  token: string
): Promise<IWatchHistory> {
  return fetchApi<IWatchHistory>('/analytics/watch-history', {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  });
}

/**
 * Obtener lista "Continuar viendo"
 */
export async function getContinueWatching(
  params: { limit?: number },
  token: string
): Promise<IWatchHistory[]> {
  const query = buildQueryString(params);
  return fetchApi<IWatchHistory[]>(`/analytics/watch-history/continue${query}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

/**
 * Obtener progreso de un video específico
 */
export async function getVideoProgress(
  videoId: string,
  token: string
): Promise<IWatchHistory> {
  return fetchApi<IWatchHistory>(`/analytics/watch-history/${videoId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

/**
 * Eliminar video del historial
 */
export async function deleteFromWatchHistory(
  videoId: string,
  token: string
): Promise<void> {
  await fetchApi<void>(`/analytics/watch-history/${videoId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
}

/**
 * Limpiar todo el historial
 */
export async function clearWatchHistory(token: string): Promise<void> {
  await fetchApi<void>('/analytics/watch-history', {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
}

// ============================================================================
// Métricas Avanzadas (Admin)
// ============================================================================

/**
 * Obtener métricas en tiempo real
 */
export async function getRealTimeMetrics(token: string): Promise<IRealTimeMetrics> {
  return fetchApi<IRealTimeMetrics>('/analytics/real-time', {
    headers: { Authorization: `Bearer ${token}` },
  });
}

/**
 * Obtener analytics de audiencia
 */
export async function getAudienceAnalytics(
  params: AudienceQueryDto,
  token: string
): Promise<IAudienceAnalytics> {
  const query = buildQueryString(params as unknown as Record<string, unknown>);
  return fetchApi<IAudienceAnalytics>(`/analytics/audience${query}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

/**
 * Obtener análisis de retención
 */
export async function getRetentionAnalytics(
  params: RetentionQueryDto,
  token: string
): Promise<IRetentionAnalytics> {
  const query = buildQueryString(params as unknown as Record<string, unknown>);
  return fetchApi<IRetentionAnalytics>(`/analytics/retention${query}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

/**
 * Obtener dashboard de KPIs
 */
export async function getKPIDashboard(
  params: KPIQueryDto,
  token: string
): Promise<IKPIDashboard> {
  const query = buildQueryString(params as unknown as Record<string, unknown>);
  return fetchApi<IKPIDashboard>(`/analytics/kpis${query}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

// ============================================================================
// Gestión de Datos (Admin)
// ============================================================================

/**
 * Limpiar datos antiguos de analytics
 */
export async function cleanupAnalyticsData(
  params: CleanupDto,
  token: string
): Promise<ICleanupResponse> {
  const query = buildQueryString(params as unknown as Record<string, unknown>);
  return fetchApi<ICleanupResponse>(`/analytics/cleanup${query}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
}

// ============================================================================
// Utilidades
// ============================================================================

/**
 * Genera un ID de sesión único
 */
export function generateSessionId(): string {
  return `sess_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
}

/**
 * Genera un ID de dispositivo único (persistente en localStorage)
 */
export function getOrCreateDeviceId(): string {
  if (typeof window === 'undefined') {
    return `device_${Date.now()}`;
  }
  
  const storageKey = 'analytics_device_id';
  let deviceId = localStorage.getItem(storageKey);
  
  if (!deviceId) {
    deviceId = `device_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
    localStorage.setItem(storageKey, deviceId);
  }
  
  return deviceId;
}

/**
 * Detecta el tipo de dispositivo
 * Returns DeviceType enum value or undefined for unknown
 */
export function detectDeviceType(): DeviceType | undefined {
  if (typeof window === 'undefined') return undefined;
  
  const ua = navigator.userAgent.toLowerCase();
  
  if (ua.includes('smart-tv') || ua.includes('smarttv') || ua.includes('tv')) {
    return DeviceType.TV;
  }
  if (ua.includes('tablet') || (ua.includes('android') && !ua.includes('mobile'))) {
    return DeviceType.TABLET;
  }
  if (ua.includes('mobile') || ua.includes('iphone') || ua.includes('android')) {
    return DeviceType.MOBILE;
  }
  
  return DeviceType.DESKTOP;
}

/**
 * Obtiene información del navegador
 */
export function getBrowserInfo(): { browser: string; os: string } {
  if (typeof window === 'undefined') {
    return { browser: 'unknown', os: 'unknown' };
  }
  
  const ua = navigator.userAgent;
  let browser = 'unknown';
  let os = 'unknown';
  
  // Detectar navegador
  if (ua.includes('Firefox')) {
    browser = 'Firefox';
  } else if (ua.includes('SamsungBrowser')) {
    browser = 'Samsung Browser';
  } else if (ua.includes('Opera') || ua.includes('OPR')) {
    browser = 'Opera';
  } else if (ua.includes('Edge')) {
    browser = 'Edge';
  } else if (ua.includes('Chrome')) {
    browser = 'Chrome';
  } else if (ua.includes('Safari')) {
    browser = 'Safari';
  }
  
  // Detectar OS
  if (ua.includes('Windows')) {
    os = 'Windows';
  } else if (ua.includes('Mac')) {
    os = 'macOS';
  } else if (ua.includes('Linux')) {
    os = 'Linux';
  } else if (ua.includes('Android')) {
    os = 'Android';
  } else if (ua.includes('iOS') || ua.includes('iPhone') || ua.includes('iPad')) {
    os = 'iOS';
  }
  
  return { browser, os };
}

/**
 * Formatea tiempo de reproducción a string legible
 */
export function formatWatchTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  }
  return `${secs}s`;
}

/**
 * Calcula porcentaje de progreso
 */
export function calculateProgress(current: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(Math.round((current / total) * 100), 100);
}
