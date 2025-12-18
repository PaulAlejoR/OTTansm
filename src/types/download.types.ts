// Download & Offline Types

export interface Download {
  id: string;
  videoId: string;
  userId: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  duration: number;
  fileSize: number;
  quality: DownloadQuality;
  format: DownloadFormat;
  status: DownloadStatus;
  progress: number;
  downloadedBytes: number;
  speed: number;
  timeRemaining: number;
  filePath?: string;
  expiresAt?: string;
  downloadedAt: string;
  error?: DownloadError;
}

export enum DownloadQuality {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  ULTRA = 'ultra',
}

export enum DownloadFormat {
  MP4 = 'mp4',
  WEBM = 'webm',
  MKV = 'mkv',
}

export enum DownloadStatus {
  QUEUED = 'queued',
  DOWNLOADING = 'downloading',
  PAUSED = 'paused',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
  EXPIRED = 'expired',
}

export interface DownloadError {
  code: DownloadErrorCode;
  message: string;
  retryable: boolean;
}

export enum DownloadErrorCode {
  NETWORK_ERROR = 'network_error',
  STORAGE_FULL = 'storage_full',
  PERMISSION_DENIED = 'permission_denied',
  FILE_NOT_FOUND = 'file_not_found',
  INVALID_FORMAT = 'invalid_format',
  EXPIRED = 'expired',
  UNKNOWN = 'unknown',
}

export interface DownloadRequest {
  videoId: string;
  quality: DownloadQuality;
  format?: DownloadFormat;
  includeSubtitles?: boolean;
  subtitleLanguages?: string[];
}

export interface DownloadLimits {
  maxDownloads: number;
  maxStorageGB: number;
  maxSimultaneousDownloads: number;
  expirationDays: number;
  allowedQualities: DownloadQuality[];
}

export interface DownloadSettings {
  autoDownload: boolean;
  downloadOverWifiOnly: boolean;
  defaultQuality: DownloadQuality;
  defaultFormat: DownloadFormat;
  downloadPath: string;
  includeSubtitles: boolean;
  subtitleLanguages: string[];
  deleteAfterWatching: boolean;
  maxSimultaneousDownloads: number;
}

export interface DownloadStats {
  totalDownloads: number;
  activeDownloads: number;
  completedDownloads: number;
  failedDownloads: number;
  totalStorageUsed: number;
  availableStorage: number;
}

export interface OfflineContent {
  downloads: Download[];
  totalSize: number;
  expiringContent: Download[];
  storageLimit: number;
  storageUsed: number;
  storageAvailable: number;
}

export interface SyncStatus {
  isSyncing: boolean;
  lastSyncAt?: string;
  pendingDownloads: number;
  pendingUploads: number;
  errors: SyncError[];
}

export interface SyncError {
  id: string;
  type: 'download' | 'upload';
  itemId: string;
  error: string;
  timestamp: string;
}
