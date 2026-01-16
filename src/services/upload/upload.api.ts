/**
 * Upload API Service
 * Handles all upload-related API calls including:
 * - Upload session creation and management
 * - Chunk uploads
 * - Upload completion and progress tracking
 */

// ============================================================================
// Types
// ============================================================================

export interface IUploadSession {
  id: string;
  fileId: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  chunkSize: number;
  totalChunks: number;
  uploadedChunks: number;
  status: UploadStatus;
  expiresAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface IUploadChunk {
  sessionId: string;
  chunkIndex: number;
  size: number;
  checksum: string;
  uploadedAt: string;
}

export interface IUploadProgress {
  sessionId: string;
  fileName: string;
  fileSize: number;
  uploadedBytes: number;
  uploadedChunks: number;
  totalChunks: number;
  percentComplete: number;
  status: UploadStatus;
  startedAt: string;
  estimatedTimeRemaining: number | null;
}

export interface IUploadResult {
  success: boolean;
  fileId: string;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  checksum: string;
  uploadedAt: string;
}

export type UploadStatus =
  | 'pending'
  | 'uploading'
  | 'paused'
  | 'completing'
  | 'completed'
  | 'failed'
  | 'cancelled'
  | 'expired';

// ============================================================================
// DTOs
// ============================================================================

export interface CreateUploadSessionDto {
  fileName: string;
  fileSize: number;
  mimeType: string;
  chunkSize?: number;
  metadata?: Record<string, unknown>;
}

export interface UploadChunkDto {
  sessionId: string;
  chunkIndex: number;
  data: Blob | ArrayBuffer;
  checksum?: string;
}

export interface CompleteUploadDto {
  sessionId: string;
  checksum?: string;
  metadata?: Record<string, unknown>;
}

// ============================================================================
// Helpers
// ============================================================================

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

const getAuthHeaders = (): HeadersInit => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const getAuthHeadersMultipart = (): HeadersInit => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Unknown error' }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }
  return response.json();
};

// ============================================================================
// API Functions
// ============================================================================

/**
 * Create a new upload session for chunked uploads
 */
export async function createUploadSession(
  data: CreateUploadSessionDto
): Promise<IUploadSession> {
  const response = await fetch(`${API_BASE_URL}/uploads/sessions`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<IUploadSession>(response);
}

/**
 * Upload a chunk to an existing session
 */
export async function uploadChunk(
  data: UploadChunkDto
): Promise<IUploadChunk> {
  const formData = new FormData();
  formData.append('chunkIndex', String(data.chunkIndex));
  formData.append('data', data.data instanceof Blob ? data.data : new Blob([data.data]));
  if (data.checksum) {
    formData.append('checksum', data.checksum);
  }

  const response = await fetch(
    `${API_BASE_URL}/uploads/sessions/${data.sessionId}/chunks`,
    {
      method: 'POST',
      headers: getAuthHeadersMultipart(),
      body: formData,
    }
  );
  return handleResponse<IUploadChunk>(response);
}

/**
 * Complete an upload session and finalize the file
 */
export async function completeUpload(
  data: CompleteUploadDto
): Promise<IUploadResult> {
  const response = await fetch(
    `${API_BASE_URL}/uploads/sessions/${data.sessionId}/complete`,
    {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        checksum: data.checksum,
        metadata: data.metadata,
      }),
    }
  );
  return handleResponse<IUploadResult>(response);
}

/**
 * Get the current progress of an upload session
 */
export async function getUploadProgress(
  sessionId: string
): Promise<IUploadProgress> {
  const response = await fetch(
    `${API_BASE_URL}/uploads/sessions/${sessionId}/progress`,
    {
      method: 'GET',
      headers: getAuthHeaders(),
    }
  );
  return handleResponse<IUploadProgress>(response);
}

/**
 * Cancel an upload session
 */
export async function cancelUpload(
  sessionId: string
): Promise<{ success: boolean; message: string }> {
  const response = await fetch(
    `${API_BASE_URL}/uploads/sessions/${sessionId}`,
    {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }
  );
  return handleResponse<{ success: boolean; message: string }>(response);
}

/**
 * Get upload session details
 */
export async function getUploadSession(
  sessionId: string
): Promise<IUploadSession> {
  const response = await fetch(
    `${API_BASE_URL}/uploads/sessions/${sessionId}`,
    {
      method: 'GET',
      headers: getAuthHeaders(),
    }
  );
  return handleResponse<IUploadSession>(response);
}

/**
 * List all active upload sessions for the current user
 */
export async function listUploadSessions(): Promise<IUploadSession[]> {
  const response = await fetch(`${API_BASE_URL}/uploads/sessions`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  return handleResponse<IUploadSession[]>(response);
}

/**
 * Pause an upload session
 */
export async function pauseUpload(
  sessionId: string
): Promise<IUploadSession> {
  const response = await fetch(
    `${API_BASE_URL}/uploads/sessions/${sessionId}/pause`,
    {
      method: 'POST',
      headers: getAuthHeaders(),
    }
  );
  return handleResponse<IUploadSession>(response);
}

/**
 * Resume a paused upload session
 */
export async function resumeUpload(
  sessionId: string
): Promise<IUploadSession> {
  const response = await fetch(
    `${API_BASE_URL}/uploads/sessions/${sessionId}/resume`,
    {
      method: 'POST',
      headers: getAuthHeaders(),
    }
  );
  return handleResponse<IUploadSession>(response);
}
