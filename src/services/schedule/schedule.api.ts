import {
  ScheduleType,
  ScheduleStatus,
  ScheduleQueryDto,
  CreateScheduleDto,
  UpdateScheduleDto,
  CalendarQueryDto,
  ScheduledEvent,
  ScheduleStats,
  SchedulesResponse,
  CalendarResponse,
} from '@/types/schedule.types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

/**
 * Obtiene el token de autenticación
 */
const getAuthHeaders = (): HeadersInit => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

/**
 * Construye query string desde parámetros
 */
const buildQueryString = (params: object): string => {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value));
    }
  });
  return searchParams.toString();
};

// ============ SCHEDULE CRUD ============

/**
 * Obtiene eventos programados con filtros
 */
export const getScheduledEvents = async (query: ScheduleQueryDto = {}): Promise<SchedulesResponse> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/admin/schedule?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch scheduled events');
  }

  return response.json();
};

/**
 * Obtiene un evento programado por ID
 */
export const getScheduledEventById = async (eventId: string): Promise<ScheduledEvent> => {
  const response = await fetch(`${API_BASE_URL}/admin/schedule/${eventId}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch scheduled event');
  }

  return response.json();
};

/**
 * Crea un nuevo evento programado
 */
export const createScheduledEvent = async (data: CreateScheduleDto): Promise<ScheduledEvent> => {
  const response = await fetch(`${API_BASE_URL}/admin/schedule`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to create scheduled event');
  }

  return response.json();
};

/**
 * Actualiza un evento programado
 */
export const updateScheduledEvent = async (
  eventId: string,
  data: UpdateScheduleDto
): Promise<ScheduledEvent> => {
  const response = await fetch(`${API_BASE_URL}/admin/schedule/${eventId}`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to update scheduled event');
  }

  return response.json();
};

/**
 * Elimina un evento programado
 */
export const deleteScheduledEvent = async (eventId: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/admin/schedule/${eventId}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to delete scheduled event');
  }
};

// ============ STATS & CALENDAR ============

/**
 * Obtiene estadísticas de programación
 */
export const getScheduleStats = async (): Promise<ScheduleStats> => {
  const response = await fetch(`${API_BASE_URL}/admin/schedule/stats`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch schedule stats');
  }

  return response.json();
};

/**
 * Obtiene eventos del calendario
 */
export const getCalendarEvents = async (query: CalendarQueryDto): Promise<CalendarResponse> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/admin/schedule/calendar?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch calendar events');
  }

  return response.json();
};

/**
 * Obtiene eventos de hoy
 */
export const getTodayEvents = async (): Promise<ScheduledEvent[]> => {
  const response = await fetch(`${API_BASE_URL}/admin/schedule/today`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch today events');
  }

  return response.json();
};

/**
 * Obtiene próximos eventos
 */
export const getUpcomingEvents = async (limit: number = 10): Promise<ScheduledEvent[]> => {
  const response = await fetch(`${API_BASE_URL}/admin/schedule/upcoming?limit=${limit}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch upcoming events');
  }

  return response.json();
};

// ============ SCHEDULE ACTIONS ============

/**
 * Cancela un evento programado
 */
export const cancelScheduledEvent = async (
  eventId: string,
  reason?: string
): Promise<ScheduledEvent> => {
  const response = await fetch(`${API_BASE_URL}/admin/schedule/${eventId}/cancel`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ reason }),
  });

  if (!response.ok) {
    throw new Error('Failed to cancel scheduled event');
  }

  return response.json();
};

/**
 * Reprograma un evento
 */
export const rescheduleEvent = async (
  eventId: string,
  newScheduledAt: string
): Promise<ScheduledEvent> => {
  const response = await fetch(`${API_BASE_URL}/admin/schedule/${eventId}/reschedule`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ scheduledAt: newScheduledAt }),
  });

  if (!response.ok) {
    throw new Error('Failed to reschedule event');
  }

  return response.json();
};

/**
 * Duplica un evento programado
 */
export const duplicateScheduledEvent = async (
  eventId: string,
  scheduledAt: string
): Promise<ScheduledEvent> => {
  const response = await fetch(`${API_BASE_URL}/admin/schedule/${eventId}/duplicate`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ scheduledAt }),
  });

  if (!response.ok) {
    throw new Error('Failed to duplicate scheduled event');
  }

  return response.json();
};

/**
 * Inicia un evento en vivo manualmente
 */
export const startLiveEvent = async (eventId: string): Promise<ScheduledEvent> => {
  const response = await fetch(`${API_BASE_URL}/admin/schedule/${eventId}/start`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to start live event');
  }

  return response.json();
};

/**
 * Finaliza un evento en vivo
 */
export const endLiveEvent = async (eventId: string): Promise<ScheduledEvent> => {
  const response = await fetch(`${API_BASE_URL}/admin/schedule/${eventId}/end`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to end live event');
  }

  return response.json();
};

// ============ BULK OPERATIONS ============

/**
 * Elimina múltiples eventos programados
 */
export const bulkDeleteEvents = async (eventIds: string[]): Promise<{ deleted: number }> => {
  const response = await fetch(`${API_BASE_URL}/admin/schedule/bulk-delete`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ eventIds }),
  });

  if (!response.ok) {
    throw new Error('Failed to delete events');
  }

  return response.json();
};

/**
 * Cancela múltiples eventos programados
 */
export const bulkCancelEvents = async (
  eventIds: string[],
  reason?: string
): Promise<{ cancelled: number }> => {
  const response = await fetch(`${API_BASE_URL}/admin/schedule/bulk-cancel`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ eventIds, reason }),
  });

  if (!response.ok) {
    throw new Error('Failed to cancel events');
  }

  return response.json();
};
