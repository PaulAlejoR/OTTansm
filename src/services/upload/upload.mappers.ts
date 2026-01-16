/**
 * Upload Mappers
 * 
 * Utility functions for transforming upload data for UI display.
 * Provides consistent formatting and mapping across components.
 */

import type {
  IUploadSession,
  IUploadProgress,
  IUploadResult,
  UploadStatus,
} from './upload.api';

// ============================================================================
// Display Types
// ============================================================================

export interface UploadSessionDisplay {
  id: string;
  fileName: string;
  fileSize: string;
  fileSizeBytes: number;
  mimeType: string;
  mimeTypeLabel: string;
  icon: string;
  totalChunks: number;
  uploadedChunks: number;
  status: UploadStatus;
  statusLabel: string;
  statusColor: string;
  statusBgColor: string;
  expiresAt: string;
  expiresAtRelative: string;
  createdAt: string;
  createdAtRelative: string;
}

export interface UploadProgressDisplay {
  sessionId: string;
  fileName: string;
  fileSize: string;
  uploadedSize: string;
  percentComplete: number;
  percentCompleteLabel: string;
  status: UploadStatus;
  statusLabel: string;
  statusColor: string;
  estimatedTimeRemaining: string | null;
  speed: string | null;
  isActive: boolean;
  isPaused: boolean;
  isComplete: boolean;
  isFailed: boolean;
}

export interface UploadResultDisplay {
  success: boolean;
  fileId: string;
  fileUrl: string;
  fileName: string;
  fileSize: string;
  mimeType: string;
  mimeTypeLabel: string;
  uploadedAt: string;
  uploadedAtRelative: string;
}

// ============================================================================
// Mapping Functions
// ============================================================================

/**
 * Format bytes to human readable string
 */
export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

/**
 * Format time in seconds to human readable string
 */
export function formatTimeRemaining(seconds: number | null): string | null {
  if (seconds === null || seconds <= 0) return null;
  
  if (seconds < 60) return `${Math.round(seconds)}s remaining`;
  if (seconds < 3600) return `${Math.round(seconds / 60)}m remaining`;
  return `${Math.round(seconds / 3600)}h remaining`;
}

/**
 * Format date to relative time string
 */
export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  
  if (diffSecs < 60) return 'just now';
  if (diffSecs < 3600) return `${Math.floor(diffSecs / 60)}m ago`;
  if (diffSecs < 86400) return `${Math.floor(diffSecs / 3600)}h ago`;
  return `${Math.floor(diffSecs / 86400)}d ago`;
}

/**
 * Get icon name for mime type
 */
export function getMimeTypeIcon(mimeType: string): string {
  if (mimeType.startsWith('video/')) return 'video';
  if (mimeType.startsWith('image/')) return 'image';
  if (mimeType.startsWith('audio/')) return 'audio';
  if (mimeType.includes('pdf')) return 'pdf';
  if (mimeType.includes('document') || mimeType.includes('word')) return 'document';
  return 'file';
}

/**
 * Get label for mime type
 */
export function getMimeTypeLabel(mimeType: string): string {
  if (mimeType.startsWith('video/')) return 'Video';
  if (mimeType.startsWith('image/')) return 'Image';
  if (mimeType.startsWith('audio/')) return 'Audio';
  if (mimeType.includes('pdf')) return 'PDF';
  if (mimeType.includes('document') || mimeType.includes('word')) return 'Document';
  return 'File';
}

/**
 * Get status label
 */
export function getStatusLabel(status: UploadStatus): string {
  const labels: Record<UploadStatus, string> = {
    pending: 'Pending',
    uploading: 'Uploading',
    paused: 'Paused',
    completing: 'Processing',
    completed: 'Completed',
    failed: 'Failed',
    cancelled: 'Cancelled',
    expired: 'Expired',
  };
  return labels[status] || status;
}

/**
 * Get status color classes
 */
export function getStatusColors(status: UploadStatus): { color: string; bgColor: string } {
  const colors: Record<UploadStatus, { color: string; bgColor: string }> = {
    pending: { color: 'text-yellow-600', bgColor: 'bg-yellow-100' },
    uploading: { color: 'text-blue-600', bgColor: 'bg-blue-100' },
    paused: { color: 'text-orange-600', bgColor: 'bg-orange-100' },
    completing: { color: 'text-purple-600', bgColor: 'bg-purple-100' },
    completed: { color: 'text-green-600', bgColor: 'bg-green-100' },
    failed: { color: 'text-red-600', bgColor: 'bg-red-100' },
    cancelled: { color: 'text-gray-600', bgColor: 'bg-gray-100' },
    expired: { color: 'text-gray-600', bgColor: 'bg-gray-100' },
  };
  return colors[status] || { color: 'text-gray-600', bgColor: 'bg-gray-100' };
}

// ============================================================================
// Main Mappers
// ============================================================================

/**
 * Map upload session to display format
 */
export function mapUploadSessionToDisplay(session: IUploadSession): UploadSessionDisplay {
  const statusColors = getStatusColors(session.status);
  
  return {
    id: session.id,
    fileName: session.fileName,
    fileSize: formatBytes(session.fileSize),
    fileSizeBytes: session.fileSize,
    mimeType: session.mimeType,
    mimeTypeLabel: getMimeTypeLabel(session.mimeType),
    icon: getMimeTypeIcon(session.mimeType),
    totalChunks: session.totalChunks,
    uploadedChunks: session.uploadedChunks,
    status: session.status,
    statusLabel: getStatusLabel(session.status),
    statusColor: statusColors.color,
    statusBgColor: statusColors.bgColor,
    expiresAt: new Date(session.expiresAt).toLocaleString(),
    expiresAtRelative: formatRelativeTime(session.expiresAt),
    createdAt: new Date(session.createdAt).toLocaleString(),
    createdAtRelative: formatRelativeTime(session.createdAt),
  };
}

/**
 * Map upload progress to display format
 */
export function mapUploadProgressToDisplay(progress: IUploadProgress): UploadProgressDisplay {
  const statusColors = getStatusColors(progress.status);
  
  return {
    sessionId: progress.sessionId,
    fileName: progress.fileName,
    fileSize: formatBytes(progress.fileSize),
    uploadedSize: formatBytes(progress.uploadedBytes),
    percentComplete: progress.percentComplete,
    percentCompleteLabel: `${Math.round(progress.percentComplete)}%`,
    status: progress.status,
    statusLabel: getStatusLabel(progress.status),
    statusColor: statusColors.color,
    estimatedTimeRemaining: formatTimeRemaining(progress.estimatedTimeRemaining),
    speed: null, // Can be calculated from progress updates
    isActive: progress.status === 'uploading',
    isPaused: progress.status === 'paused',
    isComplete: progress.status === 'completed',
    isFailed: progress.status === 'failed',
  };
}

/**
 * Map upload result to display format
 */
export function mapUploadResultToDisplay(result: IUploadResult): UploadResultDisplay {
  return {
    success: result.success,
    fileId: result.fileId,
    fileUrl: result.fileUrl,
    fileName: result.fileName,
    fileSize: formatBytes(result.fileSize),
    mimeType: result.mimeType,
    mimeTypeLabel: getMimeTypeLabel(result.mimeType),
    uploadedAt: new Date(result.uploadedAt).toLocaleString(),
    uploadedAtRelative: formatRelativeTime(result.uploadedAt),
  };
}
