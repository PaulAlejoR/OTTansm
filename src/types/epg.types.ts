/**
 * Tipos para el módulo de EPG (Electronic Program Guide)
 * Guía Electrónica de Programas y Programación Avanzada de Contenido
 */

// =============================================================================
// ENUMS
// =============================================================================

/**
 * Tipo de contenido programable (extendido)
 */
export enum EPGContentType {
  VIDEO = 'video',
  LIVE_STREAM = 'live_stream',
  MOVIE = 'movie',
  SERIES_EPISODE = 'series_episode',
  DOCUMENTARY = 'documentary',
  NEWS = 'news',
  SPORTS = 'sports',
  MUSIC = 'music',
  KIDS = 'kids',
  PROMO = 'promo',
  AD_BLOCK = 'ad_block',
  FILLER = 'filler',
}

/**
 * Estado de contenido programado
 */
export enum EPGScheduleStatus {
  DRAFT = 'draft',
  SCHEDULED = 'scheduled',
  APPROVED = 'approved',
  LIVE = 'live',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  SKIPPED = 'skipped',
  ERROR = 'error',
}

/**
 * Tipo de recurrencia avanzada
 */
export enum EPGRecurrenceType {
  NONE = 'none',
  DAILY = 'daily',
  WEEKLY = 'weekly',
  BIWEEKLY = 'biweekly',
  MONTHLY = 'monthly',
  CUSTOM = 'custom',
}

/**
 * Prioridad de programación
 */
export enum EPGSchedulePriority {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high',
  CRITICAL = 'critical',
}

/**
 * Día de la semana
 */
export enum EPGDayOfWeek {
  SUNDAY = 0,
  MONDAY = 1,
  TUESDAY = 2,
  WEDNESDAY = 3,
  THURSDAY = 4,
  FRIDAY = 5,
  SATURDAY = 6,
}

/**
 * Estado de transmisión
 */
export enum EPGBroadcastStatus {
  PENDING = 'pending',
  BUFFERING = 'buffering',
  BROADCASTING = 'broadcasting',
  PAUSED = 'paused',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

/**
 * Tipo de entrada EPG
 */
export enum EPGEntryType {
  PROGRAM = 'program',
  COMMERCIAL = 'commercial',
  STATION_ID = 'station_id',
  FILLER = 'filler',
  LIVE_EVENT = 'live_event',
}

/**
 * Estado editorial
 */
export enum EPGEditorialStatus {
  PENDING_REVIEW = 'pending_review',
  IN_REVIEW = 'in_review',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  NEEDS_REVISION = 'needs_revision',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
}

// =============================================================================
// INTERFACES
// =============================================================================

/**
 * Calendario de contenido (EPG Schedule)
 */
export interface IEPGContentSchedule {
  id: string;
  channelId: string;
  name: string;
  description?: string | null;
  timezone: string;
  isActive: boolean;
  startDate: Date | string;
  endDate?: Date | string | null;
  metadata: Record<string, unknown>;
  createdAt: Date | string;
  updatedAt: Date | string;
  deletedAt?: Date | string | null;
}

/**
 * Configuración de recurrencia
 */
export interface IEPGRecurrenceConfig {
  type: EPGRecurrenceType;
  interval: number;
  daysOfWeek?: EPGDayOfWeek[];
  dayOfMonth?: number;
  endDate?: Date | string | null;
  endAfterOccurrences?: number | null;
  exceptions?: (Date | string)[];
}

/**
 * Contenido programado
 */
export interface IEPGScheduledContent {
  id: string;
  scheduleId: string;
  contentId: string;
  contentType: EPGContentType;
  title: string;
  description?: string | null;
  thumbnailUrl?: string | null;
  startTime: Date | string;
  endTime: Date | string;
  duration: number; // en segundos
  status: EPGScheduleStatus;
  priority: EPGSchedulePriority;
  recurrence?: IEPGRecurrenceConfig | null;
  broadcastStatus: EPGBroadcastStatus;
  metadata: Record<string, unknown>;
  createdAt: Date | string;
  updatedAt: Date | string;
  createdBy: string;
  updatedBy?: string | null;
}

/**
 * Crédito de programa
 */
export interface IEPGCredit {
  name: string;
  role: string;
  character?: string;
}

/**
 * Entrada de EPG
 */
export interface IEPGEntry {
  id: string;
  channelId: string;
  channelName: string;
  channelLogo?: string | null;
  programId: string;
  title: string;
  subtitle?: string | null;
  description?: string | null;
  longDescription?: string | null;
  thumbnailUrl?: string | null;
  posterUrl?: string | null;
  startTime: Date | string;
  endTime: Date | string;
  duration: number;
  entryType: EPGEntryType;
  category?: string | null;
  subcategory?: string | null;
  genres: string[];
  rating?: string | null;
  ageRestriction?: number | null;
  isLive: boolean;
  isNew: boolean;
  isPremiere: boolean;
  isRepeat: boolean;
  season?: number | null;
  episode?: number | null;
  episodeTitle?: string | null;
  productionYear?: number | null;
  country?: string | null;
  language: string;
  audioLanguages: string[];
  subtitleLanguages: string[];
  directors: string[];
  actors: string[];
  credits: IEPGCredit[];
  parentalGuidance?: string | null;
  metadata: Record<string, unknown>;
}

/**
 * Slot de programa
 */
export interface IEPGProgramSlot {
  id: string;
  scheduleId: string;
  name: string;
  startTime: string; // Formato HH:mm
  endTime: string; // Formato HH:mm
  duration: number; // en minutos
  daysOfWeek: EPGDayOfWeek[];
  defaultContentType: EPGContentType;
  priority: EPGSchedulePriority;
  isFlexible: boolean;
  minDuration?: number;
  maxDuration?: number;
  allowOverlap: boolean;
  metadata: Record<string, unknown>;
}

/**
 * Restricciones de contenido
 */
export interface IEPGContentRestrictions {
  maxAgeRating?: number;
  allowedContentTypes?: EPGContentType[];
  excludedContentTypes?: EPGContentType[];
  requiresParentalControl?: boolean;
  allowedGenres?: string[];
  excludedGenres?: string[];
}

/**
 * Bloque de tiempo
 */
export interface IEPGTimeBlock {
  id: string;
  scheduleId: string;
  name: string;
  startHour: number;
  endHour: number;
  targetAudience: string;
  contentRestrictions?: IEPGContentRestrictions;
  adSlots: number;
  metadata: Record<string, unknown>;
}

/**
 * Adjunto
 */
export interface IEPGAttachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
}

/**
 * Paso de workflow
 */
export interface IEPGWorkflowStep {
  id: string;
  name: string;
  status: 'pending' | 'in_progress' | 'completed' | 'skipped';
  assignedTo?: string | null;
  completedAt?: Date | string | null;
  completedBy?: string | null;
  notes?: string | null;
  order: number;
}

/**
 * Entrada de calendario editorial
 */
export interface IEPGEditorialCalendarEntry {
  id: string;
  contentId: string;
  contentType: EPGContentType;
  title: string;
  description?: string | null;
  targetDate: Date | string;
  publishDate?: Date | string | null;
  status: EPGEditorialStatus;
  assignedTo?: string | null;
  reviewedBy?: string | null;
  priority: EPGSchedulePriority;
  tags: string[];
  notes?: string | null;
  attachments: IEPGAttachment[];
  workflow: IEPGWorkflowStep[];
  createdAt: Date | string;
  updatedAt: Date | string;
  createdBy: string;
}

/**
 * Error de transmisión
 */
export interface IEPGBroadcastError {
  code: string;
  message: string;
  timestamp: Date | string;
  severity: 'warning' | 'error' | 'critical';
}

/**
 * Log de transmisión
 */
export interface IEPGBroadcastLog {
  timestamp: Date | string;
  event: string;
  details?: string;
}

/**
 * Sesión de transmisión
 */
export interface IEPGBroadcastSession {
  id: string;
  scheduledContentId: string;
  channelId: string;
  status: EPGBroadcastStatus;
  startedAt?: Date | string | null;
  endedAt?: Date | string | null;
  actualDuration?: number | null;
  viewerCount: number;
  peakViewers: number;
  errors: IEPGBroadcastError[];
  logs: IEPGBroadcastLog[];
}

/**
 * Tiempo pico de visualización
 */
export interface IEPGPeakTime {
  dayOfWeek: EPGDayOfWeek;
  hour: number;
  averageViewers: number;
}

/**
 * Analíticas de programación
 */
export interface IEPGScheduleAnalytics {
  scheduleId: string;
  period: {
    start: Date | string;
    end: Date | string;
  };
  totalSlots: number;
  filledSlots: number;
  emptySlots: number;
  fillRate: number;
  contentTypeDistribution: Partial<Record<EPGContentType, number>>;
  statusDistribution: Partial<Record<EPGScheduleStatus, number>>;
  averageDuration: number;
  peakViewingTimes: IEPGPeakTime[];
}

/**
 * Contenido sugerido
 */
export interface IEPGSuggestedContent {
  contentId: string;
  contentType: EPGContentType;
  title: string;
  duration: number;
  relevanceScore: number;
}

/**
 * Hueco en la programación
 */
export interface IEPGScheduleGap {
  scheduleId: string;
  startTime: Date | string;
  endTime: Date | string;
  duration: number;
  suggestedContent?: IEPGSuggestedContent[];
}

// =============================================================================
// DTOs - CREATE
// =============================================================================

/**
 * DTO para crear calendario de contenido
 */
export interface CreateEPGScheduleDto {
  channelId: string;
  name: string;
  description?: string;
  timezone?: string;
  startDate: string;
  endDate?: string;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para configuración de recurrencia
 */
export interface EPGRecurrenceConfigDto {
  type: EPGRecurrenceType;
  interval: number;
  daysOfWeek?: EPGDayOfWeek[];
  dayOfMonth?: number;
  endDate?: string;
  endAfterOccurrences?: number;
  exceptions?: string[];
}

/**
 * DTO para crear contenido programado
 */
export interface CreateEPGScheduledContentDto {
  scheduleId: string;
  contentId: string;
  contentType: EPGContentType;
  title: string;
  description?: string;
  thumbnailUrl?: string;
  startTime: string;
  endTime: string;
  priority?: EPGSchedulePriority;
  recurrence?: EPGRecurrenceConfigDto;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para crear slot de programa
 */
export interface CreateEPGProgramSlotDto {
  scheduleId: string;
  name: string;
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  duration: number;
  daysOfWeek: EPGDayOfWeek[];
  defaultContentType?: EPGContentType;
  priority?: EPGSchedulePriority;
  isFlexible?: boolean;
  minDuration?: number;
  maxDuration?: number;
  allowOverlap?: boolean;
}

/**
 * DTO para restricciones de contenido
 */
export interface EPGContentRestrictionsDto {
  maxAgeRating?: number;
  allowedContentTypes?: EPGContentType[];
  excludedContentTypes?: EPGContentType[];
  requiresParentalControl?: boolean;
  allowedGenres?: string[];
  excludedGenres?: string[];
}

/**
 * DTO para crear bloque de tiempo
 */
export interface CreateEPGTimeBlockDto {
  scheduleId: string;
  name: string;
  startHour: number;
  endHour: number;
  targetAudience: string;
  contentRestrictions?: EPGContentRestrictionsDto;
  adSlots?: number;
}

/**
 * DTO para paso de workflow
 */
export interface EPGWorkflowStepDto {
  name: string;
  assignedTo?: string;
  order: number;
}

/**
 * DTO para crear entrada editorial
 */
export interface CreateEPGEditorialEntryDto {
  contentId: string;
  contentType: EPGContentType;
  title: string;
  description?: string;
  targetDate: string;
  assignedTo?: string;
  priority?: EPGSchedulePriority;
  tags?: string[];
  notes?: string;
  workflow?: EPGWorkflowStepDto[];
}

/**
 * DTO para programación masiva
 */
export interface EPGBulkScheduleDto {
  scheduleId: string;
  items: Omit<CreateEPGScheduledContentDto, 'scheduleId'>[];
  conflictResolution: 'skip' | 'override' | 'adjust';
}

// =============================================================================
// DTOs - QUERY
// =============================================================================

/**
 * DTO para consulta de EPG
 */
export interface EPGQueryDto {
  channelIds?: string[];
  startTime?: string;
  endTime?: string;
  date?: string;
  genres?: string[];
  contentTypes?: EPGContentType[];
  isLive?: boolean;
  ageRestriction?: number;
  language?: string;
  searchQuery?: string;
  page?: number;
  limit?: number;
}

/**
 * DTO para consulta de contenido programado
 */
export interface EPGScheduledContentQueryDto {
  scheduleId?: string;
  channelId?: string;
  contentType?: EPGContentType;
  status?: EPGScheduleStatus;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}

/**
 * DTO para consulta de huecos
 */
export interface EPGGapsQueryDto {
  startDate: string;
  endDate: string;
  minGapMinutes?: number;
}

/**
 * DTO para consulta de analíticas
 */
export interface EPGAnalyticsQueryDto {
  startDate: string;
  endDate: string;
}

// =============================================================================
// DTOs - UPDATE
// =============================================================================

/**
 * DTO para actualizar calendario
 */
export interface UpdateEPGScheduleDto {
  name?: string;
  description?: string;
  timezone?: string;
  startDate?: string;
  endDate?: string;
  isActive?: boolean;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para actualizar contenido programado
 */
export interface UpdateEPGScheduledContentDto {
  title?: string;
  description?: string;
  thumbnailUrl?: string;
  startTime?: string;
  endTime?: string;
  status?: EPGScheduleStatus;
  priority?: EPGSchedulePriority;
  recurrence?: EPGRecurrenceConfigDto | null;
}

/**
 * DTO para reprogramar contenido
 */
export interface EPGRescheduleContentDto {
  newStartTime: string;
  newEndTime: string;
  reason?: string;
}

/**
 * DTO para actualizar estado de transmisión
 */
export interface UpdateEPGBroadcastStatusDto {
  status: EPGBroadcastStatus;
  viewerCount?: number;
  errorMessage?: string;
}

/**
 * DTO para cancelar programación
 */
export interface CancelEPGScheduledContentDto {
  reason?: string;
}

/**
 * DTO para finalizar transmisión
 */
export interface EndEPGBroadcastDto {
  peakViewers?: number;
  totalViewers?: number;
}

// =============================================================================
// RESPONSES
// =============================================================================

/**
 * Respuesta paginada de EPG
 */
export interface PaginatedEPGResponse {
  data: IEPGEntry[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

/**
 * Respuesta paginada de contenido programado
 */
export interface PaginatedEPGScheduledContentResponse {
  data: IEPGScheduledContent[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/**
 * Respuesta de programación masiva
 */
export interface EPGBulkScheduleResponse {
  success: IEPGScheduledContent[];
  failed: Array<{
    item: Omit<CreateEPGScheduledContentDto, 'scheduleId'>;
    error: string;
  }>;
  skipped: Array<{
    item: Omit<CreateEPGScheduledContentDto, 'scheduleId'>;
    reason: string;
  }>;
  summary: {
    total: number;
    successful: number;
    failed: number;
    skipped: number;
  };
}

/**
 * Respuesta de huecos
 */
export interface EPGGapsResponse {
  data: IEPGScheduleGap[];
  total: number;
  totalGapMinutes: number;
}

/**
 * Respuesta de "ahora en vivo"
 */
export interface EPGNowPlayingResponse {
  channelId: string;
  channelName: string;
  current?: IEPGEntry;
  next?: IEPGEntry;
}

/**
 * Respuesta de próximos programas
 */
export interface EPGUpcomingResponse {
  data: IEPGScheduledContent[];
  total: number;
}

/**
 * Estadísticas generales de EPG
 */
export interface EPGStats {
  totalSchedules: number;
  activeSchedules: number;
  totalScheduledContent: number;
  liveNow: number;
  upcomingToday: number;
  upcomingWeek: number;
  byStatus: Partial<Record<EPGScheduleStatus, number>>;
  byContentType: Partial<Record<EPGContentType, number>>;
  fillRate: number;
  gapsCount: number;
}

// =============================================================================
// CONFIGURACIÓN POR DEFECTO
// =============================================================================

export const DEFAULT_EPG_SCHEDULE_CONFIG = {
  timezone: 'UTC',
  isActive: true,
  conflictResolution: 'skip' as const,
  gapFillStrategy: 'filler' as const,
  autoStartBroadcast: false,
  autoEndBroadcast: true,
  bufferMinutes: 5,
};

export const DEFAULT_EPG_TIME_BLOCKS = {
  morning: { startHour: 6, endHour: 12, audience: 'General' },
  afternoon: { startHour: 12, endHour: 18, audience: 'Family' },
  primeTime: { startHour: 18, endHour: 23, audience: 'Adults' },
  lateNight: { startHour: 23, endHour: 2, audience: 'Adults' },
  overnight: { startHour: 2, endHour: 6, audience: 'Insomniacs' },
};

export const DEFAULT_EPG_QUERY: EPGQueryDto = {
  page: 1,
  limit: 50,
};

export const DEFAULT_EPG_SCHEDULED_CONTENT_QUERY: EPGScheduledContentQueryDto = {
  page: 1,
  limit: 20,
};

/**
 * Días de la semana en español
 */
export const EPG_DAY_NAMES: Record<EPGDayOfWeek, string> = {
  [EPGDayOfWeek.SUNDAY]: 'Domingo',
  [EPGDayOfWeek.MONDAY]: 'Lunes',
  [EPGDayOfWeek.TUESDAY]: 'Martes',
  [EPGDayOfWeek.WEDNESDAY]: 'Miércoles',
  [EPGDayOfWeek.THURSDAY]: 'Jueves',
  [EPGDayOfWeek.FRIDAY]: 'Viernes',
  [EPGDayOfWeek.SATURDAY]: 'Sábado',
};

/**
 * Abreviaciones de días
 */
export const EPG_DAY_ABBREVIATIONS: Record<EPGDayOfWeek, string> = {
  [EPGDayOfWeek.SUNDAY]: 'Dom',
  [EPGDayOfWeek.MONDAY]: 'Lun',
  [EPGDayOfWeek.TUESDAY]: 'Mar',
  [EPGDayOfWeek.WEDNESDAY]: 'Mié',
  [EPGDayOfWeek.THURSDAY]: 'Jue',
  [EPGDayOfWeek.FRIDAY]: 'Vie',
  [EPGDayOfWeek.SATURDAY]: 'Sáb',
};
