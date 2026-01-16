/**
 * Analytics Hooks
 * React Query hooks para el módulo de analytics
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useRef, useState } from 'react';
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
import { AnalyticsEventType, DeviceType } from '@/types/analytics.types';
import * as analyticsApi from '@/services/analytics/analytics.api';

// ============================================================================
// Query Keys
// ============================================================================

export const analyticsKeys = {
  all: ['analytics'] as const,
  events: () => [...analyticsKeys.all, 'events'] as const,
  eventsList: (params: QueryEventsDto) => [...analyticsKeys.events(), 'list', params] as const,
  eventDetail: (id: string) => [...analyticsKeys.events(), 'detail', id] as const,
  eventCountByType: (params: { startDate?: string; endDate?: string }) =>
    [...analyticsKeys.events(), 'countByType', params] as const,
  videos: () => [...analyticsKeys.all, 'videos'] as const,
  videoStats: (videoId: string, params: VideoStatsQueryDto) =>
    [...analyticsKeys.videos(), 'stats', videoId, params] as const,
  videoTimeSeries: (videoId: string, params: TimeSeriesQueryDto) =>
    [...analyticsKeys.videos(), 'timeSeries', videoId, params] as const,
  topVideos: (params: { startDate: string; endDate: string; limit?: number }) =>
    [...analyticsKeys.videos(), 'top', params] as const,
  watchHistory: () => [...analyticsKeys.all, 'watchHistory'] as const,
  watchHistoryList: (params: { page?: number; limit?: number; completed?: boolean }) =>
    [...analyticsKeys.watchHistory(), 'list', params] as const,
  continueWatching: (limit?: number) =>
    [...analyticsKeys.watchHistory(), 'continue', limit] as const,
  videoProgress: (videoId: string) =>
    [...analyticsKeys.watchHistory(), 'progress', videoId] as const,
  realTime: () => [...analyticsKeys.all, 'realTime'] as const,
  audience: (params: AudienceQueryDto) =>
    [...analyticsKeys.all, 'audience', params] as const,
  retention: (params: RetentionQueryDto) =>
    [...analyticsKeys.all, 'retention', params] as const,
  kpis: (params: KPIQueryDto) => [...analyticsKeys.all, 'kpis', params] as const,
};

// ============================================================================
// Tracking Hooks (Mutations)
// ============================================================================

/**
 * Hook para registrar evento individual
 */
export function useTrackEvent() {
  return useMutation({
    mutationFn: (data: CreateAnalyticsEventDto) => analyticsApi.trackEvent(data),
  });
}

/**
 * Hook para registrar lote de eventos
 */
export function useTrackEventBatch() {
  return useMutation({
    mutationFn: (data: TrackEventBatchDto) => analyticsApi.trackEventBatch(data),
  });
}

/**
 * Hook para registrar evento de video
 */
export function useTrackVideoEvent() {
  return useMutation({
    mutationFn: (data: TrackVideoEventDto) => analyticsApi.trackVideoEvent(data),
  });
}

/**
 * Hook para registrar evento de engagement
 */
export function useTrackEngagementEvent(token: string) {
  return useMutation({
    mutationFn: (data: TrackEngagementEventDto) =>
      analyticsApi.trackEngagementEvent(data, token),
  });
}

/**
 * Hook para registrar page view
 */
export function useTrackPageView() {
  return useMutation({
    mutationFn: (data: TrackPageViewDto) => analyticsApi.trackPageView(data),
  });
}

/**
 * Hook para registrar evento de búsqueda
 */
export function useTrackSearchEvent() {
  return useMutation({
    mutationFn: (data: TrackSearchEventDto) => analyticsApi.trackSearchEvent(data),
  });
}

// ============================================================================
// Events Query Hooks (Admin)
// ============================================================================

/**
 * Hook para obtener eventos con filtros
 */
export function useEvents(params: QueryEventsDto, token: string, enabled = true) {
  return useQuery<IEventsResponse>({
    queryKey: analyticsKeys.eventsList(params),
    queryFn: () => analyticsApi.getEvents(params, token),
    enabled: enabled && !!token,
  });
}

/**
 * Hook para obtener evento por ID
 */
export function useEventById(id: string, token: string, enabled = true) {
  return useQuery<IAnalyticsEvent>({
    queryKey: analyticsKeys.eventDetail(id),
    queryFn: () => analyticsApi.getEventById(id, token),
    enabled: enabled && !!id && !!token,
  });
}

/**
 * Hook para obtener conteo de eventos por tipo
 */
export function useEventCountByType(
  params: { startDate?: string; endDate?: string },
  token: string,
  enabled = true
) {
  return useQuery<IEventCountByType[]>({
    queryKey: analyticsKeys.eventCountByType(params),
    queryFn: () => analyticsApi.getEventCountByType(params, token),
    enabled: enabled && !!token,
  });
}

// ============================================================================
// Video Stats Hooks (Admin)
// ============================================================================

/**
 * Hook para obtener estadísticas de video
 */
export function useVideoStats(
  videoId: string,
  params: VideoStatsQueryDto,
  token: string,
  enabled = true
) {
  return useQuery<IVideoStats>({
    queryKey: analyticsKeys.videoStats(videoId, params),
    queryFn: () => analyticsApi.getVideoStats(videoId, params, token),
    enabled: enabled && !!videoId && !!token,
  });
}

/**
 * Hook para incrementar estadísticas de video
 */
export function useIncrementVideoStats(token: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      videoId,
      data,
    }: {
      videoId: string;
      data: IncrementVideoStatsDto;
    }) => analyticsApi.incrementVideoStats(videoId, data, token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: analyticsKeys.videos() });
    },
  });
}

/**
 * Hook para obtener top videos
 */
export function useTopVideos(
  params: { startDate: string; endDate: string; limit?: number },
  token: string,
  enabled = true
) {
  return useQuery<ITopVideo[]>({
    queryKey: analyticsKeys.topVideos(params),
    queryFn: () => analyticsApi.getTopVideos(params, token),
    enabled: enabled && !!token && !!params.startDate && !!params.endDate,
  });
}

/**
 * Hook para obtener series temporales de video
 */
export function useVideoTimeSeries(
  videoId: string,
  params: TimeSeriesQueryDto,
  token: string,
  enabled = true
) {
  return useQuery<ITimeSeries>({
    queryKey: analyticsKeys.videoTimeSeries(videoId, params),
    queryFn: () => analyticsApi.getVideoTimeSeries(videoId, params, token),
    enabled: enabled && !!videoId && !!token,
  });
}

// ============================================================================
// Watch History Hooks (Usuario)
// ============================================================================

/**
 * Hook para obtener historial de reproducción
 */
export function useWatchHistory(
  params: { page?: number; limit?: number; completed?: boolean },
  token: string,
  enabled = true
) {
  return useQuery<IWatchHistoryResponse>({
    queryKey: analyticsKeys.watchHistoryList(params),
    queryFn: () => analyticsApi.getWatchHistory(params, token),
    enabled: enabled && !!token,
  });
}

/**
 * Hook para actualizar progreso de video
 */
export function useUpdateWatchHistory(token: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateWatchHistoryDto) =>
      analyticsApi.updateWatchHistory(data, token),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: analyticsKeys.watchHistory() });
      queryClient.invalidateQueries({
        queryKey: analyticsKeys.videoProgress(variables.videoId),
      });
    },
  });
}

/**
 * Hook para obtener lista "Continuar viendo"
 */
export function useContinueWatching(
  params: { limit?: number },
  token: string,
  enabled = true
) {
  return useQuery<IWatchHistory[]>({
    queryKey: analyticsKeys.continueWatching(params.limit),
    queryFn: () => analyticsApi.getContinueWatching(params, token),
    enabled: enabled && !!token,
  });
}

/**
 * Hook para obtener progreso de un video
 */
export function useVideoProgress(videoId: string, token: string, enabled = true) {
  return useQuery<IWatchHistory>({
    queryKey: analyticsKeys.videoProgress(videoId),
    queryFn: () => analyticsApi.getVideoProgress(videoId, token),
    enabled: enabled && !!videoId && !!token,
  });
}

/**
 * Hook para eliminar video del historial
 */
export function useDeleteFromWatchHistory(token: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (videoId: string) =>
      analyticsApi.deleteFromWatchHistory(videoId, token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: analyticsKeys.watchHistory() });
    },
  });
}

/**
 * Hook para limpiar todo el historial
 */
export function useClearWatchHistory(token: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => analyticsApi.clearWatchHistory(token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: analyticsKeys.watchHistory() });
    },
  });
}

// ============================================================================
// Advanced Metrics Hooks (Admin)
// ============================================================================

/**
 * Hook para métricas en tiempo real
 */
export function useRealTimeMetrics(token: string, enabled = true) {
  return useQuery<IRealTimeMetrics>({
    queryKey: analyticsKeys.realTime(),
    queryFn: () => analyticsApi.getRealTimeMetrics(token),
    enabled: enabled && !!token,
    refetchInterval: 30000, // Refrescar cada 30 segundos
  });
}

/**
 * Hook para analytics de audiencia
 */
export function useAudienceAnalytics(
  params: AudienceQueryDto,
  token: string,
  enabled = true
) {
  return useQuery<IAudienceAnalytics>({
    queryKey: analyticsKeys.audience(params),
    queryFn: () => analyticsApi.getAudienceAnalytics(params, token),
    enabled: enabled && !!token && !!params.startDate && !!params.endDate,
  });
}

/**
 * Hook para análisis de retención
 */
export function useRetentionAnalytics(
  params: RetentionQueryDto,
  token: string,
  enabled = true
) {
  return useQuery<IRetentionAnalytics>({
    queryKey: analyticsKeys.retention(params),
    queryFn: () => analyticsApi.getRetentionAnalytics(params, token),
    enabled: enabled && !!token && !!params.startDate && !!params.endDate,
  });
}

/**
 * Hook para dashboard de KPIs
 */
export function useKPIDashboard(
  params: KPIQueryDto,
  token: string,
  enabled = true
) {
  return useQuery<IKPIDashboard>({
    queryKey: analyticsKeys.kpis(params),
    queryFn: () => analyticsApi.getKPIDashboard(params, token),
    enabled: enabled && !!token && !!params.startDate && !!params.endDate,
  });
}

// ============================================================================
// Data Management Hooks (Admin)
// ============================================================================

/**
 * Hook para limpiar datos antiguos
 */
export function useCleanupAnalyticsData(token: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: CleanupDto) =>
      analyticsApi.cleanupAnalyticsData(params, token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: analyticsKeys.all });
    },
  });
}

// ============================================================================
// Custom Hooks - Video Player Integration
// ============================================================================

interface VideoTrackingOptions {
  videoId: string;
  duration: number;
  quality?: string;
  token?: string;
  onProgressUpdate?: (progress: number) => void;
}

/**
 * Hook completo para tracking de video player
 */
export function useVideoTracking(options: VideoTrackingOptions) {
  const { videoId, duration, quality, token, onProgressUpdate } = options;
  
  const trackVideo = useTrackVideoEvent();
  const updateHistory = useUpdateWatchHistory(token || '');
  
  const lastProgressRef = useRef(0);
  const sessionStartRef = useRef(Date.now());
  const watchTimeRef = useRef(0);
  
  const [sessionId] = useState(() => analyticsApi.generateSessionId());
  const [deviceId] = useState(() => analyticsApi.getOrCreateDeviceId());

  const trackStart = useCallback(() => {
    sessionStartRef.current = Date.now();
    watchTimeRef.current = 0;
    
    trackVideo.mutate({
      videoId,
      eventType: AnalyticsEventType.VIDEO_START,
      currentTime: 0,
      duration,
      quality,
    });
  }, [videoId, duration, quality, trackVideo]);

  const trackPause = useCallback((currentTime: number) => {
    const percentage = analyticsApi.calculateProgress(currentTime, duration);
    
    trackVideo.mutate({
      videoId,
      eventType: AnalyticsEventType.VIDEO_PAUSE,
      currentTime,
      duration,
      percentage,
      quality,
    });

    // Actualizar historial
    if (token) {
      updateHistory.mutate({
        videoId,
        progressSeconds: currentTime,
        durationSeconds: duration,
        watchTimeSeconds: watchTimeRef.current,
        sessionId,
        deviceType: analyticsApi.detectDeviceType(),
      });
    }
  }, [videoId, duration, quality, token, sessionId, trackVideo, updateHistory]);

  const trackResume = useCallback((currentTime: number) => {
    trackVideo.mutate({
      videoId,
      eventType: AnalyticsEventType.VIDEO_RESUME,
      currentTime,
      duration,
      quality,
    });
  }, [videoId, duration, quality, trackVideo]);

  const trackSeek = useCallback((fromTime: number, toTime: number) => {
    trackVideo.mutate({
      videoId,
      eventType: AnalyticsEventType.VIDEO_SEEK,
      currentTime: toTime,
      duration,
      percentage: analyticsApi.calculateProgress(toTime, duration),
      quality,
    });
  }, [videoId, duration, quality, trackVideo]);

  const trackProgress = useCallback((currentTime: number) => {
    const progress = analyticsApi.calculateProgress(currentTime, duration);
    
    // Solo actualizar si ha cambiado significativamente (cada 5%)
    if (Math.floor(progress / 5) !== Math.floor(lastProgressRef.current / 5)) {
      lastProgressRef.current = progress;
      watchTimeRef.current = Math.floor((Date.now() - sessionStartRef.current) / 1000);
      
      onProgressUpdate?.(progress);
      
      // Actualizar historial periódicamente
      if (token && progress % 10 === 0) {
        updateHistory.mutate({
          videoId,
          progressSeconds: currentTime,
          durationSeconds: duration,
          watchTimeSeconds: watchTimeRef.current,
          sessionId,
          deviceType: analyticsApi.detectDeviceType(),
        });
      }
    }
  }, [videoId, duration, token, sessionId, onProgressUpdate, updateHistory]);

  const trackComplete = useCallback(() => {
    const watchTime = Math.floor((Date.now() - sessionStartRef.current) / 1000);
    
    trackVideo.mutate({
      videoId,
      eventType: AnalyticsEventType.VIDEO_COMPLETE,
      currentTime: duration,
      duration,
      percentage: 100,
      quality,
    });

    if (token) {
      updateHistory.mutate({
        videoId,
        progressSeconds: duration,
        durationSeconds: duration,
        watchTimeSeconds: watchTime,
        completed: true,
        sessionId,
        deviceType: analyticsApi.detectDeviceType(),
      });
    }
  }, [videoId, duration, quality, token, sessionId, trackVideo, updateHistory]);

  const trackError = useCallback((errorCode: string, errorMessage: string) => {
    trackVideo.mutate({
      videoId,
      eventType: AnalyticsEventType.VIDEO_ERROR,
      duration,
      errorCode,
      errorMessage,
    });
  }, [videoId, duration, trackVideo]);

  const trackQualityChange = useCallback((newQuality: string, currentTime: number) => {
    trackVideo.mutate({
      videoId,
      eventType: AnalyticsEventType.VIDEO_QUALITY_CHANGE,
      currentTime,
      duration,
      quality: newQuality,
    });
  }, [videoId, duration, trackVideo]);

  return {
    sessionId,
    deviceId,
    trackStart,
    trackPause,
    trackResume,
    trackSeek,
    trackProgress,
    trackComplete,
    trackError,
    trackQualityChange,
  };
}

/**
 * Hook para tracking automático de page views
 */
export function usePageViewTracking(enabled = true) {
  const trackPageView = useTrackPageView();
  const previousPageRef = useRef<string | null>(null);
  const pageEnterTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    const trackCurrentPage = () => {
      const timeOnPreviousPage = previousPageRef.current
        ? Date.now() - pageEnterTimeRef.current
        : undefined;

      trackPageView.mutate({
        pageUrl: window.location.href,
        pagePath: window.location.pathname,
        pageTitle: document.title,
        previousPage: previousPageRef.current || undefined,
        timeOnPreviousPage,
      });

      previousPageRef.current = window.location.pathname;
      pageEnterTimeRef.current = Date.now();
    };

    // Track initial page view
    trackCurrentPage();

    // Track navigation changes
    const handlePopState = () => trackCurrentPage();
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [enabled, trackPageView]);
}

/**
 * Hook para batch de eventos (acumula y envía periódicamente)
 */
export function useEventBatcher(flushInterval = 5000, maxBatchSize = 50) {
  const trackBatch = useTrackEventBatch();
  const eventsRef = useRef<CreateAnalyticsEventDto[]>([]);
  const [batchId] = useState(() => `batch_${Date.now()}`);

  const flush = useCallback(() => {
    if (eventsRef.current.length === 0) return;
    
    const events = [...eventsRef.current];
    eventsRef.current = [];
    
    trackBatch.mutate({
      events,
      batchId,
      clientTimestamp: new Date().toISOString(),
    });
  }, [batchId, trackBatch]);

  const addEvent = useCallback((event: CreateAnalyticsEventDto) => {
    eventsRef.current.push(event);
    
    if (eventsRef.current.length >= maxBatchSize) {
      flush();
    }
  }, [maxBatchSize, flush]);

  // Flush periódicamente
  useEffect(() => {
    const interval = setInterval(flush, flushInterval);
    return () => clearInterval(interval);
  }, [flushInterval, flush]);

  // Flush al desmontar
  useEffect(() => {
    return () => {
      if (eventsRef.current.length > 0) {
        flush();
      }
    };
  }, [flush]);

  return { addEvent, flush };
}
