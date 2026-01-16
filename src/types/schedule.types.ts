/**
 * Tipos para el módulo de Programación de Contenido
 */

// ============ ENUMS ============

export enum ScheduleType {
  VIDEO = 'video',
  STREAM = 'stream',
  PREMIERE = 'premiere',
  EVENT = 'event',
}

export enum ScheduleStatus {
  DRAFT = 'draft',
  SCHEDULED = 'scheduled',
  LIVE = 'live',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export enum RecurrenceType {
  NONE = 'none',
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
}

// ============ INTERFACES ============

/**
 * Evento programado
 */
export interface ScheduledEvent {
  id: string;
  type: ScheduleType;
  title: string;
  description?: string;
  thumbnail?: string;
  contentId?: string;
  channelId: string;
  channelName: string;
  hostId: string;
  hostName: string;
  hostAvatar?: string;
  scheduledAt: string;
  duration?: number; // en minutos
  timezone: string;
  status: ScheduleStatus;
  recurrence: RecurrenceType;
  recurrenceEnd?: string;
  notifySubscribers: boolean;
  isPublic: boolean;
  viewersCount?: number;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

/**
 * Slot de calendario
 */
export interface CalendarSlot {
  date: string;
  events: ScheduledEvent[];
  eventsCount: number;
}

/**
 * Estadísticas de programación
 */
export interface ScheduleStats {
  totalScheduled: number;
  upcomingToday: number;
  upcomingWeek: number;
  liveNow: number;
  byType: {
    video: number;
    stream: number;
    premiere: number;
    event: number;
  };
  byStatus: Record<ScheduleStatus, number>;
  weekOverview: CalendarSlot[];
}

// ============ DTOs ============

export interface ScheduleQueryDto {
  page?: number;
  limit?: number;
  type?: ScheduleType;
  status?: ScheduleStatus;
  channelId?: string;
  hostId?: string;
  dateFrom?: string;
  dateTo?: string;
  search?: string;
  sortBy?: 'scheduledAt' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}

export interface CreateScheduleDto {
  type: ScheduleType;
  title: string;
  description?: string;
  thumbnail?: string;
  contentId?: string;
  channelId: string;
  scheduledAt: string;
  duration?: number;
  timezone?: string;
  recurrence?: RecurrenceType;
  recurrenceEnd?: string;
  notifySubscribers?: boolean;
  isPublic?: boolean;
}

export interface UpdateScheduleDto {
  title?: string;
  description?: string;
  thumbnail?: string;
  scheduledAt?: string;
  duration?: number;
  status?: ScheduleStatus;
  recurrence?: RecurrenceType;
  recurrenceEnd?: string;
  notifySubscribers?: boolean;
  isPublic?: boolean;
}

export interface CalendarQueryDto {
  startDate: string;
  endDate: string;
  channelId?: string;
  type?: ScheduleType;
}

// ============ RESPONSES ============

export interface SchedulesResponse {
  data: ScheduledEvent[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface CalendarResponse {
  slots: CalendarSlot[];
  totalEvents: number;
}
