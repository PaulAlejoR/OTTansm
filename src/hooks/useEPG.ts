/**
 * React Query Hooks para el módulo de EPG
 * Electronic Program Guide - Guía Electrónica de Programas
 */

import {
  useQuery,
  useMutation,
  useQueryClient,
  useInfiniteQuery,
  type UseQueryOptions,
  type UseMutationOptions,
} from '@tanstack/react-query';
import { epgService, CACHE_TTL } from '@/services/epg';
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
} from '@/types/epg.types';

// =============================================================================
// QUERY KEYS
// =============================================================================

export const epgKeys = {
  all: ['epg'] as const,
  
  // Schedules
  schedules: () => [...epgKeys.all, 'schedules'] as const,
  schedule: (id: string) => [...epgKeys.schedules(), id] as const,
  channelSchedules: (channelId: string) => [...epgKeys.schedules(), 'channel', channelId] as const,
  
  // Scheduled Content
  scheduledContent: () => [...epgKeys.all, 'scheduled-content'] as const,
  scheduledContentItem: (id: string) => [...epgKeys.scheduledContent(), id] as const,
  scheduleContent: (scheduleId: string, query?: EPGScheduledContentQueryDto) => 
    [...epgKeys.scheduledContent(), 'schedule', scheduleId, query] as const,
  
  // EPG
  epgList: (query?: EPGQueryDto) => [...epgKeys.all, 'list', query] as const,
  nowPlaying: (channelIds?: string[]) => [...epgKeys.all, 'now-playing', channelIds] as const,
  channelUpcoming: (channelId: string, limit?: number) => [...epgKeys.all, 'upcoming', channelId, limit] as const,
  channelNow: (channelId: string) => [...epgKeys.all, 'channel-now', channelId] as const,
  
  // Slots & Blocks
  programSlots: (scheduleId: string) => [...epgKeys.all, 'program-slots', scheduleId] as const,
  timeBlocks: (scheduleId: string) => [...epgKeys.all, 'time-blocks', scheduleId] as const,
  
  // Editorial
  editorial: (query?: object) => [...epgKeys.all, 'editorial', query] as const,
  
  // Analytics
  stats: () => [...epgKeys.all, 'stats'] as const,
  gaps: (scheduleId: string, query: EPGGapsQueryDto) => [...epgKeys.all, 'gaps', scheduleId, query] as const,
  analytics: (scheduleId: string, query: EPGAnalyticsQueryDto) => [...epgKeys.all, 'analytics', scheduleId, query] as const,
  
  // Broadcast
  broadcast: (scheduledContentId: string) => [...epgKeys.all, 'broadcast', scheduledContentId] as const,
};

// =============================================================================
// SCHEDULE HOOKS
// =============================================================================

/**
 * Hook para obtener un calendario
 */
export const useContentSchedule = (
  scheduleId: string,
  options?: Omit<UseQueryOptions<IEPGContentSchedule>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: epgKeys.schedule(scheduleId),
    queryFn: () => epgService.getContentSchedule(scheduleId),
    staleTime: CACHE_TTL.schedules,
    enabled: !!scheduleId,
    ...options,
  });
};

/**
 * Hook para obtener calendarios de un canal
 */
export const useChannelSchedules = (
  channelId: string,
  options?: Omit<UseQueryOptions<IEPGContentSchedule[]>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: epgKeys.channelSchedules(channelId),
    queryFn: () => epgService.getChannelSchedules(channelId),
    staleTime: CACHE_TTL.schedules,
    enabled: !!channelId,
    ...options,
  });
};

/**
 * Hook para crear calendario
 */
export const useCreateContentSchedule = (
  options?: UseMutationOptions<IEPGContentSchedule, Error, CreateEPGScheduleDto>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: epgService.createContentSchedule,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: epgKeys.schedules() });
      queryClient.invalidateQueries({ queryKey: epgKeys.channelSchedules(data.channelId) });
    },
    ...options,
  });
};

/**
 * Hook para actualizar calendario
 */
export const useUpdateContentSchedule = (
  options?: UseMutationOptions<IEPGContentSchedule, Error, { scheduleId: string; data: UpdateEPGScheduleDto }>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ scheduleId, data }) => epgService.updateContentSchedule(scheduleId, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: epgKeys.schedule(variables.scheduleId) });
      queryClient.invalidateQueries({ queryKey: epgKeys.schedules() });
    },
    ...options,
  });
};

/**
 * Hook para eliminar calendario
 */
export const useDeleteContentSchedule = (
  options?: UseMutationOptions<void, Error, string>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: epgService.deleteContentSchedule,
    onSuccess: (_, scheduleId) => {
      queryClient.invalidateQueries({ queryKey: epgKeys.schedule(scheduleId) });
      queryClient.invalidateQueries({ queryKey: epgKeys.schedules() });
    },
    ...options,
  });
};

// =============================================================================
// SCHEDULED CONTENT HOOKS
// =============================================================================

/**
 * Hook para obtener contenido programado
 */
export const useScheduledContent = (
  id: string,
  options?: Omit<UseQueryOptions<IEPGScheduledContent>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: epgKeys.scheduledContentItem(id),
    queryFn: () => epgService.getScheduledContent(id),
    staleTime: CACHE_TTL.scheduledContent,
    enabled: !!id,
    ...options,
  });
};

/**
 * Hook para obtener contenido de un calendario
 */
export const useScheduleContent = (
  scheduleId: string,
  query?: EPGScheduledContentQueryDto,
  options?: Omit<UseQueryOptions<PaginatedEPGScheduledContentResponse>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: epgKeys.scheduleContent(scheduleId, query),
    queryFn: () => epgService.getScheduleContent(scheduleId, query),
    staleTime: CACHE_TTL.scheduledContent,
    enabled: !!scheduleId,
    ...options,
  });
};

/**
 * Hook para programar contenido
 */
export const useCreateScheduledContent = (
  options?: UseMutationOptions<IEPGScheduledContent, Error, CreateEPGScheduledContentDto>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: epgService.createScheduledContent,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: epgKeys.scheduledContent() });
      queryClient.invalidateQueries({ queryKey: epgKeys.epgList() });
    },
    ...options,
  });
};

/**
 * Hook para programación masiva
 */
export const useBulkScheduleContent = (
  options?: UseMutationOptions<EPGBulkScheduleResponse, Error, EPGBulkScheduleDto>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: epgService.bulkScheduleContent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: epgKeys.scheduledContent() });
      queryClient.invalidateQueries({ queryKey: epgKeys.epgList() });
    },
    ...options,
  });
};

/**
 * Hook para actualizar contenido programado
 */
export const useUpdateScheduledContent = (
  options?: UseMutationOptions<IEPGScheduledContent, Error, { id: string; data: UpdateEPGScheduledContentDto }>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }) => epgService.updateScheduledContent(id, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: epgKeys.scheduledContentItem(variables.id) });
      queryClient.invalidateQueries({ queryKey: epgKeys.scheduledContent() });
      queryClient.invalidateQueries({ queryKey: epgKeys.epgList() });
    },
    ...options,
  });
};

/**
 * Hook para reprogramar contenido
 */
export const useRescheduleContent = (
  options?: UseMutationOptions<IEPGScheduledContent, Error, { id: string; data: EPGRescheduleContentDto }>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }) => epgService.rescheduleContent(id, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: epgKeys.scheduledContentItem(variables.id) });
      queryClient.invalidateQueries({ queryKey: epgKeys.scheduledContent() });
      queryClient.invalidateQueries({ queryKey: epgKeys.epgList() });
    },
    ...options,
  });
};

/**
 * Hook para cancelar contenido programado
 */
export const useCancelScheduledContent = (
  options?: UseMutationOptions<IEPGScheduledContent, Error, { id: string; data?: CancelEPGScheduledContentDto }>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }) => epgService.cancelScheduledContent(id, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: epgKeys.scheduledContentItem(variables.id) });
      queryClient.invalidateQueries({ queryKey: epgKeys.scheduledContent() });
    },
    ...options,
  });
};

/**
 * Hook para eliminar contenido programado
 */
export const useDeleteScheduledContent = (
  options?: UseMutationOptions<void, Error, string>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: epgService.deleteScheduledContent,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: epgKeys.scheduledContentItem(id) });
      queryClient.invalidateQueries({ queryKey: epgKeys.scheduledContent() });
      queryClient.invalidateQueries({ queryKey: epgKeys.epgList() });
    },
    ...options,
  });
};

// =============================================================================
// EPG HOOKS
// =============================================================================

/**
 * Hook para obtener EPG
 */
export const useEPG = (
  query?: EPGQueryDto,
  options?: Omit<UseQueryOptions<PaginatedEPGResponse>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: epgKeys.epgList(query),
    queryFn: () => epgService.getEPG(query),
    staleTime: CACHE_TTL.epg,
    ...options,
  });
};

/**
 * Hook para EPG con paginación infinita
 */
export const useInfiniteEPG = (
  baseQuery?: Omit<EPGQueryDto, 'page'>
) => {
  return useInfiniteQuery({
    queryKey: [...epgKeys.all, 'infinite', baseQuery],
    queryFn: ({ pageParam = 1 }) => epgService.getEPG({ ...baseQuery, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.pagination.hasNextPage) {
        return lastPage.pagination.page + 1;
      }
      return undefined;
    },
    staleTime: CACHE_TTL.epg,
  });
};

/**
 * Hook para "ahora en vivo"
 */
export const useNowPlaying = (
  channelIds?: string[],
  options?: Omit<UseQueryOptions<EPGNowPlayingResponse[]>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: epgKeys.nowPlaying(channelIds),
    queryFn: () => epgService.getNowPlaying(channelIds),
    staleTime: CACHE_TTL.nowPlaying,
    refetchInterval: 30000, // Auto-refresh cada 30 segundos
    ...options,
  });
};

/**
 * Hook para próximas transmisiones de un canal
 */
export const useChannelUpcoming = (
  channelId: string,
  limit?: number,
  options?: Omit<UseQueryOptions<EPGUpcomingResponse>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: epgKeys.channelUpcoming(channelId, limit),
    queryFn: () => epgService.getChannelUpcoming(channelId, limit),
    staleTime: CACHE_TTL.scheduledContent,
    enabled: !!channelId,
    ...options,
  });
};

/**
 * Hook para contenido actual de un canal
 */
export const useChannelNow = (
  channelId: string,
  options?: Omit<UseQueryOptions<IEPGEntry | null>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: epgKeys.channelNow(channelId),
    queryFn: () => epgService.getChannelNow(channelId),
    staleTime: CACHE_TTL.nowPlaying,
    refetchInterval: 30000,
    enabled: !!channelId,
    ...options,
  });
};

// =============================================================================
// PROGRAM SLOTS HOOKS
// =============================================================================

/**
 * Hook para obtener slots de programa
 */
export const useProgramSlots = (
  scheduleId: string,
  options?: Omit<UseQueryOptions<IEPGProgramSlot[]>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: epgKeys.programSlots(scheduleId),
    queryFn: () => epgService.getScheduleProgramSlots(scheduleId),
    enabled: !!scheduleId,
    ...options,
  });
};

/**
 * Hook para crear slot de programa
 */
export const useCreateProgramSlot = (
  options?: UseMutationOptions<IEPGProgramSlot, Error, CreateEPGProgramSlotDto>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: epgService.createProgramSlot,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: epgKeys.programSlots(data.scheduleId) });
    },
    ...options,
  });
};

/**
 * Hook para actualizar slot
 */
export const useUpdateProgramSlot = (
  options?: UseMutationOptions<IEPGProgramSlot, Error, { slotId: string; data: Partial<CreateEPGProgramSlotDto> }>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ slotId, data }) => epgService.updateProgramSlot(slotId, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: epgKeys.programSlots(data.scheduleId) });
    },
    ...options,
  });
};

/**
 * Hook para eliminar slot
 */
export const useDeleteProgramSlot = (
  scheduleId: string,
  options?: UseMutationOptions<void, Error, string>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: epgService.deleteProgramSlot,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: epgKeys.programSlots(scheduleId) });
    },
    ...options,
  });
};

// =============================================================================
// TIME BLOCKS HOOKS
// =============================================================================

/**
 * Hook para obtener bloques de tiempo
 */
export const useTimeBlocks = (
  scheduleId: string,
  options?: Omit<UseQueryOptions<IEPGTimeBlock[]>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: epgKeys.timeBlocks(scheduleId),
    queryFn: () => epgService.getScheduleTimeBlocks(scheduleId),
    enabled: !!scheduleId,
    ...options,
  });
};

/**
 * Hook para crear bloque de tiempo
 */
export const useCreateTimeBlock = (
  options?: UseMutationOptions<IEPGTimeBlock, Error, CreateEPGTimeBlockDto>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: epgService.createTimeBlock,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: epgKeys.timeBlocks(data.scheduleId) });
    },
    ...options,
  });
};

/**
 * Hook para actualizar bloque
 */
export const useUpdateTimeBlock = (
  options?: UseMutationOptions<IEPGTimeBlock, Error, { blockId: string; data: Partial<CreateEPGTimeBlockDto> }>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ blockId, data }) => epgService.updateTimeBlock(blockId, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: epgKeys.timeBlocks(data.scheduleId) });
    },
    ...options,
  });
};

/**
 * Hook para eliminar bloque
 */
export const useDeleteTimeBlock = (
  scheduleId: string,
  options?: UseMutationOptions<void, Error, string>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: epgService.deleteTimeBlock,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: epgKeys.timeBlocks(scheduleId) });
    },
    ...options,
  });
};

// =============================================================================
// EDITORIAL HOOKS
// =============================================================================

/**
 * Hook para obtener entradas editoriales
 */
export const useEditorialEntries = (
  query?: { startDate?: string; endDate?: string; status?: string },
  options?: Omit<UseQueryOptions<IEPGEditorialCalendarEntry[]>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: epgKeys.editorial(query),
    queryFn: () => epgService.getEditorialEntries(query),
    ...options,
  });
};

/**
 * Hook para crear entrada editorial
 */
export const useCreateEditorialEntry = (
  options?: UseMutationOptions<IEPGEditorialCalendarEntry, Error, CreateEPGEditorialEntryDto>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: epgService.createEditorialEntry,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: epgKeys.editorial() });
    },
    ...options,
  });
};

/**
 * Hook para actualizar entrada editorial
 */
export const useUpdateEditorialEntry = (
  options?: UseMutationOptions<IEPGEditorialCalendarEntry, Error, { entryId: string; data: Partial<CreateEPGEditorialEntryDto> }>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ entryId, data }) => epgService.updateEditorialEntry(entryId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: epgKeys.editorial() });
    },
    ...options,
  });
};

/**
 * Hook para eliminar entrada editorial
 */
export const useDeleteEditorialEntry = (
  options?: UseMutationOptions<void, Error, string>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: epgService.deleteEditorialEntry,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: epgKeys.editorial() });
    },
    ...options,
  });
};

// =============================================================================
// ANALYTICS HOOKS
// =============================================================================

/**
 * Hook para estadísticas EPG
 */
export const useEPGStats = (
  options?: Omit<UseQueryOptions<EPGStats>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: epgKeys.stats(),
    queryFn: epgService.getEPGStats,
    staleTime: CACHE_TTL.stats,
    ...options,
  });
};

/**
 * Hook para huecos en programación
 */
export const useScheduleGaps = (
  scheduleId: string,
  query: EPGGapsQueryDto,
  options?: Omit<UseQueryOptions<EPGGapsResponse>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: epgKeys.gaps(scheduleId, query),
    queryFn: () => epgService.getScheduleGaps(scheduleId, query),
    enabled: !!scheduleId && !!query.startDate && !!query.endDate,
    ...options,
  });
};

/**
 * Hook para analíticas del calendario
 */
export const useScheduleAnalytics = (
  scheduleId: string,
  query: EPGAnalyticsQueryDto,
  options?: Omit<UseQueryOptions<IEPGScheduleAnalytics>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: epgKeys.analytics(scheduleId, query),
    queryFn: () => epgService.getScheduleAnalytics(scheduleId, query),
    staleTime: CACHE_TTL.analytics,
    enabled: !!scheduleId && !!query.startDate && !!query.endDate,
    ...options,
  });
};

// =============================================================================
// BROADCAST HOOKS
// =============================================================================

/**
 * Hook para obtener sesión de transmisión
 */
export const useBroadcastSession = (
  scheduledContentId: string,
  options?: Omit<UseQueryOptions<IEPGBroadcastSession | null>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: epgKeys.broadcast(scheduledContentId),
    queryFn: () => epgService.getBroadcastSession(scheduledContentId),
    refetchInterval: 10000, // Actualizar cada 10 segundos durante transmisión
    enabled: !!scheduledContentId,
    ...options,
  });
};

/**
 * Hook para iniciar transmisión
 */
export const useStartBroadcast = (
  options?: UseMutationOptions<IEPGBroadcastSession, Error, string>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: epgService.startBroadcast,
    onSuccess: (data, scheduledContentId) => {
      queryClient.invalidateQueries({ queryKey: epgKeys.broadcast(scheduledContentId) });
      queryClient.invalidateQueries({ queryKey: epgKeys.scheduledContentItem(scheduledContentId) });
      queryClient.invalidateQueries({ queryKey: epgKeys.nowPlaying() });
    },
    ...options,
  });
};

/**
 * Hook para finalizar transmisión
 */
export const useEndBroadcast = (
  options?: UseMutationOptions<IEPGBroadcastSession, Error, { scheduledContentId: string; data?: EndEPGBroadcastDto }>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ scheduledContentId, data }) => epgService.endBroadcast(scheduledContentId, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: epgKeys.broadcast(variables.scheduledContentId) });
      queryClient.invalidateQueries({ queryKey: epgKeys.scheduledContentItem(variables.scheduledContentId) });
      queryClient.invalidateQueries({ queryKey: epgKeys.nowPlaying() });
    },
    ...options,
  });
};

/**
 * Hook para actualizar estado de transmisión
 */
export const useUpdateBroadcastStatus = (
  options?: UseMutationOptions<IEPGBroadcastSession, Error, { scheduledContentId: string; data: UpdateEPGBroadcastStatusDto }>
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ scheduledContentId, data }) => epgService.updateBroadcastStatus(scheduledContentId, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: epgKeys.broadcast(variables.scheduledContentId) });
    },
    ...options,
  });
};

// =============================================================================
// UTILITY HOOKS
// =============================================================================

/**
 * Hook para formatters de EPG
 */
export const useEPGFormatters = () => {
  return {
    formatContentType: epgService.formatContentType,
    formatScheduleStatus: epgService.formatScheduleStatus,
    formatPriority: epgService.formatPriority,
    formatBroadcastStatus: epgService.formatBroadcastStatus,
    formatEntryType: epgService.formatEntryType,
    formatEditorialStatus: epgService.formatEditorialStatus,
    formatRecurrenceType: epgService.formatRecurrenceType,
    getDayName: epgService.getDayName,
    getDayAbbreviation: epgService.getDayAbbreviation,
    formatDuration: epgService.formatDuration,
    formatDurationMinutes: epgService.formatDurationMinutes,
    formatTime: epgService.formatTime,
    formatDateTime: epgService.formatDateTime,
    formatDate: epgService.formatDate,
    calculateProgress: epgService.calculateProgress,
    isLiveNow: epgService.isLiveNow,
    isUpcoming: epgService.isUpcoming,
    calculateFillRate: epgService.calculateFillRate,
    getFillRateColor: epgService.getFillRateColor,
    groupByChannel: epgService.groupByChannel,
    groupByDate: epgService.groupByDate,
  };
};
