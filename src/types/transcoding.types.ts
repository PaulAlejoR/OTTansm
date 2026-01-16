/**
 * Transcoding Types
 * Based on TRANSCODING.md documentation
 */

// ============================================================================
// Enums
// ============================================================================

/**
 * Estado del job de transcodificación
 */
export enum TranscodingStatus {
  QUEUED = 'queued',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
}

/**
 * Calidad de video
 */
export enum VideoQuality {
  FOURK = '4k',      // 3840x2160
  TWOK = '2k',       // 2560x1440
  P1080 = '1080p',   // 1920x1080
  P720 = '720p',     // 1280x720
  P480 = '480p',     // 854x480
  P360 = '360p',     // 640x360
  P240 = '240p',     // 426x240
  AUTO = 'auto',
}

/**
 * Codec de video
 */
export enum VideoCodec {
  H264 = 'h264',
  H265 = 'h265',
  VP9 = 'vp9',
  AV1 = 'av1',
}

/**
 * Codec de audio
 */
export enum AudioCodec {
  AAC = 'aac',
  MP3 = 'mp3',
  OPUS = 'opus',
  FLAC = 'flac',
  AC3 = 'ac3',
  EAC3 = 'eac3',
}

/**
 * Contenedor de video
 */
export enum VideoContainer {
  MP4 = 'mp4',
  WEBM = 'webm',
  MKV = 'mkv',
  HLS = 'hls',
  DASH = 'dash',
}

/**
 * Preset de encoding
 */
export enum EncodingPreset {
  ULTRAFAST = 'ultrafast',
  SUPERFAST = 'superfast',
  VERYFAST = 'veryfast',
  FASTER = 'faster',
  FAST = 'fast',
  MEDIUM = 'medium',
  SLOW = 'slow',
  SLOWER = 'slower',
  VERYSLOW = 'veryslow',
}

/**
 * Aceleración de hardware
 */
export enum HardwareAcceleration {
  NONE = 'none',
  NVENC = 'nvenc',
  VAAPI = 'vaapi',
  QSV = 'qsv',
  VIDEOTOOLBOX = 'videotoolbox',
}

/**
 * Prioridad del job
 */
export enum TranscodingPriority {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high',
  URGENT = 'urgent',
}

/**
 * Estado del worker
 */
export enum WorkerStatus {
  IDLE = 'idle',
  BUSY = 'busy',
  OFFLINE = 'offline',
}

// ============================================================================
// Configuration Interfaces
// ============================================================================

/**
 * Configuración de transcodificación
 */
export interface ITranscodingSettings {
  // Video
  videoCodec?: VideoCodec;
  videoBitrate?: number;
  maxBitrate?: number;
  bufferSize?: number;
  crf?: number;
  preset?: EncodingPreset;
  profile?: string;
  level?: string;
  width?: number;
  height?: number;
  frameRate?: number;
  keyframeInterval?: number;
  pixelFormat?: string;
  maintainAspectRatio?: boolean;

  // Audio
  audioCodec?: AudioCodec;
  audioBitrate?: number;
  audioSampleRate?: number;
  audioChannels?: number;
  normalizeAudio?: boolean;

  // Container
  container?: VideoContainer;
  fastStart?: boolean;

  // Hardware
  hardwareAcceleration?: HardwareAcceleration;
}

/**
 * Capacidades del worker
 */
export interface IWorkerCapabilities {
  maxConcurrentJobs: number;
  supportedCodecs: VideoCodec[];
  hardwareAcceleration: HardwareAcceleration[];
  maxResolution: VideoQuality;
}

/**
 * Métricas del worker
 */
export interface IWorkerMetrics {
  cpuUsage: number;
  memoryUsage: number;
  networkBandwidth: number;
  diskIo: number;
  jobsCompleted: number;
  jobsFailed: number;
  averageProcessingTime: number;
}

// ============================================================================
// Entity Interfaces
// ============================================================================

/**
 * Job de transcodificación
 */
export interface ITranscodingJob {
  id: string;
  videoId: string;
  inputUrl: string;
  inputFormat?: string;
  inputSize?: number;
  outputFormat: string;
  outputQuality: VideoQuality;
  outputUrl?: string;
  outputSize?: number;
  settings: ITranscodingSettings;
  status: TranscodingStatus;
  progress: number;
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

/**
 * Batch de transcodificación
 */
export interface IBatchTranscoding {
  id: string;
  videoId: string;
  inputUrl: string;
  qualities: VideoQuality[];
  settings?: ITranscodingSettings;
  status: TranscodingStatus;
  jobs: ITranscodingJob[];
  createdAt: string;
  completedAt?: string;
  completedCount: number;
  failedCount: number;
  processingCount: number;
  queuedCount: number;
  overallProgress: number;
}

/**
 * Worker de transcodificación
 */
export interface ITranscodingWorker {
  id: string;
  hostname: string;
  status: WorkerStatus;
  currentJob?: string;
  capabilities: IWorkerCapabilities;
  metrics: IWorkerMetrics;
  lastHeartbeat: string;
  registeredAt: string;
}

// ============================================================================
// Media Info Interfaces
// ============================================================================

/**
 * Información de stream de video
 */
export interface IVideoStreamInfo {
  index: number;
  codec: string;
  codecLongName: string;
  profile?: string;
  level?: number;
  width: number;
  height: number;
  displayAspectRatio?: string;
  pixelFormat?: string;
  frameRate: number;
  bitrate?: number;
  isHdr?: boolean;
  isInterlaced?: boolean;
  rotation?: number;
  isDefault: boolean;
  language?: string;
}

/**
 * Información de stream de audio
 */
export interface IAudioStreamInfo {
  index: number;
  codec: string;
  codecLongName: string;
  sampleRate: number;
  channels: number;
  channelLayout?: string;
  bitrate?: number;
  isDefault: boolean;
  language?: string;
  title?: string;
}

/**
 * Información de stream de subtítulos
 */
export interface ISubtitleStreamInfo {
  index: number;
  codec: string;
  language?: string;
  title?: string;
  isDefault: boolean;
  isForced?: boolean;
}

/**
 * Información de formato de media
 */
export interface IMediaFormat {
  filename: string;
  formatName: string;
  formatLongName: string;
  duration: number;
  size: number;
  bitrate: number;
  probeScore?: number;
  tags?: Record<string, string>;
}

/**
 * Información completa de media
 */
export interface IMediaInfo {
  format: IMediaFormat;
  videoStreams: IVideoStreamInfo[];
  audioStreams: IAudioStreamInfo[];
  subtitleStreams: ISubtitleStreamInfo[];
  recommendedQualities?: VideoQuality[];
  estimatedOutputSizes?: Record<string, number>;
}

// ============================================================================
// Progress & Result Interfaces
// ============================================================================

/**
 * Progreso de transcodificación
 */
export interface ITranscodingProgress {
  jobId: string;
  videoId: string;
  quality: VideoQuality;
  status: TranscodingStatus;
  progress: number;
  currentFrame?: number;
  totalFrames?: number;
  fps?: number;
  speed?: number;
  eta?: number;
  bitrate?: number;
  size?: number;
  updatedAt: string;
}

/**
 * Error de transcodificación
 */
export interface ITranscodingError {
  code: string;
  message: string;
  timestamp: string;
  retryable: boolean;
  details?: Record<string, unknown>;
}

/**
 * Resultado de transcodificación
 */
export interface ITranscodingResult {
  jobId: string;
  videoId: string;
  quality: VideoQuality;
  success: boolean;
  outputUrl?: string;
  outputSize?: number;
  processingTime: number;
  compressionRatio?: number;
  error?: ITranscodingError;
}

// ============================================================================
// Status Interfaces
// ============================================================================

/**
 * Estado de calidad individual
 */
export interface IQualityStatus {
  status: TranscodingStatus;
  progress: number;
  outputUrl?: string;
  fileSize?: number;
  workerId?: string;
}

/**
 * Estado de HLS
 */
export interface IHlsStatus {
  status: 'pending' | 'processing' | 'completed' | 'failed';
  manifestUrl?: string;
}

/**
 * Estado de video completo
 */
export interface IVideoTranscodingStatus {
  videoId: string;
  status: TranscodingStatus;
  overallProgress: number;
  qualities: Record<string, IQualityStatus>;
  hls?: IHlsStatus;
  dash?: IHlsStatus;
  estimatedCompletion?: string;
}

// ============================================================================
// DTOs
// ============================================================================

/**
 * DTO para iniciar transcodificación
 */
export interface IStartTranscodingDto {
  videoId: string;
  inputUrl: string;
  qualities: VideoQuality[];
  settings?: ITranscodingSettings;
  priority?: TranscodingPriority;
  generateHls?: boolean;
  generateDash?: boolean;
}

/**
 * DTO para crear job individual
 */
export interface ICreateTranscodingJobDto {
  videoId: string;
  inputUrl: string;
  outputQuality: VideoQuality;
  settings?: ITranscodingSettings;
  priority?: TranscodingPriority;
}

/**
 * DTO para consulta de jobs
 */
export interface ITranscodingQueryDto {
  page?: number;
  limit?: number;
  videoId?: string;
  status?: TranscodingStatus;
  quality?: VideoQuality;
  workerId?: string;
  fromDate?: string;
  toDate?: string;
  sortBy?: 'createdAt' | 'status' | 'progress';
  sortOrder?: 'asc' | 'desc';
}

/**
 * DTO para analizar media
 */
export interface IAnalyzeMediaDto {
  url: string;
}

// ============================================================================
// Response Interfaces
// ============================================================================

/**
 * Respuesta de inicio de transcodificación
 */
export interface IStartTranscodingResponse {
  batchId: string;
  videoId: string;
  status: TranscodingStatus;
  jobs: Array<{
    id: string;
    quality: VideoQuality;
    status: TranscodingStatus;
    priority: TranscodingPriority;
  }>;
  hlsEnabled: boolean;
  dashEnabled: boolean;
  message: string;
}

/**
 * Respuesta paginada de jobs
 */
export interface ITranscodingJobsResponse {
  data: ITranscodingJob[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/**
 * Respuesta de lista de workers
 */
export interface IWorkersResponse {
  data: ITranscodingWorker[];
  total: number;
}

/**
 * Estadísticas de cola
 */
export interface IQueueStats {
  queued: number;
  processing: number;
  completed: number;
  failed: number;
  cancelled: number;
  totalToday: number;
  averageWaitTime: number;
  averageProcessingTime: number;
  workersOnline: number;
  workersBusy: number;
}

// ============================================================================
// Quality Presets
// ============================================================================

/**
 * Presets de calidad predefinidos
 */
export const QUALITY_PRESETS: Record<VideoQuality, {
  width: number;
  height: number;
  videoBitrate: number;
  audioBitrate: number;
  crf: number;
}> = {
  [VideoQuality.FOURK]: { width: 3840, height: 2160, videoBitrate: 20000, audioBitrate: 192, crf: 18 },
  [VideoQuality.TWOK]: { width: 2560, height: 1440, videoBitrate: 12000, audioBitrate: 192, crf: 20 },
  [VideoQuality.P1080]: { width: 1920, height: 1080, videoBitrate: 6000, audioBitrate: 128, crf: 22 },
  [VideoQuality.P720]: { width: 1280, height: 720, videoBitrate: 3000, audioBitrate: 128, crf: 23 },
  [VideoQuality.P480]: { width: 854, height: 480, videoBitrate: 1500, audioBitrate: 96, crf: 25 },
  [VideoQuality.P360]: { width: 640, height: 360, videoBitrate: 800, audioBitrate: 96, crf: 27 },
  [VideoQuality.P240]: { width: 426, height: 240, videoBitrate: 400, audioBitrate: 64, crf: 28 },
  [VideoQuality.AUTO]: { width: 0, height: 0, videoBitrate: 0, audioBitrate: 0, crf: 23 },
};

/**
 * Labels de calidad para UI
 */
export const QUALITY_LABELS: Record<VideoQuality, string> = {
  [VideoQuality.FOURK]: '4K Ultra HD',
  [VideoQuality.TWOK]: '2K QHD',
  [VideoQuality.P1080]: '1080p Full HD',
  [VideoQuality.P720]: '720p HD',
  [VideoQuality.P480]: '480p SD',
  [VideoQuality.P360]: '360p',
  [VideoQuality.P240]: '240p',
  [VideoQuality.AUTO]: 'Automático',
};

/**
 * Labels de estado para UI
 */
export const STATUS_LABELS: Record<TranscodingStatus, string> = {
  [TranscodingStatus.QUEUED]: 'En cola',
  [TranscodingStatus.PROCESSING]: 'Procesando',
  [TranscodingStatus.COMPLETED]: 'Completado',
  [TranscodingStatus.FAILED]: 'Fallido',
  [TranscodingStatus.CANCELLED]: 'Cancelado',
};
