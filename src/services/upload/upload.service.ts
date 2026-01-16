/**
 * Upload Service Layer
 * 
 * Provides business logic and higher-level operations for file uploads.
 * Wraps API calls with caching, validation, and progress tracking.
 */

import {
  IUploadSession,
  IUploadProgress,
  IUploadResult,
  UploadStatus,
  CreateUploadSessionDto,
  UploadChunkDto,
  CompleteUploadDto,
  createUploadSession,
  uploadChunk,
  completeUpload,
  getUploadProgress,
  cancelUpload,
  getUploadSession,
  listUploadSessions,
  pauseUpload,
  resumeUpload,
} from './upload.api';

// Re-export API functions for convenience
export {
  createUploadSession,
  uploadChunk,
  completeUpload,
  getUploadProgress,
  cancelUpload,
  getUploadSession,
  listUploadSessions,
  pauseUpload,
  resumeUpload,
};

// Re-export types
export type {
  IUploadSession,
  IUploadProgress,
  IUploadResult,
  UploadStatus,
  CreateUploadSessionDto,
  UploadChunkDto,
  CompleteUploadDto,
};

// ============================================================================
// Types
// ============================================================================

export interface UploadServiceConfig {
  defaultChunkSize?: number;
  maxRetries?: number;
  retryDelay?: number;
  onProgress?: (progress: IUploadProgress) => void;
  onError?: (error: Error) => void;
  onComplete?: (result: IUploadResult) => void;
}

export interface UploadState {
  session: IUploadSession | null;
  progress: IUploadProgress | null;
  isUploading: boolean;
  isPaused: boolean;
  error: Error | null;
}

// ============================================================================
// Upload Service Class
// ============================================================================

export class UploadService {
  private config: UploadServiceConfig;
  private activeSessions: Map<string, UploadState> = new Map();

  constructor(config: UploadServiceConfig = {}) {
    this.config = {
      defaultChunkSize: 5 * 1024 * 1024, // 5MB default
      maxRetries: 3,
      retryDelay: 1000,
      ...config,
    };
  }

  // ============ Session Management ============

  /**
   * Start a new upload session for a file
   */
  async startUpload(file: File, metadata?: Record<string, unknown>): Promise<IUploadSession> {
    const session = await createUploadSession({
      fileName: file.name,
      fileSize: file.size,
      mimeType: file.type || 'application/octet-stream',
      chunkSize: this.config.defaultChunkSize,
      metadata,
    });

    this.activeSessions.set(session.id, {
      session,
      progress: null,
      isUploading: false,
      isPaused: false,
      error: null,
    });

    return session;
  }

  /**
   * Get the state of an active upload
   */
  getUploadState(sessionId: string): UploadState | null {
    return this.activeSessions.get(sessionId) || null;
  }

  /**
   * Get all active uploads
   */
  getActiveUploads(): Map<string, UploadState> {
    return new Map(this.activeSessions);
  }

  /**
   * Pause an active upload
   */
  async pause(sessionId: string): Promise<IUploadSession> {
    const session = await pauseUpload(sessionId);
    const state = this.activeSessions.get(sessionId);
    if (state) {
      state.session = session;
      state.isPaused = true;
    }
    return session;
  }

  /**
   * Resume a paused upload
   */
  async resume(sessionId: string): Promise<IUploadSession> {
    const session = await resumeUpload(sessionId);
    const state = this.activeSessions.get(sessionId);
    if (state) {
      state.session = session;
      state.isPaused = false;
    }
    return session;
  }

  /**
   * Cancel an upload and clean up
   */
  async cancel(sessionId: string): Promise<void> {
    await cancelUpload(sessionId);
    this.activeSessions.delete(sessionId);
  }

  /**
   * Get progress for a specific upload
   */
  async getProgress(sessionId: string): Promise<IUploadProgress> {
    const progress = await getUploadProgress(sessionId);
    const state = this.activeSessions.get(sessionId);
    if (state) {
      state.progress = progress;
    }
    this.config.onProgress?.(progress);
    return progress;
  }

  /**
   * Complete an upload and finalize
   */
  async complete(sessionId: string, checksum?: string): Promise<IUploadResult> {
    const result = await completeUpload({ sessionId, checksum });
    this.activeSessions.delete(sessionId);
    this.config.onComplete?.(result);
    return result;
  }

  /**
   * Clear all completed or failed uploads from tracking
   */
  clearFinished(): void {
    for (const [sessionId, state] of this.activeSessions) {
      if (state.session?.status === 'completed' || state.session?.status === 'failed') {
        this.activeSessions.delete(sessionId);
      }
    }
  }
}

// ============================================================================
// Default Instance
// ============================================================================

export const uploadService = new UploadService();
