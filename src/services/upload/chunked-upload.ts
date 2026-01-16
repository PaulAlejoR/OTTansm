/**
 * Chunked Upload Implementation
 * 
 * Handles splitting files into chunks and uploading them sequentially or in parallel.
 * Provides progress tracking and error handling for large file uploads.
 */

import {
  IUploadSession,
  IUploadProgress,
  IUploadResult,
  createUploadSession,
  uploadChunk,
  completeUpload,
  getUploadProgress,
} from './upload.api';

// ============================================================================
// Types
// ============================================================================

export interface ChunkedUploadOptions {
  chunkSize?: number;
  maxConcurrentChunks?: number;
  retryAttempts?: number;
  retryDelay?: number;
  onProgress?: (progress: ChunkedUploadProgress) => void;
  onChunkComplete?: (chunkIndex: number, totalChunks: number) => void;
  onError?: (error: Error, chunkIndex?: number) => void;
  onComplete?: (result: IUploadResult) => void;
}

export interface ChunkedUploadProgress {
  sessionId: string;
  fileName: string;
  fileSize: number;
  uploadedBytes: number;
  totalChunks: number;
  completedChunks: number;
  currentChunk: number;
  percentComplete: number;
  bytesPerSecond: number;
  estimatedTimeRemaining: number;
}

export interface ChunkedUploadState {
  session: IUploadSession | null;
  isUploading: boolean;
  isPaused: boolean;
  isCancelled: boolean;
  error: Error | null;
  progress: ChunkedUploadProgress | null;
}

// ============================================================================
// Default Configuration
// ============================================================================

const DEFAULT_OPTIONS: Required<ChunkedUploadOptions> = {
  chunkSize: 5 * 1024 * 1024, // 5MB
  maxConcurrentChunks: 3,
  retryAttempts: 3,
  retryDelay: 1000,
  onProgress: () => {},
  onChunkComplete: () => {},
  onError: () => {},
  onComplete: () => {},
};

// ============================================================================
// ChunkedUploader Class
// ============================================================================

export class ChunkedUploader {
  private options: Required<ChunkedUploadOptions>;
  private state: ChunkedUploadState;
  private abortController: AbortController | null = null;
  private startTime: number = 0;
  private uploadedBytes: number = 0;

  constructor(options: ChunkedUploadOptions = {}) {
    this.options = { ...DEFAULT_OPTIONS, ...options };
    this.state = {
      session: null,
      isUploading: false,
      isPaused: false,
      isCancelled: false,
      error: null,
      progress: null,
    };
  }

  /**
   * Get current upload state
   */
  getState(): ChunkedUploadState {
    return { ...this.state };
  }

  /**
   * Upload a file using chunked upload
   */
  async upload(file: File, metadata?: Record<string, unknown>): Promise<IUploadResult> {
    if (this.state.isUploading) {
      throw new Error('Upload already in progress');
    }

    this.abortController = new AbortController();
    this.state.isUploading = true;
    this.state.isCancelled = false;
    this.state.error = null;
    this.startTime = Date.now();
    this.uploadedBytes = 0;

    try {
      // Create upload session
      const session = await createUploadSession({
        fileName: file.name,
        fileSize: file.size,
        mimeType: file.type || 'application/octet-stream',
        chunkSize: this.options.chunkSize,
        metadata,
      });

      this.state.session = session;

      // Calculate chunks
      const totalChunks = Math.ceil(file.size / this.options.chunkSize);
      const chunks: Array<{ index: number; start: number; end: number }> = [];

      for (let i = 0; i < totalChunks; i++) {
        chunks.push({
          index: i,
          start: i * this.options.chunkSize,
          end: Math.min((i + 1) * this.options.chunkSize, file.size),
        });
      }

      // Upload chunks
      for (let i = 0; i < chunks.length; i++) {
        if (this.state.isCancelled) {
          throw new Error('Upload cancelled');
        }

        while (this.state.isPaused) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }

        const chunk = chunks[i];
        const chunkData = file.slice(chunk.start, chunk.end);

        await this.uploadChunkWithRetry(session.id, chunk.index, chunkData);

        this.uploadedBytes += chunkData.size;
        this.updateProgress(file, totalChunks, i + 1);
        this.options.onChunkComplete(chunk.index, totalChunks);
      }

      // Complete upload
      const result = await completeUpload({ sessionId: session.id });
      this.state.isUploading = false;
      this.options.onComplete(result);

      return result;
    } catch (error) {
      this.state.error = error instanceof Error ? error : new Error(String(error));
      this.state.isUploading = false;
      this.options.onError(this.state.error);
      throw this.state.error;
    }
  }

  /**
   * Upload a single chunk with retry logic
   */
  private async uploadChunkWithRetry(
    sessionId: string,
    chunkIndex: number,
    data: Blob
  ): Promise<void> {
    let lastError: Error | null = null;

    for (let attempt = 0; attempt < this.options.retryAttempts; attempt++) {
      try {
        await uploadChunk({
          sessionId,
          chunkIndex,
          data,
        });
        return;
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
        
        if (attempt < this.options.retryAttempts - 1) {
          await new Promise(resolve => 
            setTimeout(resolve, this.options.retryDelay * (attempt + 1))
          );
        }
      }
    }

    throw lastError || new Error('Upload chunk failed');
  }

  /**
   * Update progress state
   */
  private updateProgress(file: File, totalChunks: number, completedChunks: number): void {
    const elapsed = (Date.now() - this.startTime) / 1000;
    const bytesPerSecond = elapsed > 0 ? this.uploadedBytes / elapsed : 0;
    const remainingBytes = file.size - this.uploadedBytes;
    const estimatedTimeRemaining = bytesPerSecond > 0 ? remainingBytes / bytesPerSecond : 0;

    this.state.progress = {
      sessionId: this.state.session?.id || '',
      fileName: file.name,
      fileSize: file.size,
      uploadedBytes: this.uploadedBytes,
      totalChunks,
      completedChunks,
      currentChunk: completedChunks,
      percentComplete: (this.uploadedBytes / file.size) * 100,
      bytesPerSecond,
      estimatedTimeRemaining,
    };

    this.options.onProgress(this.state.progress);
  }

  /**
   * Pause the upload
   */
  pause(): void {
    this.state.isPaused = true;
  }

  /**
   * Resume the upload
   */
  resume(): void {
    this.state.isPaused = false;
  }

  /**
   * Cancel the upload
   */
  cancel(): void {
    this.state.isCancelled = true;
    this.abortController?.abort();
  }
}

// ============================================================================
// Convenience Functions
// ============================================================================

/**
 * Upload a file using chunked upload with default options
 */
export async function chunkedUpload(
  file: File,
  options?: ChunkedUploadOptions
): Promise<IUploadResult> {
  const uploader = new ChunkedUploader(options);
  return uploader.upload(file);
}
