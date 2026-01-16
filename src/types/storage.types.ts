/**
 * Storage Types
 * Types for file storage management with multiple providers (S3, Cloudinary, Local)
 */

// ============ ENUMS ============

/**
 * Storage providers available
 */
export enum StorageProvider {
  S3 = 'S3',
  CLOUDINARY = 'CLOUDINARY',
  LOCAL = 'LOCAL',
}

/**
 * File types
 */
export enum FileType {
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  AUDIO = 'AUDIO',
  DOCUMENT = 'DOCUMENT',
  OTHER = 'OTHER',
}

/**
 * File status
 */
export enum FileStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  DELETED = 'DELETED',
  ERROR = 'ERROR',
}

/**
 * Image fit options for resizing
 */
export enum ImageFit {
  COVER = 'cover',
  CONTAIN = 'contain',
  FILL = 'fill',
  INSIDE = 'inside',
  OUTSIDE = 'outside',
}

/**
 * Image format options
 */
export enum ImageFormat {
  JPEG = 'jpeg',
  PNG = 'png',
  WEBP = 'webp',
  AVIF = 'avif',
}

// ============ INTERFACES - Storage File ============

/**
 * Storage file
 */
export interface IStorageFile {
  id: string;
  userId?: string | null;
  filename: string;
  originalFilename: string;
  mimeType: string;
  fileSize: number; // bigint serialized as number for JSON
  storageProvider: StorageProvider;
  storagePath: string;
  storageUrl: string;
  storageBucket?: string | null;
  fileType: FileType;
  category?: string | null;
  relatedType?: string | null;
  relatedId?: string | null;
  metadata: Record<string, unknown>;
  fileHash?: string | null;
  status: FileStatus;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

/**
 * Storage file with user relation
 */
export interface IStorageFileWithRelations extends IStorageFile {
  user?: {
    id: string;
    username: string;
    email: string;
    avatarUrl?: string | null;
  } | null;
}

// ============ INTERFACES - Upload ============

/**
 * Upload options
 */
export interface IUploadOptions {
  filename?: string;
  mimeType?: string;
  folder?: string;
  isPublic?: boolean;
  metadata?: Record<string, unknown>;
  maxSize?: number;
  allowedMimeTypes?: string[];
}

/**
 * Upload result
 */
export interface IUploadResult {
  filename: string;
  originalFilename: string;
  mimeType: string;
  fileSize: number;
  storagePath: string;
  storageUrl: string;
  storageBucket?: string;
  fileHash?: string;
  metadata?: Record<string, unknown>;
}

/**
 * Multiple upload result
 */
export interface IMultipleUploadResult {
  successful: IUploadResult[];
  failed: {
    filename: string;
    error: string;
  }[];
}

// ============ INTERFACES - Signed URL ============

/**
 * Signed URL response
 */
export interface ISignedUrl {
  url: string;
  expiresAt: string;
  fields?: Record<string, string>; // For POST uploads
}

/**
 * Signed URL options
 */
export interface ISignedUrlOptions {
  expiresIn?: number; // Seconds
  contentType?: string;
  contentDisposition?: string;
  metadata?: Record<string, string>;
}

// ============ INTERFACES - Validation ============

/**
 * File validation result
 */
export interface IFileValidationResult {
  isValid: boolean;
  errors: string[];
  mimeType?: string;
  fileSize?: number;
  fileHash?: string;
}

// ============ INTERFACES - Processing ============

/**
 * Image processing options
 */
export interface IImageProcessingOptions {
  resize?: {
    width?: number;
    height?: number;
    fit?: ImageFit;
  };
  format?: ImageFormat;
  quality?: number;
}

/**
 * Video processing options
 */
export interface IVideoProcessingOptions {
  transcode?: boolean;
  resolution?: string;
  bitrate?: number;
  format?: string;
}

// ============ INTERFACES - Statistics ============

/**
 * Storage statistics
 */
export interface IStorageStats {
  totalFiles: number;
  totalSize: number;
  filesByType: {
    type: FileType;
    count: number;
    size: number;
  }[];
  filesByProvider: {
    provider: StorageProvider;
    count: number;
    size: number;
  }[];
  filesByStatus: {
    status: FileStatus;
    count: number;
  }[];
}

/**
 * User storage statistics
 */
export interface IUserStorageStats {
  userId: string;
  totalFiles: number;
  totalSize: number;
  usedQuota: number;
  quotaLimit: number;
  quotaPercentage: number;
}

// ============ INTERFACES - Pagination ============

/**
 * Paginated storage files
 */
export interface IPaginatedStorageFiles<T = IStorageFile> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

// ============ DTOs - Upload ============

/**
 * DTO for uploading a file
 */
export interface UploadFileDto {
  fileType?: FileType;
  category?: string;
  folder?: string;
  relatedType?: string;
  relatedId?: string;
  isPublic?: boolean;
  metadata?: Record<string, unknown>;
  storageProvider?: StorageProvider;
}

/**
 * DTO for bulk upload
 */
export interface BulkUploadDto {
  fileType?: FileType;
  category?: string;
  folder?: string;
  relatedType?: string;
  relatedId?: string;
  isPublic?: boolean;
  storageProvider?: StorageProvider;
}

/**
 * DTO for generating signed URL for upload
 */
export interface GenerateSignedUrlDto {
  filename: string;
  mimeType: string;
  fileSize?: number;
  fileType?: FileType;
  folder?: string;
  expiresIn?: number; // 60-86400 seconds, default 3600
  relatedType?: string;
  relatedId?: string;
  storageProvider?: StorageProvider;
}

// ============ DTOs - Update ============

/**
 * DTO for updating storage file metadata
 */
export interface UpdateStorageFileDto {
  category?: string;
  relatedType?: string;
  relatedId?: string;
  metadata?: Record<string, unknown>;
}

/**
 * DTO for updating file status
 */
export interface UpdateFileStatusDto {
  status: FileStatus;
}

// ============ DTOs - File Operations ============

/**
 * DTO for moving a file
 */
export interface MoveFileDto {
  destinationPath: string;
  newFilename?: string;
}

/**
 * DTO for copying a file
 */
export interface CopyFileDto {
  destinationPath: string;
  newFilename?: string;
  relatedType?: string;
  relatedId?: string;
}

/**
 * DTO for bulk delete
 */
export interface BulkDeleteDto {
  ids: string[];
}

// ============ DTOs - Query ============

/**
 * DTO for querying storage files
 */
export interface StorageQueryDto {
  [key: string]: unknown;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  fileType?: FileType;
  status?: FileStatus;
  storageProvider?: StorageProvider;
  category?: string;
  relatedType?: string;
  relatedId?: string;
  userId?: string;
  search?: string;
  mimeType?: string;
  minSize?: number;
  maxSize?: number;
  createdAfter?: string;
  createdBefore?: string;
  includeDeleted?: boolean;
  includeUser?: boolean;
}

/**
 * DTO for storage statistics query
 */
export interface StorageStatsQueryDto {
  [key: string]: unknown;
  userId?: string;
  storageProvider?: StorageProvider;
  startDate?: string;
  endDate?: string;
  groupBy?: 'day' | 'week' | 'month';
}

// ============ RESPONSES ============

/**
 * Upload response
 */
export interface IUploadResponse extends IStorageFile {}

/**
 * Multiple upload response
 */
export interface IMultipleUploadResponse {
  successful: IStorageFile[];
  failed: {
    filename: string;
    error: string;
  }[];
}

/**
 * Signed URL upload response
 */
export interface ISignedUrlUploadResponse {
  url: string;
  expiresAt: string;
  fields?: Record<string, string>;
  fileId?: string; // Pre-created file ID for tracking
}

/**
 * Download response (metadata)
 */
export interface IDownloadResponse {
  filename: string;
  mimeType: string;
  fileSize: number;
  url: string;
}

/**
 * Copy/Move response
 */
export interface ICopyMoveResponse extends IStorageFile {}

/**
 * Bulk delete response
 */
export interface IBulkDeleteResponse {
  deleted: number;
  failed: {
    id: string;
    error: string;
  }[];
}

/**
 * Cleanup response
 */
export interface ICleanupResponse {
  deletedFiles: number;
  freedSpace: number;
  errors: string[];
}

// ============ LEGACY TYPES (for backwards compatibility) ============

export interface StorageFile extends IStorageFile {}
export interface StorageFileWithRelations extends IStorageFileWithRelations {}
export interface StorageStats extends IStorageStats {}
export interface UserStorageStats extends IUserStorageStats {}
export interface SignedUrl extends ISignedUrl {}
export interface UploadResult extends IUploadResult {}
export interface MultipleUploadResult extends IMultipleUploadResult {}
