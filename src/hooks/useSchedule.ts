import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  ScheduleQueryDto,
  CreateScheduleDto,
  UpdateScheduleDto,
  CalendarQueryDto,
} from '@/types/schedule.types';
import * as scheduleApi from '@/services/schedule/schedule.api';

// ============ QUERY KEYS ============

export const scheduleKeys = {
  all: ['schedule'] as const,
  stats: () => [...scheduleKeys.all, 'stats'] as const,
  list: (query?: ScheduleQueryDto) => [...scheduleKeys.all, 'list', query] as const,
  detail: (id: string) => [...scheduleKeys.all, 'detail', id] as const,
  calendar: (query: CalendarQueryDto) => [...scheduleKeys.all, 'calendar', query] as const,
  today: () => [...scheduleKeys.all, 'today'] as const,
  upcoming: (limit?: number) => [...scheduleKeys.all, 'upcoming', limit] as const,
};

// ============ QUERIES ============

/**
 * Hook para obtener estadísticas de programación
 */
export const useScheduleStats = () => {
  return useQuery({
    queryKey: scheduleKeys.stats(),
    queryFn: scheduleApi.getScheduleStats,
    staleTime: 60 * 1000, // 1 minuto
  });
};

/**
 * Hook para obtener eventos programados
 */
export const useScheduledEvents = (query: ScheduleQueryDto = {}) => {
  return useQuery({
    queryKey: scheduleKeys.list(query),
    queryFn: () => scheduleApi.getScheduledEvents(query),
  });
};

/**
 * Hook para obtener un evento programado específico
 */
export const useScheduledEvent = (eventId: string | undefined) => {
  return useQuery({
    queryKey: scheduleKeys.detail(eventId || ''),
    queryFn: () => scheduleApi.getScheduledEventById(eventId!),
    enabled: !!eventId,
  });
};

/**
 * Hook para obtener eventos del calendario
 */
export const useCalendarEvents = (query: CalendarQueryDto) => {
  return useQuery({
    queryKey: scheduleKeys.calendar(query),
    queryFn: () => scheduleApi.getCalendarEvents(query),
    enabled: !!query.startDate && !!query.endDate,
  });
};

/**
 * Hook para obtener eventos de hoy
 */
export const useTodayEvents = () => {
  return useQuery({
    queryKey: scheduleKeys.today(),
    queryFn: scheduleApi.getTodayEvents,
    refetchInterval: 5 * 60 * 1000, // Refetch cada 5 minutos
  });
};

/**
 * Hook para obtener próximos eventos
 */
export const useUpcomingEvents = (limit: number = 10) => {
  return useQuery({
    queryKey: scheduleKeys.upcoming(limit),
    queryFn: () => scheduleApi.getUpcomingEvents(limit),
  });
};

// ============ MUTATIONS ============

/**
 * Hook para crear un evento programado
 */
export const useCreateScheduledEvent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateScheduleDto) => scheduleApi.createScheduledEvent(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.all });
    },
  });
};

/**
 * Hook para actualizar un evento programado
 */
export const useUpdateScheduledEvent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ eventId, data }: { eventId: string; data: UpdateScheduleDto }) =>
      scheduleApi.updateScheduledEvent(eventId, data),
    onSuccess: (_, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.detail(eventId) });
      queryClient.invalidateQueries({ queryKey: scheduleKeys.list() });
      queryClient.invalidateQueries({ queryKey: scheduleKeys.stats() });
    },
  });
};

/**
 * Hook para eliminar un evento programado
 */
export const useDeleteScheduledEvent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (eventId: string) => scheduleApi.deleteScheduledEvent(eventId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.all });
    },
  });
};

/**
 * Hook para cancelar un evento programado
 */
export const useCancelScheduledEvent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ eventId, reason }: { eventId: string; reason?: string }) =>
      scheduleApi.cancelScheduledEvent(eventId, reason),
    onSuccess: (_, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.detail(eventId) });
      queryClient.invalidateQueries({ queryKey: scheduleKeys.list() });
      queryClient.invalidateQueries({ queryKey: scheduleKeys.stats() });
    },
  });
};

/**
 * Hook para reprogramar un evento
 */
export const useRescheduleEvent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ eventId, scheduledAt }: { eventId: string; scheduledAt: string }) =>
      scheduleApi.rescheduleEvent(eventId, scheduledAt),
    onSuccess: (_, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.detail(eventId) });
      queryClient.invalidateQueries({ queryKey: scheduleKeys.list() });
      queryClient.invalidateQueries({ queryKey: scheduleKeys.calendar({} as CalendarQueryDto) });
    },
  });
};

/**
 * Hook para duplicar un evento programado
 */
export const useDuplicateScheduledEvent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ eventId, scheduledAt }: { eventId: string; scheduledAt: string }) =>
      scheduleApi.duplicateScheduledEvent(eventId, scheduledAt),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.all });
    },
  });
};

/**
 * Hook para iniciar un evento en vivo
 */
export const useStartLiveEvent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (eventId: string) => scheduleApi.startLiveEvent(eventId),
    onSuccess: (_, eventId) => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.detail(eventId) });
      queryClient.invalidateQueries({ queryKey: scheduleKeys.list() });
      queryClient.invalidateQueries({ queryKey: scheduleKeys.stats() });
    },
  });
};

/**
 * Hook para finalizar un evento en vivo
 */
export const useEndLiveEvent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (eventId: string) => scheduleApi.endLiveEvent(eventId),
    onSuccess: (_, eventId) => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.detail(eventId) });
      queryClient.invalidateQueries({ queryKey: scheduleKeys.list() });
      queryClient.invalidateQueries({ queryKey: scheduleKeys.stats() });
    },
  });
};

/**
 * Hook para eliminar múltiples eventos
 */
export const useBulkDeleteEvents = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (eventIds: string[]) => scheduleApi.bulkDeleteEvents(eventIds),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.all });
    },
  });
};

/**
 * Hook para cancelar múltiples eventos
 */
export const useBulkCancelEvents = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ eventIds, reason }: { eventIds: string[]; reason?: string }) =>
      scheduleApi.bulkCancelEvents(eventIds, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.all });
    },
  });
};
