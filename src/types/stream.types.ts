/**
 * Tipos para el módulo de Streaming
 * Basado en la documentación STREAM.md
 */

// ============ ENUMS ============

/**
 * Tipo de stream
 */
export enum StreamType {
  LIVE = 'live',
  VOD = 'vod',
  DVR = 'dvr',
}

/**
 * Estado del stream
 */
export enum StreamStatus {
  IDLE = 'idle',
  STARTING = 'starting',
  LIVE = 'live',
  PAUSED = 'paused',
  ENDING = 'ending',
  ENDED = 'ended',
  ERROR = 'error',
}

/**
 * Calidad del stream
 */
export enum StreamQuality {
  AUTO = 'auto',
  FOURK = '4k',
  TWOK = '1440p',
  P1080 = '1080p',
  P720 = '720p',
  P480 = '480p',
  P360 = '360p',
}

/**
 * Tipos de eventos del stream
 */
export enum StreamEventType {
  STREAM_STARTED = 'stream:started',
  STREAM_ENDED = 'stream:ended',
  STREAM_PAUSED = 'stream:paused',
  STREAM_RESUMED = 'stream:resumed',
  VIEWER_JOINED = 'viewer:joined',
  VIEWER_LEFT = 'viewer:left',
  CHAT_MESSAGE = 'chat:message',
  CHAT_CLEARED = 'chat:cleared',
  STATS_UPDATED = 'stats:updated',
  QUALITY_CHANGED = 'quality:changed',
  ERROR_OCCURRED = 'error:occurred',
}

/**
 * Campos para ordenamiento
 */
export enum StreamSortField {
  CREATED_AT = 'createdAt',
  CURRENT_VIEWERS = 'currentViewers',
  TOTAL_VIEWS = 'totalViews',
  LIKES_COUNT = 'likesCount',
  SCHEDULED_START_AT = 'scheduledStartAt',
  ACTUAL_START_AT = 'actualStartAt',
}

// ============ INTERFACES ============

/**
 * Stream principal
 */
export interface IStream {
  id: string;
  channelId: string;
  userId: string;
  categoryId?: string | null;
  title: string;
  description?: string | null;
  thumbnailUrl?: string | null;
  streamKey?: string | null;
  rtmpUrl?: string | null;
  hlsUrl?: string | null;
  dashUrl?: string | null;
  streamType: StreamType;
  streamQuality: StreamQuality;
  status: StreamStatus;
  scheduledStartAt?: string | null;
  actualStartAt?: string | null;
  endedAt?: string | null;
  isAdult: boolean;
  ageRestriction: number;
  requiresPremium: boolean;
  allowComments: boolean;
  allowReactions: boolean;
  currentViewers: number;
  peakViewers: number;
  totalViews: number;
  uniqueViewers: number;
  likesCount: number;
  dislikesCount: number;
  commentsCount: number;
  tags: string[];
  language: string;
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

/**
 * Stream con relaciones
 */
export interface IStreamWithRelations extends IStream {
  channel?: {
    id: string;
    name: string;
    handle: string;
    avatarUrl?: string | null;
  };
  user?: {
    id: string;
    username: string;
    displayName?: string | null;
    avatarUrl?: string | null;
  };
  category?: {
    id: string;
    name: string;
    slug: string;
  } | null;
}

/**
 * Stream Key
 */
export interface IStreamKey {
  streamKey: string;
  rtmpUrl: string;
  createdAt: string;
  expiresAt?: string;
}

/**
 * Estadísticas del stream
 */
export interface IStreamStats {
  currentViewers: number;
  peakViewers: number;
  totalViews: number;
  uniqueViewers: number;
  likesCount: number;
  dislikesCount: number;
  commentsCount: number;
  averageWatchTime?: number;
  chatMessagesCount?: number;
}

/**
 * Analytics del stream
 */
export interface IStreamAnalytics {
  streamId: string;
  viewerHistory: IViewerDataPoint[];
  viewersOverTime?: IViewerDataPoint[]; // Alias for viewerHistory used in some pages
  geographicDistribution: IGeographicData[];
  deviceBreakdown: IDeviceData[];
  qualityMetrics: IQualityMetrics;
}

export interface IViewerDataPoint {
  timestamp: string;
  viewers: number;
}

export interface IGeographicData {
  country: string;
  region?: string;
  viewers: number;
  percentage: number;
}

export interface IDeviceData {
  deviceType: string;
  count: number;
  percentage: number;
}

export interface IQualityMetrics {
  averageBitrate: number;
  bufferingRate: number;
  startupTime: number;
  errorRate: number;
}

/**
 * Stream metrics configuration
 */
export interface StreamMetrics {
  streamId?: string;
  currentViewers?: number;
  peakViewers?: number;
  totalViews?: number;
  uniqueViewers?: number;
  averageWatchTime?: number;
  bitrate?: number;
  fps?: number;
  resolution?: string;
  droppedFrames?: number;
  bufferingEvents?: number;
  timestamp?: string;
}

/**
 * Stream event
 */
export interface StreamEvent {
  id?: string;
  streamId: string;
  type: StreamEventType;
  payload?: Record<string, unknown>;
  userId?: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

/**
 * Espectador del stream
 */
export interface IStreamViewer {
  odId: string;
  streamId: string;
  userId?: string;
  sessionId: string;
  ipAddress: string;
  userAgent: string;
  quality: StreamQuality;
  joinedAt: string;
  lastHeartbeat: string;
}

/**
 * Mensaje de chat del stream
 */
export interface IStreamChatMessage {
  id: string;
  streamId: string;
  userId: string;
  username: string;
  message: string;
  type: 'message' | 'emote' | 'system' | 'subscription' | 'donation';
  metadata?: Record<string, unknown>;
  createdAt: string;
}

/**
 * Configuración del stream
 */
export interface IStreamConfig {
  maxBitrate: number;
  maxResolution: string;
  maxDuration: number;
  allowedCodecs: string[];
  transcoding: ITranscodingConfig;
  recording: IRecordingConfig;
}

export interface ITranscodingConfig {
  enabled: boolean;
  qualities: StreamQuality[];
  preset: 'ultrafast' | 'fast' | 'medium' | 'slow';
  codec: 'h264' | 'h265' | 'vp9';
}

export interface IRecordingConfig {
  enabled: boolean;
  format: 'mp4' | 'mkv' | 'ts';
  storagePath: string;
  maxStorageSize?: number;
}

/**
 * Salud del stream
 */
export interface IStreamHealth {
  isHealthy: boolean;
  bitrate: number;
  fps: number;
  resolution: string;
  codec: string;
  uptime: number;
  droppedFrames: number;
  errors: string[];
}

/**
 * Estadísticas de la plataforma
 */
export interface IPlatformStreamStats {
  liveStreamsCount: number;
  totalLiveViewers: number;
  scheduledStreamsCount: number;
}

// ============ DTOs ============

/**
 * DTO para crear stream
 */
export interface CreateStreamDto {
  channelId: string;
  title: string;
  description?: string;
  categoryId?: string;
  thumbnailUrl?: string;
  streamType?: StreamType;
  streamQuality?: StreamQuality;
  scheduledStartAt?: string;
  isAdult?: boolean;
  ageRestriction?: number;
  requiresPremium?: boolean;
  allowComments?: boolean;
  allowReactions?: boolean;
  tags?: string[];
  language?: string;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para programar stream
 */
export interface ScheduleStreamDto extends CreateStreamDto {
  scheduledStartAt: string;
  notifySubscribers?: boolean;
  notifyMinutesBefore?: number;
}

/**
 * DTO para actualizar stream
 */
export interface UpdateStreamDto {
  title?: string;
  description?: string;
  categoryId?: string;
  thumbnailUrl?: string;
  streamQuality?: StreamQuality;
  scheduledStartAt?: string;
  isAdult?: boolean;
  ageRestriction?: number;
  requiresPremium?: boolean;
  allowComments?: boolean;
  allowReactions?: boolean;
  tags?: string[];
  language?: string;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para actualizar estado del stream
 */
export interface UpdateStreamStatusDto {
  status: StreamStatus;
  reason?: string;
}

/**
 * DTO para consultar streams
 */
export interface StreamQueryDto {
  [key: string]: unknown;
  channelId?: string;
  userId?: string;
  categoryId?: string;
  status?: StreamStatus;
  statuses?: StreamStatus[];
  streamType?: StreamType;
  isLive?: boolean;
  isAdult?: boolean;
  requiresPremium?: boolean;
  language?: string;
  tags?: string[];
  search?: string;
  minViewers?: number;
  maxViewers?: number;
  startDateFrom?: string;
  startDateTo?: string;
  page?: number;
  limit?: number;
  sortBy?: StreamSortField;
  sortOrder?: 'asc' | 'desc';
}

// ============ RESPONSES ============

/**
 * Respuesta paginada de streams
 */
export interface IPaginatedStreams {
  data: IStreamWithRelations[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

/**
 * Respuesta de inicio de stream
 */
export interface IStreamStartResponse {
  success: boolean;
  message: string;
  stream: {
    id: string;
    status: StreamStatus;
    actualStartAt: string;
    hlsUrl?: string;
    dashUrl?: string;
  };
}

/**
 * Respuesta de fin de stream
 */
export interface IStreamEndResponse {
  success: boolean;
  message: string;
  stream: {
    id: string;
    status: StreamStatus;
    actualStartAt: string;
    endedAt: string;
    peakViewers: number;
    totalViews: number;
    uniqueViewers: number;
  };
}

// ============ WEBSOCKET TYPES ============

export interface StreamJoinPayload {
  streamId: string;
  userId?: string;
  quality?: StreamQuality;
}

export interface StreamLeavePayload {
  streamId: string;
}

export interface StreamChatPayload {
  streamId: string;
  message: string;
}

export interface StreamQualityPayload {
  streamId: string;
  quality: StreamQuality;
}

export interface StreamHeartbeatPayload {
  streamId: string;
}

// WebSocket Server Events
export interface StreamStartedEvent {
  streamId: string;
  startTime: string;
}

export interface StreamEndedEvent {
  streamId: string;
  endTime: string;
  reason?: string;
  duration: number;
}

export interface StreamViewersEvent {
  streamId: string;
  viewerCount: number;
  timestamp: string;
}

export interface ChatMessageEvent {
  id: string;
  userId: string;
  username: string;
  message: string;
  timestamp: string;
}

// ============ RTMP CALLBACKS ============

export interface RtmpValidatePayload {
  streamKey: string;
}

export interface RtmpValidateResponse {
  valid: boolean;
  streamId?: string;
}

export interface RtmpPublishPayload {
  streamKey: string;
  app: string;
  name: string;
}

// ============ TYPE ALIASES FOR COMPATIBILITY ============

/**
 * Stream configuration (alias for IStreamConfig)
 */
export type StreamConfig = IStreamConfig;

/**
 * Stream chat (alias for IStreamChatMessage[])
 */
export type StreamChat = IStreamChatMessage[];

/**
 * Chat message type enum
 */
export enum ChatMessageType {
  MESSAGE = 'message',
  EMOTE = 'emote',
  SYSTEM = 'system',
  SUBSCRIPTION = 'subscription',
  DONATION = 'donation',
}

/**
 * Chat message (alias for IStreamChatMessage)
 */
export type ChatMessage = IStreamChatMessage;

/**
 * Stream donation
 */
export interface StreamDonation {
  id: string;
  streamId: string;
  userId: string;
  username?: string;
  amount: number;
  currency?: string;
  message?: string;
  createdAt: string;
}

/**
 * Stream subscription
 */
export interface StreamSubscription {
  id: string;
  streamId: string;
  userId: string;
  username?: string;
  tier?: 'basic' | 'premium' | 'vip';
  months?: number;
  isGift?: boolean;
  giftedBy?: string;
  createdAt: string;
}

/**
 * Stream key (alias for IStreamKey)
 */
export type StreamKey = IStreamKey;
