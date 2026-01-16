/**
 * Resumable Upload Implementation
 * 
 * Extends chunked upload with persistence and resumability.
 * Stores upload state in localStorage to allow resuming uploads after page refresh or network issues.
 */

import {
  IUploadSession,
  IUploadProgress,
  IUploadResult,
  createUploadSession,
  uploadChunk,
  completeUpload,
  getUploadSession,
  getUploadProgress,
} from './upload.api';

// ============================================================================
// Types
// ============================================================================

export interface ResumableUploadOptions {
  chunkSize?: number;
  maxConcurrentChunks?: number;
  retryAttempts?: number;
  retryDelay?: number;
  storageKey?: string;
  onProgress?: (progress: ResumableUploadProgress) => void;
  onChunkComplete?: (chunkIndex: number, totalChunks: number) => void;
  onError?: (error: Error) => void;
  onComplete?: (result: IUploadResult) => void;
  onResume?: (session: IUploadSession) => void;
}

export interface ResumableUploadProgress {
  sessionId: string;
  fileName: string;
  fileSize: number;
  uploadedBytes: number;
  totalChunks: number;
  completedChunks: number[];
  percentComplete: number;
  bytesPerSecond: number;
  estimatedTimeRemaining: number;
  isResumed: boolean;
}

export interface StoredUploadState {
  sessionId: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  chunkSize: number;
  totalChunks: number;
  completedChunks: number[];
  createdAt: string;
  lastUpdated: string;
}

export interface ResumableUploadState {
  session: IUploadSession | null;
  storedState: StoredUploadState | null;
  isUploading: boolean;
  isPaused: boolean;
  isCancelled: boolean;
  isResumed: boolean;
  error: Error | null;
  progress: ResumableUploadProgress | null;
}

// ============================================================================
// Default Configuration
// ============================================================================

const DEFAULT_OPTIONS: Required<ResumableUploadOptions> = {
  chunkSize: 5 * 1024 * 1024, // 5MB
  maxConcurrentChunks: 3,
  retryAttempts: 3,
  retryDelay: 1000,
  storageKey: 'resumable-uploads',
  onProgress: () => {},
  onChunkComplete: () => {},
  onError: () => {},
  onComplete: () => {},
  onResume: () => {},
};

const STORAGE_EXPIRY_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

// ============================================================================
// ResumableUploader Class
// ============================================================================

export class ResumableUploader {
  private options: Required<ResumableUploadOptions>;
  private state: ResumableUploadState;
  private abortController: AbortController | null = null;
  private startTime: number = 0;
  private uploadedBytes: number = 0;

  constructor(options: ResumableUploadOptions = {}) {
    this.options = { ...DEFAULT_OPTIONS, ...options };
    this.state = {
      session: null,
      storedState: null,
      isUploading: false,
      isPaused: false,
      isCancelled: false,
      isResumed: false,
      error: null,
      progress: null,
    };
  }

  /**
   * Get current upload state
   */
  getState(): ResumableUploadState {
    return { ...this.state };
  }

  /**
   * Check if there's a resumable upload for the given file
   */
  hasResumableUpload(fileName: string, fileSize: number): boolean {
    const storedState = this.loadState(fileName, fileSize);
    return storedState !== null;
  }

  /**
   * Get stored state for a file
   */
  getStoredState(fileName: string, fileSize: number): StoredUploadState | null {
    return this.loadState(fileName, fileSize);
  }

  /**
   * Upload a file with resumability support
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

    try {
      // Check for existing upload state
      let storedState = this.loadState(file.name, file.size);
      let session: IUploadSession;
      let completedChunks: number[] = [];

      if (storedState) {
        // Try to resume existing session
        try {
          session = await getUploadSession(storedState.sessionId);
          completedChunks = storedState.completedChunks;
          this.state.isResumed = true;
          this.uploadedBytes = completedChunks.length * storedState.chunkSize;
          this.options.onResume(session);
        } catch {
          // Session expired or invalid, start fresh
          storedState = null;
          session = await this.createNewSession(file, metadata);
        }
      } else {
        session = await this.createNewSession(file, metadata);
      }

      this.state.session = session;

      // Calculate chunks
      const totalChunks = Math.ceil(file.size / this.options.chunkSize);
      const pendingChunks: number[] = [];

      for (let i = 0; i < totalChunks; i++) {
        if (!completedChunks.includes(i)) {
          pendingChunks.push(i);
        }
      }

      // Upload pending chunks
      for (const chunkIndex of pendingChunks) {
        if (this.state.isCancelled) {
          throw new Error('Upload cancelled');
        }

        while (this.state.isPaused) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }

        const start = chunkIndex * this.options.chunkSize;
        const end = Math.min((chunkIndex + 1) * this.options.chunkSize, file.size);
        const chunkData = file.slice(start, end);

        await this.uploadChunkWithRetry(session.id, chunkIndex, chunkData);

        completedChunks.push(chunkIndex);
        this.uploadedBytes += chunkData.size;
        this.saveState(file, session.id, completedChunks);
        this.updateProgress(file, totalChunks, completedChunks);
        this.options.onChunkComplete(chunkIndex, totalChunks);
      }

      // Complete upload
      const result = await completeUpload({ sessionId: session.id });
      this.clearState(file.name, file.size);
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
   * Create a new upload session
   */
  private async createNewSession(
    file: File,
    metadata?: Record<string, unknown>
  ): Promise<IUploadSession> {
    return createUploadSession({
      fileName: file.name,
      fileSize: file.size,
      mimeType: file.type || 'application/octet-stream',
      chunkSize: this.options.chunkSize,
      metadata,
    });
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
  private updateProgress(
    file: File,
    totalChunks: number,
    completedChunks: number[]
  ): void {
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
      percentComplete: (this.uploadedBytes / file.size) * 100,
      bytesPerSecond,
      estimatedTimeRemaining,
      isResumed: this.state.isResumed,
    };

    this.options.onProgress(this.state.progress);
  }

  /**
   * Generate storage key for a file
   */
  private getStorageKey(fileName: string, fileSize: number): string {
    return `${this.options.storageKey}:${fileName}:${fileSize}`;
  }

  /**
   * Load stored state from localStorage
   */
  private loadState(fileName: string, fileSize: number): StoredUploadState | null {
    if (typeof window === 'undefined') return null;

    try {
      const key = this.getStorageKey(fileName, fileSize);
      const stored = localStorage.getItem(key);
      if (!stored) return null;

      const state: StoredUploadState = JSON.parse(stored);
      
      // Check if expired
      const lastUpdated = new Date(state.lastUpdated).getTime();
      if (Date.now() - lastUpdated > STORAGE_EXPIRY_MS) {
        localStorage.removeItem(key);
        return null;
      }

      return state;
    } catch {
      return null;
    }
  }

  /**
   * Save state to localStorage
   */
  private saveState(file: File, sessionId: string, completedChunks: number[]): void {
    if (typeof window === 'undefined') return;

    try {
      const key = this.getStorageKey(file.name, file.size);
      const state: StoredUploadState = {
        sessionId,
        fileName: file.name,
        fileSize: file.size,
        mimeType: file.type || 'application/octet-stream',
        chunkSize: this.options.chunkSize,
        totalChunks: Math.ceil(file.size / this.options.chunkSize),
        completedChunks,
        createdAt: this.state.storedState?.createdAt || new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
      };
      localStorage.setItem(key, JSON.stringify(state));
      this.state.storedState = state;
    } catch {
      // Ignore storage errors
    }
  }

  /**
   * Clear stored state
   */
  private clearState(fileName: string, fileSize: number): void {
    if (typeof window === 'undefined') return;

    try {
      const key = this.getStorageKey(fileName, fileSize);
      localStorage.removeItem(key);
    } catch {
      // Ignore storage errors
    }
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

  /**
   * Clear stored upload for a file
   */
  clearStoredUpload(fileName: string, fileSize: number): void {
    this.clearState(fileName, fileSize);
  }
}

// ============================================================================
// Convenience Functions
// ============================================================================

/**
 * Upload a file with resumability support using default options
 */
export async function resumableUpload(
  file: File,
  options?: ResumableUploadOptions
): Promise<IUploadResult> {
  const uploader = new ResumableUploader(options);
  return uploader.upload(file);
}

/**
 * Check if there's a resumable upload for the given file
 */
export function hasResumableUpload(fileName: string, fileSize: number): boolean {
  const uploader = new ResumableUploader();
  return uploader.hasResumableUpload(fileName, fileSize);
}

/**
 * Get all stored resumable uploads
 */
export function getAllStoredUploads(): StoredUploadState[] {
  if (typeof window === 'undefined') return [];

  const uploads: StoredUploadState[] = [];
  const prefix = DEFAULT_OPTIONS.storageKey + ':';

  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(prefix)) {
        const stored = localStorage.getItem(key);
        if (stored) {
          uploads.push(JSON.parse(stored));
        }
      }
    }
  } catch {
    // Ignore storage errors
  }

  return uploads;
}

/**
 * Clear all stored resumable uploads
 */
export function clearAllStoredUploads(): void {
  if (typeof window === 'undefined') return;

  const prefix = DEFAULT_OPTIONS.storageKey + ':';

  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(prefix)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key));
  } catch {
    // Ignore storage errors
  }
}
