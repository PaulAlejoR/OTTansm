/**
 * Storage React Query Hooks
 * Custom hooks for storage management using React Query
 */

import { useMutation, useQuery, useQueryClient, UseQueryOptions } from '@tanstack/react-query';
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

import {
  uploadFile,
  uploadMultipleFiles,
  generateSignedUploadUrl,
  uploadToSignedUrl,
  getStorageFiles,
  getMyFiles,
  getStorageFileById,
  updateStorageFile,
  updateFileStatus,
  deleteStorageFile,
  deleteStorageFilePermanent,
  downloadFile,
  getFileSignedUrl,
  copyFile,
  moveFile,
  getStorageStats,
  getMyStorageStats,
  bulkDeleteFiles,
  cleanupOrphanedFiles,
  adminGetStorageFiles,
  adminGetUserStorageStats,
  adminUpdateUserQuota,
  adminGetProviderStats,
  adminRestoreFile,
  adminMigrateFile,
} from '@/services/storage/storage.api';

// ============ Query Keys ============

export const storageKeys = {
  all: ['storage'] as const,
  
  // Files
  files: (params?: StorageQueryDto) => [...storageKeys.all, 'files', params] as const,
  myFiles: (params?: Omit<StorageQueryDto, 'userId'>) => [...storageKeys.all, 'my-files', params] as const,
  fileById: (fileId: string) => [...storageKeys.all, 'file', fileId] as const,
  fileSignedUrl: (fileId: string, expiresIn?: number) => [...storageKeys.all, 'file', fileId, 'signed-url', expiresIn] as const,
  
  // Statistics
  stats: (params?: StorageStatsQueryDto) => [...storageKeys.all, 'stats', params] as const,
  myStats: () => [...storageKeys.all, 'my-stats'] as const,
  
  // Admin
  admin: {
    all: ['storage', 'admin'] as const,
    files: (params?: StorageQueryDto) => ['storage', 'admin', 'files', params] as const,
    userStats: (userId: string) => ['storage', 'admin', 'user', userId, 'stats'] as const,
    providerStats: () => ['storage', 'admin', 'providers', 'stats'] as const,
  },
};

// ============ Upload Hooks ============

/**
 * Upload a single file
 */
export function useUploadFile() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ file, options }: { file: File; options?: UploadFileDto }) =>
      uploadFile(file, options),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: storageKeys.all });
    },
  });
}

/**
 * Upload multiple files
 */
export function useUploadMultipleFiles() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ files, options }: { files: File[]; options?: BulkUploadDto }) =>
      uploadMultipleFiles(files, options),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: storageKeys.all });
    },
  });
}

/**
 * Generate signed URL for direct upload
 */
export function useGenerateSignedUploadUrl() {
  return useMutation({
    mutationFn: (data: GenerateSignedUrlDto) => generateSignedUploadUrl(data),
  });
}

/**
 * Upload to signed URL (direct upload)
 */
export function useUploadToSignedUrl() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ 
      signedUrl, 
      file, 
      fields 
    }: { 
      signedUrl: string; 
      file: File; 
      fields?: Record<string, string> 
    }) => uploadToSignedUrl(signedUrl, file, fields),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: storageKeys.all });
    },
  });
}

// ============ Query Hooks ============

/**
 * Get storage files with filters and pagination
 */
export function useStorageFiles(
  params?: StorageQueryDto,
  options?: Omit<UseQueryOptions<IPaginatedStorageFiles<IStorageFileWithRelations>, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: storageKeys.files(params),
    queryFn: () => getStorageFiles(params),
    ...options,
  });
}

/**
 * Get my files
 */
export function useMyFiles(
  params?: Omit<StorageQueryDto, 'userId'>,
  options?: Omit<UseQueryOptions<IPaginatedStorageFiles<IStorageFile>, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: storageKeys.myFiles(params),
    queryFn: () => getMyFiles(params),
    ...options,
  });
}

/**
 * Get storage file by ID
 */
export function useStorageFileById(
  fileId: string,
  options?: Omit<UseQueryOptions<IStorageFileWithRelations, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: storageKeys.fileById(fileId),
    queryFn: () => getStorageFileById(fileId),
    enabled: !!fileId,
    ...options,
  });
}

/**
 * Get signed URL for file access
 */
export function useFileSignedUrl(
  fileId: string,
  expiresIn?: number,
  options?: Omit<UseQueryOptions<ISignedUrl, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: storageKeys.fileSignedUrl(fileId, expiresIn),
    queryFn: () => getFileSignedUrl(fileId, expiresIn),
    enabled: !!fileId,
    staleTime: expiresIn ? (expiresIn - 60) * 1000 : 5 * 60 * 1000, // Refresh before expiry
    ...options,
  });
}

// ============ Mutation Hooks ============

/**
 * Update storage file metadata
 */
export function useUpdateStorageFile() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ fileId, data }: { fileId: string; data: UpdateStorageFileDto }) =>
      updateStorageFile(fileId, data),
    onSuccess: (_, { fileId }) => {
      queryClient.invalidateQueries({ queryKey: storageKeys.fileById(fileId) });
      queryClient.invalidateQueries({ queryKey: storageKeys.files() });
      queryClient.invalidateQueries({ queryKey: storageKeys.myFiles() });
    },
  });
}

/**
 * Update file status
 */
export function useUpdateFileStatus() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ fileId, data }: { fileId: string; data: UpdateFileStatusDto }) =>
      updateFileStatus(fileId, data),
    onSuccess: (_, { fileId }) => {
      queryClient.invalidateQueries({ queryKey: storageKeys.fileById(fileId) });
      queryClient.invalidateQueries({ queryKey: storageKeys.files() });
      queryClient.invalidateQueries({ queryKey: storageKeys.myFiles() });
    },
  });
}

/**
 * Delete storage file (soft delete)
 */
export function useDeleteStorageFile() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (fileId: string) => deleteStorageFile(fileId),
    onSuccess: (_, fileId) => {
      queryClient.invalidateQueries({ queryKey: storageKeys.fileById(fileId) });
      queryClient.invalidateQueries({ queryKey: storageKeys.files() });
      queryClient.invalidateQueries({ queryKey: storageKeys.myFiles() });
      queryClient.invalidateQueries({ queryKey: storageKeys.myStats() });
    },
  });
}

/**
 * Delete storage file permanently
 */
export function useDeleteStorageFilePermanent() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (fileId: string) => deleteStorageFilePermanent(fileId),
    onSuccess: (_, fileId) => {
      queryClient.removeQueries({ queryKey: storageKeys.fileById(fileId) });
      queryClient.invalidateQueries({ queryKey: storageKeys.files() });
      queryClient.invalidateQueries({ queryKey: storageKeys.myFiles() });
      queryClient.invalidateQueries({ queryKey: storageKeys.stats() });
    },
  });
}

/**
 * Download file
 */
export function useDownloadFile() {
  return useMutation({
    mutationFn: (fileId: string) => downloadFile(fileId),
  });
}

/**
 * Copy file
 */
export function useCopyFile() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ fileId, data }: { fileId: string; data: CopyFileDto }) =>
      copyFile(fileId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: storageKeys.files() });
      queryClient.invalidateQueries({ queryKey: storageKeys.myFiles() });
      queryClient.invalidateQueries({ queryKey: storageKeys.myStats() });
    },
  });
}

/**
 * Move file
 */
export function useMoveFile() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ fileId, data }: { fileId: string; data: MoveFileDto }) =>
      moveFile(fileId, data),
    onSuccess: (_, { fileId }) => {
      queryClient.invalidateQueries({ queryKey: storageKeys.fileById(fileId) });
      queryClient.invalidateQueries({ queryKey: storageKeys.files() });
      queryClient.invalidateQueries({ queryKey: storageKeys.myFiles() });
    },
  });
}

// ============ Statistics Hooks ============

/**
 * Get global storage statistics (Admin)
 */
export function useStorageStats(
  params?: StorageStatsQueryDto,
  options?: Omit<UseQueryOptions<IStorageStats, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: storageKeys.stats(params),
    queryFn: () => getStorageStats(params),
    staleTime: 60 * 1000, // 1 minute
    ...options,
  });
}

/**
 * Get my storage statistics
 */
export function useMyStorageStats(
  options?: Omit<UseQueryOptions<IUserStorageStats, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: storageKeys.myStats(),
    queryFn: getMyStorageStats,
    staleTime: 30 * 1000, // 30 seconds
    ...options,
  });
}

// ============ Bulk Operations Hooks ============

/**
 * Bulk delete files
 */
export function useBulkDeleteFiles() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: BulkDeleteDto) => bulkDeleteFiles(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: storageKeys.files() });
      queryClient.invalidateQueries({ queryKey: storageKeys.myFiles() });
      queryClient.invalidateQueries({ queryKey: storageKeys.myStats() });
    },
  });
}

/**
 * Cleanup orphaned files (Admin)
 */
export function useCleanupOrphanedFiles() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: () => cleanupOrphanedFiles(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: storageKeys.all });
    },
  });
}

// ============ Admin Hooks ============

/**
 * [Admin] Get all storage files with extended filters
 */
export function useAdminStorageFiles(
  params?: StorageQueryDto,
  options?: Omit<UseQueryOptions<IPaginatedStorageFiles<IStorageFileWithRelations>, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: storageKeys.admin.files(params),
    queryFn: () => adminGetStorageFiles(params),
    ...options,
  });
}

/**
 * [Admin] Get user storage statistics
 */
export function useAdminUserStorageStats(
  userId: string,
  options?: Omit<UseQueryOptions<IUserStorageStats, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: storageKeys.admin.userStats(userId),
    queryFn: () => adminGetUserStorageStats(userId),
    enabled: !!userId,
    ...options,
  });
}

/**
 * [Admin] Update user storage quota
 */
export function useAdminUpdateUserQuota() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ userId, quotaLimit }: { userId: string; quotaLimit: number }) =>
      adminUpdateUserQuota(userId, quotaLimit),
    onSuccess: (_, { userId }) => {
      queryClient.invalidateQueries({ queryKey: storageKeys.admin.userStats(userId) });
    },
  });
}

/**
 * [Admin] Get storage provider statistics
 */
export function useAdminProviderStats(
  options?: Omit<UseQueryOptions<{
    providers: {
      provider: string;
      totalFiles: number;
      totalSize: number;
      activeFiles: number;
    }[];
  }, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: storageKeys.admin.providerStats(),
    queryFn: adminGetProviderStats,
    staleTime: 60 * 1000,
    ...options,
  });
}

/**
 * [Admin] Restore deleted file
 */
export function useAdminRestoreFile() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (fileId: string) => adminRestoreFile(fileId),
    onSuccess: (_, fileId) => {
      queryClient.invalidateQueries({ queryKey: storageKeys.fileById(fileId) });
      queryClient.invalidateQueries({ queryKey: storageKeys.admin.files() });
    },
  });
}

/**
 * [Admin] Migrate file to different provider
 */
export function useAdminMigrateFile() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ fileId, targetProvider }: { fileId: string; targetProvider: string }) =>
      adminMigrateFile(fileId, targetProvider),
    onSuccess: (_, { fileId }) => {
      queryClient.invalidateQueries({ queryKey: storageKeys.fileById(fileId) });
      queryClient.invalidateQueries({ queryKey: storageKeys.admin.files() });
      queryClient.invalidateQueries({ queryKey: storageKeys.admin.providerStats() });
    },
  });
}

// ============ Custom Hooks ============

/**
 * Hook for handling file upload with progress
 */
export function useFileUploadWithProgress() {
  const uploadMutation = useUploadFile();
  
  const uploadWithProgress = async (
    file: File,
    options?: UploadFileDto,
    onProgress?: (progress: number) => void
  ): Promise<IStorageFile> => {
    // Note: For real progress tracking, you'd need XMLHttpRequest or a different approach
    // This is a simplified version
    onProgress?.(0);
    
    try {
      const result = await uploadMutation.mutateAsync({ file, options });
      onProgress?.(100);
      return result;
    } catch (error) {
      onProgress?.(0);
      throw error;
    }
  };

  return {
    uploadWithProgress,
    isUploading: uploadMutation.isPending,
    error: uploadMutation.error,
    reset: uploadMutation.reset,
  };
}

/**
 * Hook for drag and drop file upload
 */
export function useDragDropUpload(options?: {
  maxFiles?: number;
  maxSize?: number;
  allowedTypes?: string[];
  onSuccess?: (files: IStorageFile[]) => void;
  onError?: (error: Error) => void;
}) {
  const uploadMultiple = useUploadMultipleFiles();
  const uploadSingle = useUploadFile();
  
  const handleDrop = async (files: File[], uploadOptions?: UploadFileDto) => {
    const validFiles = files.slice(0, options?.maxFiles || 10);
    
    // Validate files
    for (const file of validFiles) {
      if (options?.maxSize && file.size > options.maxSize) {
        options?.onError?.(new Error(`File ${file.name} exceeds maximum size`));
        return;
      }
      if (options?.allowedTypes && !options.allowedTypes.includes(file.type)) {
        options?.onError?.(new Error(`File type ${file.type} not allowed`));
        return;
      }
    }
    
    try {
      if (validFiles.length === 1) {
        const result = await uploadSingle.mutateAsync({ 
          file: validFiles[0], 
          options: uploadOptions 
        });
        options?.onSuccess?.([result]);
      } else {
        const result = await uploadMultiple.mutateAsync({ 
          files: validFiles, 
          options: uploadOptions 
        });
        options?.onSuccess?.(result.successful as unknown as IStorageFile[]);
      }
    } catch (error) {
      options?.onError?.(error as Error);
    }
  };

  return {
    handleDrop,
    isUploading: uploadMultiple.isPending || uploadSingle.isPending,
    error: uploadMultiple.error || uploadSingle.error,
  };
}

// ============ Combined Export ============

export const useStorage = {
  // Upload
  useUploadFile,
  useUploadMultipleFiles,
  useGenerateSignedUploadUrl,
  useUploadToSignedUrl,
  
  // Query
  useStorageFiles,
  useMyFiles,
  useStorageFileById,
  useFileSignedUrl,
  
  // Mutations
  useUpdateStorageFile,
  useUpdateFileStatus,
  useDeleteStorageFile,
  useDeleteStorageFilePermanent,
  useDownloadFile,
  useCopyFile,
  useMoveFile,
  
  // Statistics
  useStorageStats,
  useMyStorageStats,
  
  // Bulk
  useBulkDeleteFiles,
  useCleanupOrphanedFiles,
  
  // Admin
  useAdminStorageFiles,
  useAdminUserStorageStats,
  useAdminUpdateUserQuota,
  useAdminProviderStats,
  useAdminRestoreFile,
  useAdminMigrateFile,
  
  // Custom
  useFileUploadWithProgress,
  useDragDropUpload,
};

export default useStorage;
