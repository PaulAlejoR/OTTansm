/**
 * Transcoding Mappers
 * Transform transcoding data for UI components
 */

import {
  TranscodingStatus,
  VideoQuality,
  WorkerStatus,
  ITranscodingJob,
  ITranscodingProgress,
  IVideoTranscodingStatus,
  IMediaInfo,
  ITranscodingWorker,
  IQueueStats,
  QUALITY_LABELS,
  STATUS_LABELS,
  QUALITY_PRESETS,
} from '@/types/transcoding.types';

// Re-export labels for convenience
export { QUALITY_LABELS, STATUS_LABELS, QUALITY_PRESETS };

// ============================================================================
// Job Card Mapping
// ============================================================================

export interface ITranscodingJobCard {
  id: string;
  videoId: string;
  quality: string;
  qualityLabel: string;
  status: TranscodingStatus;
  statusLabel: string;
  statusColor: string;
  progress: number;
  progressText: string;
  inputFormat?: string;
  outputFormat: string;
  inputSize?: string;
  outputSize?: string;
  duration?: string;
  workerId?: string;
  errorMessage?: string;
  createdAt: string;
  completedAt?: string;
  canCancel: boolean;
  canRetry: boolean;
}

/**
 * Map transcoding job to card format
 */
export function mapTranscodingJobToCard(job: ITranscodingJob): ITranscodingJobCard {
  return {
    id: job.id,
    videoId: job.videoId,
    quality: job.outputQuality,
    qualityLabel: QUALITY_LABELS[job.outputQuality] || job.outputQuality,
    status: job.status,
    statusLabel: STATUS_LABELS[job.status] || job.status,
    statusColor: getStatusColor(job.status),
    progress: job.progress,
    progressText: `${job.progress.toFixed(1)}%`,
    inputFormat: job.inputFormat,
    outputFormat: job.outputFormat,
    inputSize: job.inputSize ? formatFileSize(job.inputSize) : undefined,
    outputSize: job.outputSize ? formatFileSize(job.outputSize) : undefined,
    duration: job.processingTimeSeconds 
      ? formatDuration(job.processingTimeSeconds) 
      : undefined,
    workerId: job.workerId,
    errorMessage: job.errorMessage,
    createdAt: formatDateTime(job.createdAt),
    completedAt: job.completedAt ? formatDateTime(job.completedAt) : undefined,
    canCancel: job.status === TranscodingStatus.QUEUED || job.status === TranscodingStatus.PROCESSING,
    canRetry: job.status === TranscodingStatus.FAILED && job.retryCount < job.maxRetries,
  };
}

// ============================================================================
// Progress Display Mapping
// ============================================================================

export interface IProgressDisplay {
  jobId: string;
  quality: string;
  qualityLabel: string;
  status: TranscodingStatus;
  statusLabel: string;
  statusColor: string;
  progress: number;
  progressText: string;
  currentFrame?: string;
  totalFrames?: string;
  fps?: string;
  speed?: string;
  eta?: string;
  bitrate?: string;
  size?: string;
}

/**
 * Map transcoding progress to display format
 */
export function mapProgressToDisplay(progress: ITranscodingProgress): IProgressDisplay {
  return {
    jobId: progress.jobId,
    quality: progress.quality,
    qualityLabel: QUALITY_LABELS[progress.quality] || progress.quality,
    status: progress.status,
    statusLabel: STATUS_LABELS[progress.status] || progress.status,
    statusColor: getStatusColor(progress.status),
    progress: progress.progress,
    progressText: `${progress.progress.toFixed(1)}%`,
    currentFrame: progress.currentFrame?.toLocaleString(),
    totalFrames: progress.totalFrames?.toLocaleString(),
    fps: progress.fps ? `${progress.fps.toFixed(1)} fps` : undefined,
    speed: progress.speed ? `${progress.speed.toFixed(2)}x` : undefined,
    eta: progress.eta ? formatDuration(progress.eta) : undefined,
    bitrate: progress.bitrate ? `${(progress.bitrate / 1000).toFixed(1)} Mbps` : undefined,
    size: progress.size ? formatFileSize(progress.size) : undefined,
  };
}

// ============================================================================
// Video Status Mapping
// ============================================================================

export interface IVideoStatusDisplay {
  videoId: string;
  status: TranscodingStatus;
  statusLabel: string;
  statusColor: string;
  overallProgress: number;
  overallProgressText: string;
  qualities: IQualityStatusDisplay[];
  hlsStatus?: {
    status: string;
    statusColor: string;
    manifestUrl?: string;
  };
  estimatedCompletion?: string;
}

export interface IQualityStatusDisplay {
  quality: string;
  qualityLabel: string;
  status: TranscodingStatus;
  statusLabel: string;
  statusColor: string;
  progress: number;
  progressText: string;
  outputUrl?: string;
  fileSize?: string;
  workerId?: string;
}

/**
 * Map video transcoding status to display format
 */
export function mapVideoStatusToDisplay(status: IVideoTranscodingStatus): IVideoStatusDisplay {
  const qualities = Object.entries(status.qualities).map(([quality, qualityStatus]) => ({
    quality,
    qualityLabel: QUALITY_LABELS[quality as VideoQuality] || quality,
    status: qualityStatus.status,
    statusLabel: STATUS_LABELS[qualityStatus.status] || qualityStatus.status,
    statusColor: getStatusColor(qualityStatus.status),
    progress: qualityStatus.progress,
    progressText: `${qualityStatus.progress.toFixed(1)}%`,
    outputUrl: qualityStatus.outputUrl,
    fileSize: qualityStatus.fileSize ? formatFileSize(qualityStatus.fileSize) : undefined,
    workerId: qualityStatus.workerId,
  }));

  return {
    videoId: status.videoId,
    status: status.status,
    statusLabel: STATUS_LABELS[status.status] || status.status,
    statusColor: getStatusColor(status.status),
    overallProgress: status.overallProgress,
    overallProgressText: `${status.overallProgress.toFixed(1)}%`,
    qualities,
    hlsStatus: status.hls ? {
      status: status.hls.status,
      statusColor: getHlsStatusColor(status.hls.status),
      manifestUrl: status.hls.manifestUrl,
    } : undefined,
    estimatedCompletion: status.estimatedCompletion 
      ? formatDateTime(status.estimatedCompletion) 
      : undefined,
  };
}

// ============================================================================
// Worker Mapping
// ============================================================================

export interface IWorkerDisplay {
  id: string;
  hostname: string;
  status: WorkerStatus;
  statusLabel: string;
  statusColor: string;
  currentJob?: string;
  cpuUsage: string;
  memoryUsage: string;
  networkBandwidth: string;
  diskIo: string;
  jobsCompleted: number;
  jobsFailed: number;
  avgProcessingTime: string;
  lastHeartbeat: string;
  registeredAt: string;
  supportedCodecs: string[];
  maxResolution: string;
  hardwareAcceleration: string[];
}

/**
 * Map worker to display format
 */
export function mapWorkerToDisplay(worker: ITranscodingWorker): IWorkerDisplay {
  return {
    id: worker.id,
    hostname: worker.hostname,
    status: worker.status,
    statusLabel: getWorkerStatusLabel(worker.status),
    statusColor: getWorkerStatusColor(worker.status),
    currentJob: worker.currentJob,
    cpuUsage: `${worker.metrics.cpuUsage.toFixed(1)}%`,
    memoryUsage: `${worker.metrics.memoryUsage.toFixed(1)}%`,
    networkBandwidth: formatBandwidth(worker.metrics.networkBandwidth),
    diskIo: formatBandwidth(worker.metrics.diskIo),
    jobsCompleted: worker.metrics.jobsCompleted,
    jobsFailed: worker.metrics.jobsFailed,
    avgProcessingTime: formatDuration(worker.metrics.averageProcessingTime),
    lastHeartbeat: formatRelativeTime(worker.lastHeartbeat),
    registeredAt: formatDateTime(worker.registeredAt),
    supportedCodecs: worker.capabilities.supportedCodecs,
    maxResolution: QUALITY_LABELS[worker.capabilities.maxResolution] || worker.capabilities.maxResolution,
    hardwareAcceleration: worker.capabilities.hardwareAcceleration,
  };
}

// ============================================================================
// Media Info Mapping
// ============================================================================

export interface IMediaInfoDisplay {
  filename: string;
  format: string;
  duration: string;
  size: string;
  bitrate: string;
  videoStreams: IVideoStreamDisplay[];
  audioStreams: IAudioStreamDisplay[];
  recommendedQualities: string[];
  estimatedOutputSizes: Record<string, string>;
}

export interface IVideoStreamDisplay {
  index: number;
  codec: string;
  resolution: string;
  frameRate: string;
  bitrate?: string;
  isHdr: boolean;
  isDefault: boolean;
  language?: string;
}

export interface IAudioStreamDisplay {
  index: number;
  codec: string;
  sampleRate: string;
  channels: string;
  bitrate?: string;
  isDefault: boolean;
  language?: string;
}

/**
 * Map media info to display format
 */
export function mapMediaInfoToDisplay(info: IMediaInfo): IMediaInfoDisplay {
  const videoStreams = info.videoStreams.map((stream) => ({
    index: stream.index,
    codec: stream.codecLongName || stream.codec,
    resolution: `${stream.width}x${stream.height}`,
    frameRate: `${stream.frameRate} fps`,
    bitrate: stream.bitrate ? formatBitrate(stream.bitrate) : undefined,
    isHdr: stream.isHdr || false,
    isDefault: stream.isDefault,
    language: stream.language,
  }));

  const audioStreams = info.audioStreams.map((stream) => ({
    index: stream.index,
    codec: stream.codecLongName || stream.codec,
    sampleRate: `${stream.sampleRate} Hz`,
    channels: getChannelLabel(stream.channels, stream.channelLayout),
    bitrate: stream.bitrate ? formatBitrate(stream.bitrate) : undefined,
    isDefault: stream.isDefault,
    language: stream.language,
  }));

  const estimatedOutputSizes: Record<string, string> = {};
  if (info.estimatedOutputSizes) {
    Object.entries(info.estimatedOutputSizes).forEach(([quality, size]) => {
      estimatedOutputSizes[QUALITY_LABELS[quality as VideoQuality] || quality] = formatFileSize(size);
    });
  }

  return {
    filename: info.format.filename,
    format: info.format.formatLongName || info.format.formatName,
    duration: formatDuration(info.format.duration),
    size: formatFileSize(info.format.size),
    bitrate: formatBitrate(info.format.bitrate),
    videoStreams,
    audioStreams,
    recommendedQualities: (info.recommendedQualities || []).map(
      (q) => QUALITY_LABELS[q] || q
    ),
    estimatedOutputSizes,
  };
}

// ============================================================================
// Queue Stats Mapping
// ============================================================================

export interface IQueueStatsDisplay {
  queued: number;
  processing: number;
  completed: number;
  failed: number;
  cancelled: number;
  totalToday: number;
  averageWaitTime: string;
  averageProcessingTime: string;
  workersOnline: number;
  workersBusy: number;
  utilizationPercent: string;
}

/**
 * Map queue stats to display format
 */
export function mapQueueStatsToDisplay(stats: IQueueStats): IQueueStatsDisplay {
  const utilization = stats.workersOnline > 0 
    ? (stats.workersBusy / stats.workersOnline) * 100 
    : 0;

  return {
    queued: stats.queued,
    processing: stats.processing,
    completed: stats.completed,
    failed: stats.failed,
    cancelled: stats.cancelled,
    totalToday: stats.totalToday,
    averageWaitTime: formatDuration(stats.averageWaitTime),
    averageProcessingTime: formatDuration(stats.averageProcessingTime),
    workersOnline: stats.workersOnline,
    workersBusy: stats.workersBusy,
    utilizationPercent: `${utilization.toFixed(1)}%`,
  };
}

// ============================================================================
// Formatting Utilities
// ============================================================================

/**
 * Format file size to human readable
 */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

/**
 * Format duration in seconds to human readable
 */
export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${Math.round(seconds)}s`;
  if (seconds < 3600) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.round(seconds % 60);
    return `${mins}m ${secs}s`;
  }
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  return `${hours}h ${mins}m`;
}

/**
 * Format bitrate to human readable
 */
export function formatBitrate(bps: number): string {
  if (bps < 1000) return `${bps} bps`;
  if (bps < 1000000) return `${(bps / 1000).toFixed(1)} Kbps`;
  return `${(bps / 1000000).toFixed(1)} Mbps`;
}

/**
 * Format bandwidth to human readable
 */
export function formatBandwidth(bytesPerSec: number): string {
  if (bytesPerSec < 1024) return `${bytesPerSec} B/s`;
  if (bytesPerSec < 1024 * 1024) return `${(bytesPerSec / 1024).toFixed(1)} KB/s`;
  return `${(bytesPerSec / (1024 * 1024)).toFixed(1)} MB/s`;
}

/**
 * Format date time
 */
export function formatDateTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString();
}

/**
 * Format relative time
 */
export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);

  if (diffSec < 60) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return `${Math.floor(diffSec / 86400)}d ago`;
}

/**
 * Get audio channel label
 */
function getChannelLabel(channels: number, layout?: string): string {
  if (layout) return layout;
  switch (channels) {
    case 1: return 'Mono';
    case 2: return 'Stereo';
    case 6: return '5.1 Surround';
    case 8: return '7.1 Surround';
    default: return `${channels} channels`;
  }
}

// ============================================================================
// Status Color Utilities
// ============================================================================

/**
 * Get status color class
 */
export function getStatusColor(status: TranscodingStatus): string {
  switch (status) {
    case TranscodingStatus.QUEUED:
      return 'text-yellow-500';
    case TranscodingStatus.PROCESSING:
      return 'text-blue-500';
    case TranscodingStatus.COMPLETED:
      return 'text-green-500';
    case TranscodingStatus.FAILED:
      return 'text-red-500';
    case TranscodingStatus.CANCELLED:
      return 'text-zinc-500';
    default:
      return 'text-zinc-400';
  }
}

/**
 * Get status background color class
 */
export function getStatusBgColor(status: TranscodingStatus): string {
  switch (status) {
    case TranscodingStatus.QUEUED:
      return 'bg-yellow-500/20';
    case TranscodingStatus.PROCESSING:
      return 'bg-blue-500/20';
    case TranscodingStatus.COMPLETED:
      return 'bg-green-500/20';
    case TranscodingStatus.FAILED:
      return 'bg-red-500/20';
    case TranscodingStatus.CANCELLED:
      return 'bg-zinc-500/20';
    default:
      return 'bg-zinc-500/20';
  }
}

/**
 * Get HLS status color
 */
function getHlsStatusColor(status: string): string {
  switch (status) {
    case 'pending':
      return 'text-zinc-400';
    case 'processing':
      return 'text-blue-500';
    case 'completed':
      return 'text-green-500';
    case 'failed':
      return 'text-red-500';
    default:
      return 'text-zinc-400';
  }
}

/**
 * Get worker status label
 */
function getWorkerStatusLabel(status: WorkerStatus): string {
  switch (status) {
    case WorkerStatus.IDLE:
      return 'Idle';
    case WorkerStatus.BUSY:
      return 'Busy';
    case WorkerStatus.OFFLINE:
      return 'Offline';
    default:
      return status;
  }
}

/**
 * Get worker status color
 */
function getWorkerStatusColor(status: WorkerStatus): string {
  switch (status) {
    case WorkerStatus.IDLE:
      return 'text-green-500';
    case WorkerStatus.BUSY:
      return 'text-blue-500';
    case WorkerStatus.OFFLINE:
      return 'text-red-500';
    default:
      return 'text-zinc-400';
  }
}

// ============================================================================
// Filter Options
// ============================================================================

export const statusFilterOptions = [
  { value: '', label: 'All Statuses' },
  { value: TranscodingStatus.QUEUED, label: 'Queued' },
  { value: TranscodingStatus.PROCESSING, label: 'Processing' },
  { value: TranscodingStatus.COMPLETED, label: 'Completed' },
  { value: TranscodingStatus.FAILED, label: 'Failed' },
  { value: TranscodingStatus.CANCELLED, label: 'Cancelled' },
];

export const qualityFilterOptions = [
  { value: '', label: 'All Qualities' },
  { value: VideoQuality.FOURK, label: '4K Ultra HD' },
  { value: VideoQuality.TWOK, label: '2K QHD' },
  { value: VideoQuality.P1080, label: '1080p Full HD' },
  { value: VideoQuality.P720, label: '720p HD' },
  { value: VideoQuality.P480, label: '480p SD' },
  { value: VideoQuality.P360, label: '360p' },
  { value: VideoQuality.P240, label: '240p' },
];
