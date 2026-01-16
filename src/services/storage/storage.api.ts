/**
 * Storage API Service
 * Handles all storage-related API calls including:
 * - File upload (single and multiple)
 * - Signed URL generation for direct uploads
 * - File management (CRUD, copy, move)
 * - Statistics and quota management
 * - Admin operations
 */

import {
  // Types
  IStorageFile,
  IStorageFileWithRelations,
  ISignedUrl,
  IStorageStats,
  IUserStorageStats,
  IPaginatedStorageFiles,
  IMultipleUploadResponse,
  ISignedUrlUploadResponse,
  ICopyMoveResponse,
  IBulkDeleteResponse,
  ICleanupResponse,
  // DTOs
  UploadFileDto,
  BulkUploadDto,
  GenerateSignedUrlDto,
  UpdateStorageFileDto,
  UpdateFileStatusDto,
  MoveFileDto,
  CopyFileDto,
  BulkDeleteDto,
  StorageQueryDto,
  StorageStatsQueryDto,
} from '@/types/storage.types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

// ============ Helpers ============

const getAuthHeaders = (): HeadersInit => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const getAuthHeadersJson = (): HeadersInit => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Error desconocido' }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }
  return response.json();
};

const buildQueryString = (params: Record<string, unknown>): string => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.append(key, String(value));
    }
  });
  return query.toString();
};

// ============ Upload Endpoints ============

/**
 * Upload a single file
 */
export async function uploadFile(
  file: File,
  options?: UploadFileDto
): Promise<IStorageFile> {
  const formData = new FormData();
  formData.append('file', file);
  
  if (options) {
    Object.entries(options).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (typeof value === 'object') {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, String(value));
        }
      }
    });
  }

  const response = await fetch(`${API_BASE_URL}/storage/upload`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: formData,
  });
  return handleResponse<IStorageFile>(response);
}

/**
 * Upload multiple files (max 10)
 */
export async function uploadMultipleFiles(
  files: File[],
  options?: BulkUploadDto
): Promise<IMultipleUploadResponse> {
  const formData = new FormData();
  
  files.forEach((file) => {
    formData.append('files', file);
  });
  
  if (options) {
    Object.entries(options).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, String(value));
      }
    });
  }

  const response = await fetch(`${API_BASE_URL}/storage/upload/multiple`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: formData,
  });
  return handleResponse<IMultipleUploadResponse>(response);
}

/**
 * Generate signed URL for direct upload
 */
export async function generateSignedUploadUrl(
  data: GenerateSignedUrlDto
): Promise<ISignedUrlUploadResponse> {
  const response = await fetch(`${API_BASE_URL}/storage/upload/signed-url`, {
    method: 'POST',
    headers: getAuthHeadersJson(),
    body: JSON.stringify(data),
  });
  return handleResponse<ISignedUrlUploadResponse>(response);
}

/**
 * Upload file directly to signed URL (client-side)
 */
export async function uploadToSignedUrl(
  signedUrl: string,
  file: File,
  fields?: Record<string, string>
): Promise<void> {
  if (fields) {
    // POST upload (S3 presigned POST)
    const formData = new FormData();
    Object.entries(fields).forEach(([key, value]) => {
      formData.append(key, value);
    });
    formData.append('file', file);
    
    const response = await fetch(signedUrl, {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error('Failed to upload file to signed URL');
    }
  } else {
    // PUT upload (S3 presigned PUT)
    const response = await fetch(signedUrl, {
      method: 'PUT',
      body: file,
      headers: {
        'Content-Type': file.type,
      },
    });
    
    if (!response.ok) {
      throw new Error('Failed to upload file to signed URL');
    }
  }
}

// ============ CRUD Endpoints ============

/**
 * List storage files with filters and pagination
 */
export async function getStorageFiles(
  params?: StorageQueryDto
): Promise<IPaginatedStorageFiles<IStorageFileWithRelations>> {
  const query = params ? buildQueryString(params) : '';
  const response = await fetch(`${API_BASE_URL}/storage?${query}`, {
    method: 'GET',
    headers: getAuthHeadersJson(),
  });
  return handleResponse<IPaginatedStorageFiles<IStorageFileWithRelations>>(response);
}

/**
 * Get my files
 */
export async function getMyFiles(
  params?: Omit<StorageQueryDto, 'userId'>
): Promise<IPaginatedStorageFiles<IStorageFile>> {
  const query = params ? buildQueryString(params) : '';
  const response = await fetch(`${API_BASE_URL}/storage/my-files?${query}`, {
    method: 'GET',
    headers: getAuthHeadersJson(),
  });
  return handleResponse<IPaginatedStorageFiles<IStorageFile>>(response);
}

/**
 * Get storage file by ID
 */
export async function getStorageFileById(
  fileId: string
): Promise<IStorageFileWithRelations> {
  const response = await fetch(`${API_BASE_URL}/storage/${fileId}`, {
    method: 'GET',
    headers: getAuthHeadersJson(),
  });
  return handleResponse<IStorageFileWithRelations>(response);
}

/**
 * Update storage file metadata
 */
export async function updateStorageFile(
  fileId: string,
  data: UpdateStorageFileDto
): Promise<IStorageFile> {
  const response = await fetch(`${API_BASE_URL}/storage/${fileId}`, {
    method: 'PUT',
    headers: getAuthHeadersJson(),
    body: JSON.stringify(data),
  });
  return handleResponse<IStorageFile>(response);
}

/**
 * Update file status
 */
export async function updateFileStatus(
  fileId: string,
  data: UpdateFileStatusDto
): Promise<IStorageFile> {
  const response = await fetch(`${API_BASE_URL}/storage/${fileId}/status`, {
    method: 'PUT',
    headers: getAuthHeadersJson(),
    body: JSON.stringify(data),
  });
  return handleResponse<IStorageFile>(response);
}

/**
 * Delete storage file (soft delete)
 */
export async function deleteStorageFile(fileId: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/storage/${fileId}`, {
    method: 'DELETE',
    headers: getAuthHeadersJson(),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Error al eliminar archivo' }));
    throw new Error(error.message);
  }
}

/**
 * Delete storage file permanently (Admin only)
 */
export async function deleteStorageFilePermanent(fileId: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/storage/${fileId}/permanent`, {
    method: 'DELETE',
    headers: getAuthHeadersJson(),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Error al eliminar archivo' }));
    throw new Error(error.message);
  }
}

// ============ Download & Access Endpoints ============

/**
 * Download file
 */
export async function downloadFile(fileId: string): Promise<Blob> {
  const response = await fetch(`${API_BASE_URL}/storage/${fileId}/download`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    throw new Error('Error al descargar archivo');
  }
  return response.blob();
}

/**
 * Get signed URL for file access
 */
export async function getFileSignedUrl(
  fileId: string,
  expiresIn?: number
): Promise<ISignedUrl> {
  const query = expiresIn ? `?expiresIn=${expiresIn}` : '';
  const response = await fetch(`${API_BASE_URL}/storage/${fileId}/signed-url${query}`, {
    method: 'GET',
    headers: getAuthHeadersJson(),
  });
  return handleResponse<ISignedUrl>(response);
}

// ============ File Operations Endpoints ============

/**
 * Copy file
 */
export async function copyFile(
  fileId: string,
  data: CopyFileDto
): Promise<ICopyMoveResponse> {
  const response = await fetch(`${API_BASE_URL}/storage/${fileId}/copy`, {
    method: 'POST',
    headers: getAuthHeadersJson(),
    body: JSON.stringify(data),
  });
  return handleResponse<ICopyMoveResponse>(response);
}

/**
 * Move file
 */
export async function moveFile(
  fileId: string,
  data: MoveFileDto
): Promise<ICopyMoveResponse> {
  const response = await fetch(`${API_BASE_URL}/storage/${fileId}/move`, {
    method: 'POST',
    headers: getAuthHeadersJson(),
    body: JSON.stringify(data),
  });
  return handleResponse<ICopyMoveResponse>(response);
}

// ============ Statistics Endpoints ============

/**
 * Get global storage statistics (Admin)
 */
export async function getStorageStats(
  params?: StorageStatsQueryDto
): Promise<IStorageStats> {
  const query = params ? buildQueryString(params) : '';
  const response = await fetch(`${API_BASE_URL}/storage/stats?${query}`, {
    method: 'GET',
    headers: getAuthHeadersJson(),
  });
  return handleResponse<IStorageStats>(response);
}

/**
 * Get my storage statistics
 */
export async function getMyStorageStats(): Promise<IUserStorageStats> {
  const response = await fetch(`${API_BASE_URL}/storage/my-stats`, {
    method: 'GET',
    headers: getAuthHeadersJson(),
  });
  return handleResponse<IUserStorageStats>(response);
}

// ============ Bulk Operations Endpoints ============

/**
 * Bulk delete files
 */
export async function bulkDeleteFiles(
  data: BulkDeleteDto
): Promise<IBulkDeleteResponse> {
  const response = await fetch(`${API_BASE_URL}/storage/bulk`, {
    method: 'DELETE',
    headers: getAuthHeadersJson(),
    body: JSON.stringify(data),
  });
  return handleResponse<IBulkDeleteResponse>(response);
}

/**
 * Cleanup orphaned files (Admin)
 */
export async function cleanupOrphanedFiles(): Promise<ICleanupResponse> {
  const response = await fetch(`${API_BASE_URL}/storage/cleanup`, {
    method: 'POST',
    headers: getAuthHeadersJson(),
  });
  return handleResponse<ICleanupResponse>(response);
}

// ============ Admin Endpoints ============

/**
 * [Admin] Get all storage files with extended filters
 */
export async function adminGetStorageFiles(
  params?: StorageQueryDto
): Promise<IPaginatedStorageFiles<IStorageFileWithRelations>> {
  const query = params ? buildQueryString({ ...params, includeDeleted: true, includeUser: true }) : '';
  const response = await fetch(`${API_BASE_URL}/admin/storage?${query}`, {
    method: 'GET',
    headers: getAuthHeadersJson(),
  });
  return handleResponse<IPaginatedStorageFiles<IStorageFileWithRelations>>(response);
}

/**
 * [Admin] Get user storage quota
 */
export async function adminGetUserStorageStats(
  userId: string
): Promise<IUserStorageStats> {
  const response = await fetch(`${API_BASE_URL}/admin/storage/users/${userId}/stats`, {
    method: 'GET',
    headers: getAuthHeadersJson(),
  });
  return handleResponse<IUserStorageStats>(response);
}

/**
 * [Admin] Update user storage quota
 */
export async function adminUpdateUserQuota(
  userId: string,
  quotaLimit: number
): Promise<IUserStorageStats> {
  const response = await fetch(`${API_BASE_URL}/admin/storage/users/${userId}/quota`, {
    method: 'PATCH',
    headers: getAuthHeadersJson(),
    body: JSON.stringify({ quotaLimit }),
  });
  return handleResponse<IUserStorageStats>(response);
}

/**
 * [Admin] Get storage usage by provider
 */
export async function adminGetProviderStats(): Promise<{
  providers: {
    provider: string;
    totalFiles: number;
    totalSize: number;
    activeFiles: number;
  }[];
}> {
  const response = await fetch(`${API_BASE_URL}/admin/storage/providers/stats`, {
    method: 'GET',
    headers: getAuthHeadersJson(),
  });
  return handleResponse(response);
}

/**
 * [Admin] Restore deleted file
 */
export async function adminRestoreFile(fileId: string): Promise<IStorageFile> {
  const response = await fetch(`${API_BASE_URL}/admin/storage/${fileId}/restore`, {
    method: 'POST',
    headers: getAuthHeadersJson(),
  });
  return handleResponse<IStorageFile>(response);
}

/**
 * [Admin] Migrate file to different provider
 */
export async function adminMigrateFile(
  fileId: string,
  targetProvider: string
): Promise<IStorageFile> {
  const response = await fetch(`${API_BASE_URL}/admin/storage/${fileId}/migrate`, {
    method: 'POST',
    headers: getAuthHeadersJson(),
    body: JSON.stringify({ targetProvider }),
  });
  return handleResponse<IStorageFile>(response);
}

// ============ Utility Functions ============

/**
 * Get file extension from filename
 */
export function getFileExtension(filename: string): string {
  const parts = filename.split('.');
  return parts.length > 1 ? parts.pop()?.toLowerCase() || '' : '';
}

/**
 * Get file type from MIME type
 */
export function getFileTypeFromMime(mimeType: string): string {
  if (mimeType.startsWith('image/')) return 'IMAGE';
  if (mimeType.startsWith('video/')) return 'VIDEO';
  if (mimeType.startsWith('audio/')) return 'AUDIO';
  if (mimeType.includes('pdf') || mimeType.includes('document') || mimeType.includes('text/')) return 'DOCUMENT';
  return 'OTHER';
}

/**
 * Format file size for display
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

/**
 * Validate file before upload
 */
export function validateFile(
  file: File,
  options?: {
    maxSize?: number;
    allowedTypes?: string[];
    allowedExtensions?: string[];
  }
): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (options?.maxSize && file.size > options.maxSize) {
    errors.push(`El archivo excede el tamaño máximo permitido (${formatFileSize(options.maxSize)})`);
  }

  if (options?.allowedTypes && !options.allowedTypes.includes(file.type)) {
    errors.push(`Tipo de archivo no permitido: ${file.type}`);
  }

  if (options?.allowedExtensions) {
    const ext = getFileExtension(file.name);
    if (!options.allowedExtensions.includes(ext)) {
      errors.push(`Extensión de archivo no permitida: .${ext}`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

// ============ Export all functions ============

export const storageApi = {
  // Upload
  uploadFile,
  uploadMultipleFiles,
  generateSignedUploadUrl,
  uploadToSignedUrl,

  // CRUD
  getStorageFiles,
  getMyFiles,
  getStorageFileById,
  updateStorageFile,
  updateFileStatus,
  deleteStorageFile,
  deleteStorageFilePermanent,

  // Download & Access
  downloadFile,
  getFileSignedUrl,

  // File Operations
  copyFile,
  moveFile,

  // Statistics
  getStorageStats,
  getMyStorageStats,

  // Bulk Operations
  bulkDeleteFiles,
  cleanupOrphanedFiles,

  // Admin
  adminGetStorageFiles,
  adminGetUserStorageStats,
  adminUpdateUserQuota,
  adminGetProviderStats,
  adminRestoreFile,
  adminMigrateFile,

  // Utilities
  getFileExtension,
  getFileTypeFromMime,
  formatFileSize,
  validateFile,
};

export default storageApi;
