/**
 * Media Processing Types - TypeScript interfaces basadas en MEDIA-PROCESSING.md
 * Estos tipos corresponden a los modelos del backend de procesamiento de media
 */

// ============================================================================
// ENUMS
// ============================================================================

export enum TranscodingStatus {
  QUEUED = 'queued',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
}

export enum VideoQualityStatus {
  QUEUED = 'queued',
  PROCESSING = 'processing',
  READY = 'ready',
  FAILED = 'failed',
}

export enum MediaVideoQuality {
  AUTO = 'auto',
  UHD_4K = '4k',
  FOURK = '4k',
  TWOK = '2k',
  FHD_1080P = '1080p',
  P1080 = '1080p',
  HD_720P = '720p',
  P720 = '720p',
  SD_480P = '480p',
  P480 = '480p',
  SD_360P = '360p',
  P360 = '360p',
  P240 = '240p',
}

export enum ThumbnailType {
  AUTO = 'auto',
  MANUAL = 'manual',
  CUSTOM = 'custom',
  CHAPTER = 'chapter',
}

export enum ProcessingJobType {
  TRANSCODE = 'transcode',
  THUMBNAIL = 'thumbnail',
  PREVIEW = 'preview',
  ANALYSIS = 'analysis',
  SUBTITLE = 'subtitle',
}

export enum JobPriority {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high',
  URGENT = 'urgent',
}

export enum VideoCodec {
  H264 = 'h264',
  H265 = 'h265',
  VP9 = 'vp9',
  AV1 = 'av1',
}

export enum AudioCodec {
  AAC = 'aac',
  MP3 = 'mp3',
  OPUS = 'opus',
  FLAC = 'flac',
  AC3 = 'ac3',
  EAC3 = 'eac3',
}

export enum VideoContainer {
  MP4 = 'mp4',
  WEBM = 'webm',
  MKV = 'mkv',
  HLS = 'hls',
  DASH = 'dash',
}

export enum EncodingPreset {
  ULTRAFAST = 'ultrafast',
  SUPERFAST = 'superfast',
  VERYFAST = 'veryfast',
  FASTER = 'faster',
  FAST = 'fast',
  MEDIUM = 'medium',
  BALANCED = 'medium',
  SLOW = 'slow',
  SLOWER = 'slower',
  VERYSLOW = 'veryslow',
  QUALITY = 'slow',
  BEST = 'veryslow',
}

// ============================================================================
// INTERFACES AUXILIARES
// ============================================================================

export interface ITranscodingSettings {
  videoCodec?: VideoCodec;
  videoBitrate?: number;
  maxBitrate?: number;
  bufferSize?: number;
  crf?: number;
  preset?: EncodingPreset;
  width?: number;
  height?: number;
  frameRate?: number;
  audioCodec?: AudioCodec;
  audioBitrate?: number;
  container?: VideoContainer;
  fastStart?: boolean;
}

export interface IJobInput {
  url: string;
  format?: string;
  size?: number;
}

export interface IJobOutput {
  url: string;
  format?: string;
  size?: number;
  metadata?: Record<string, unknown>;
}

export interface IJobError {
  code: string;
  message: string;
  timestamp: Date;
  retryable: boolean;
  stack?: string;
}

export interface IPipelineStep {
  id: string;
  name: string;
  type: ProcessingJobType;
  order: number;
  config: Record<string, unknown>;
  settings?: Record<string, unknown>;
  dependsOn?: string[];
  isRequired: boolean;
  continueOnError?: boolean;
}

export interface IPipelineConfig {
  timeout?: number;
  retryOnFailure?: boolean;
  maxRetries?: number;
  notifications?: {
    onComplete?: boolean;
    onFail?: boolean;
  };
}

export interface IProcessingProgress {
  jobId: string;
  videoId: string;
  quality: MediaVideoQuality;
  status: TranscodingStatus;
  progress: number;
  currentStep?: string;
  eta?: number;
  speed?: number;
  fps?: number;
  bytesProcessed?: number;
  totalBytes?: number;
  updatedAt: Date;
}

export interface IVideoStream {
  index: number;
  codec: string;
  width: number;
  height: number;
  frameRate: number;
  bitrate?: number;
  isDefault: boolean;
  language?: string;
}

export interface IAudioStream {
  index: number;
  codec: string;
  sampleRate: number;
  channels: number;
  bitrate?: number;
  isDefault: boolean;
  language?: string;
}

export interface ISubtitleStream {
  index: number;
  codec: string;
  isDefault: boolean;
  language?: string;
}

export interface IMediaFormat {
  filename: string;
  formatName: string;
  duration: number;
  size: number;
  bitrate: number;
}

// ============================================================================
// ENTIDADES PRINCIPALES
// ============================================================================

export interface TranscodingJobEntity {
  id: string;
  videoId: string;
  inputUrl: string;
  inputFormat?: string;
  inputSize?: number;
  outputFormat: string;
  outputQuality: string;
  outputUrl?: string;
  outputSize?: number;
  settings: ITranscodingSettings;
  status: TranscodingStatus;
  progressPercentage: number;
  errorMessage?: string;
  retryCount: number;
  maxRetries: number;
  startedAt?: string;
  completedAt?: string;
  processingTimeSeconds?: number;
  workerId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface VideoFileEntity {
  id: string;
  videoId: string;
  quality: MediaVideoQuality;
  resolution?: string;
  bitrate?: number;
  codec?: string;
  container?: string;
  url: string;
  fileSize?: number;
  status: VideoQualityStatus;
  isReady: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ThumbnailEntity {
  id: string;
  videoId: string;
  url: string;
  type: ThumbnailType;
  width?: number;
  height?: number;
  fileSize?: number;
  isDefault: boolean;
  isActive: boolean;
  timestampSeconds?: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProcessingJobEntity {
  id: string;
  type: ProcessingJobType;
  videoId: string;
  status: TranscodingStatus;
  priority: JobPriority;
  progress: number;
  input: IJobInput;
  output?: IJobOutput;
  config: Record<string, unknown>;
  error?: IJobError;
  attempts: number;
  maxAttempts: number;
  workerId?: string;
  scheduledAt?: string;
  startedAt?: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PipelineEntity {
  id: string;
  name: string;
  description?: string;
  steps: IPipelineStep[];
  isActive: boolean;
  isDefault: boolean;
  config?: IPipelineConfig;
  stats?: {
    totalJobs: number;
    successfulJobs: number;
    completedJobs: number;
    failedJobs: number;
    averageProcessingTime?: number;
    avgProcessingTime?: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface MediaInfoEntity {
  format: IMediaFormat;
  videoStreams: IVideoStream[];
  audioStreams: IAudioStream[];
  subtitleStreams: ISubtitleStream[];
  metadata?: Record<string, unknown>;
}

export interface WorkerInfoEntity {
  id: string;
  name?: string;
  hostname: string;
  pid: number;
  status?: 'idle' | 'busy' | 'offline' | 'processing' | 'error' | 'paused';
  isActive: boolean;
  currentJob?: string;
  currentJobId?: string;
  jobsProcessed: number;
  completedJobs?: number;
  failedJobs?: number;
  cpuUsage?: number;
  memoryUsage?: number;
  uptime?: number;
  lastActivity: string;
  lastSeen?: string;
  startedAt: string;
}

export interface QueueInfoEntity {
  id?: string;
  name: string;
  waiting: number;
  active: number;
  completed: number;
  failed: number;
  delayed: number;
  paused: boolean;
  isPaused?: boolean;
  priority?: JobPriority;
  processingRate?: number;
}

// ============================================================================
// DTOs (Data Transfer Objects)
// ============================================================================

/**
 * DTO para crear job de procesamiento
 */
export interface CreateProcessingJobDto {
  type: ProcessingJobType;
  videoId: string;
  priority?: JobPriority;
  config?: Record<string, unknown>;
  scheduledAt?: string;
}

/**
 * DTO para iniciar transcodificacion
 */
export interface StartTranscodingDto {
  videoId: string;
  inputUrl: string;
  qualities: string[];
  settings?: ITranscodingSettings;
  priority?: JobPriority;
}

/**
 * DTO para crear pipeline
 */
export interface CreatePipelineDto {
  name: string;
  description?: string;
  steps: Omit<IPipelineStep, 'id'>[];
  isActive?: boolean;
  isDefault?: boolean;
  config?: IPipelineConfig;
}

/**
 * DTO para actualizar pipeline
 */
export interface UpdatePipelineDto {
  name?: string;
  description?: string;
  steps?: Omit<IPipelineStep, 'id'>[];
  isActive?: boolean;
  isDefault?: boolean;
  config?: IPipelineConfig;
}

/**
 * DTO para validar media
 */
export interface ValidateMediaDto {
  url: string;
  expectedFormat?: string;
  maxDuration?: number;
  maxSize?: number;
}

/**
 * DTO para query de jobs
 */
export interface JobQueryDto {
  page?: number;
  limit?: number;
  status?: TranscodingStatus;
  type?: ProcessingJobType;
  videoId?: string;
  priority?: JobPriority;
  fromDate?: string;
  toDate?: string;
}

// ============================================================================
// RESPUESTAS
// ============================================================================

/**
 * Respuesta de inicio de transcodificacion
 */
export interface TranscodingStartResponse {
  batchId: string;
  videoId: string;
  jobs: Array<{
    id: string;
    quality: string;
    status: TranscodingStatus;
  }>;
  message: string;
}

/**
 * Respuesta de progreso de transcodificacion
 */
export interface TranscodingProgressResponse {
  videoId: string;
  overallProgress: number;
  jobs: Array<{
    id: string;
    quality: string;
    status: TranscodingStatus;
    progress: number;
    eta?: number;
    fps?: number;
  }>;
}

/**
 * Respuesta de estado de transcodificacion
 */
export interface TranscodingStatusResponse {
  videoId: string;
  status: TranscodingStatus;
  jobs: TranscodingJobEntity[];
  completedQualities: string[];
  failedQualities: string[];
}

/**
 * Respuesta de validacion de media
 */
export interface MediaValidationResponse {
  isValid: boolean;
  errors?: string[];
  warnings?: string[];
  mediaInfo?: MediaInfoEntity;
}

/**
 * Respuesta paginada de jobs
 */
export interface PaginatedJobsResponse {
  data: ProcessingJobEntity[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/**
 * Respuesta paginada de pipelines
 */
export interface PaginatedPipelinesResponse {
  data: PipelineEntity[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ============================================================================
// TIPOS DE UTILIDAD
// ============================================================================

/**
 * Estado resumido de procesamiento para UI
 */
export interface ProcessingStatusSummary {
  videoId: string;
  isProcessing: boolean;
  overallProgress: number;
  activeJobs: number;
  completedJobs: number;
  failedJobs: number;
  currentStep?: string;
  estimatedTimeRemaining?: number;
}

/**
 * Opciones de calidad disponibles
 */
export type QualityOption = {
  value: MediaVideoQuality;
  label: string;
  resolution: string;
  bitrate?: number;
};

/**
 * Preset de encoding disponibles
 */
export type EncodingPresetOption = {
  value: EncodingPreset;
  label: string;
  description: string;
};
