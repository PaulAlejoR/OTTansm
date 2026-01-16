'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Upload,
  ArrowLeft,
  X,
  FileImage,
  FileVideo,
  FileAudio,
  FileText,
  File,
  CheckCircle,
  AlertCircle,
  Cloud,
  HardDrive,
  Loader2,
} from 'lucide-react';
import {
  useUploadFile,
  useUploadMultipleFiles,
} from '@/hooks/useStorage';
import { FileType, StorageProvider, UploadFileDto } from '@/types/storage.types';
import { formatFileSize, validateFile, getFileTypeFromMime } from '@/services/storage/storage.api';

interface UploadingFile {
  id: string;
  file: File;
  progress: number;
  status: 'pending' | 'uploading' | 'success' | 'error';
  error?: string;
}

const fileTypeIcons: Record<string, React.ReactNode> = {
  IMAGE: <FileImage className="w-8 h-8 text-green-500" />,
  VIDEO: <FileVideo className="w-8 h-8 text-purple-500" />,
  AUDIO: <FileAudio className="w-8 h-8 text-blue-500" />,
  DOCUMENT: <FileText className="w-8 h-8 text-orange-500" />,
  OTHER: <File className="w-8 h-8 text-gray-500" />,
};

export default function UploadFilesPage() {
  const router = useRouter();
  const [files, setFiles] = useState<UploadingFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadOptions, setUploadOptions] = useState<UploadFileDto>({
    isPublic: true,
    storageProvider: StorageProvider.S3,
  });

  const uploadSingle = useUploadFile();
  const uploadMultiple = useUploadMultipleFiles();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFiles = Array.from(e.dataTransfer.files);
    addFiles(droppedFiles);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      addFiles(selectedFiles);
    }
  };

  const addFiles = (newFiles: File[]) => {
    const uploadingFiles: UploadingFile[] = newFiles.map((file) => ({
      id: `${file.name}-${Date.now()}-${Math.random()}`,
      file,
      progress: 0,
      status: 'pending' as const,
    }));
    setFiles((prev) => [...prev, ...uploadingFiles]);
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleUpload = async () => {
    const pendingFiles = files.filter((f) => f.status === 'pending');
    if (pendingFiles.length === 0) return;

    // Update status to uploading
    setFiles((prev) =>
      prev.map((f) =>
        f.status === 'pending' ? { ...f, status: 'uploading' as const } : f
      )
    );

    // Upload files one by one
    for (const uploadingFile of pendingFiles) {
      try {
        const validation = validateFile(uploadingFile.file, {
          maxSize: 100 * 1024 * 1024, // 100MB
        });

        if (!validation.isValid) {
          setFiles((prev) =>
            prev.map((f) =>
              f.id === uploadingFile.id
                ? { ...f, status: 'error' as const, error: validation.errors.join(', ') }
                : f
            )
          );
          continue;
        }

        await uploadSingle.mutateAsync({
          file: uploadingFile.file,
          options: {
            ...uploadOptions,
            fileType: getFileTypeFromMime(uploadingFile.file.type) as FileType,
          },
        });

        setFiles((prev) =>
          prev.map((f) =>
            f.id === uploadingFile.id
              ? { ...f, status: 'success' as const, progress: 100 }
              : f
          )
        );
      } catch (error) {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === uploadingFile.id
              ? { ...f, status: 'error' as const, error: (error as Error).message }
              : f
          )
        );
      }
    }
  };

  const uploadedCount = files.filter((f) => f.status === 'success').length;
  const errorCount = files.filter((f) => f.status === 'error').length;
  const pendingCount = files.filter((f) => f.status === 'pending').length;
  const isUploading = files.some((f) => f.status === 'uploading');

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/admin/almacenamiento"
          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Subir Archivos</h1>
          <p className="text-sm text-gray-500">
            Arrastra archivos o selecciónalos para subirlos
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Options */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Opciones de subida</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Proveedor de almacenamiento
                </label>
                <select
                  value={uploadOptions.storageProvider}
                  onChange={(e) =>
                    setUploadOptions((prev) => ({
                      ...prev,
                      storageProvider: e.target.value as StorageProvider,
                    }))
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value={StorageProvider.S3}>AWS S3</option>
                  <option value={StorageProvider.CLOUDINARY}>Cloudinary</option>
                  <option value={StorageProvider.LOCAL}>Local</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Carpeta destino
                </label>
                <input
                  type="text"
                  value={uploadOptions.folder || ''}
                  onChange={(e) =>
                    setUploadOptions((prev) => ({ ...prev, folder: e.target.value }))
                  }
                  placeholder="uploads/images"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Categoría
                </label>
                <input
                  type="text"
                  value={uploadOptions.category || ''}
                  onChange={(e) =>
                    setUploadOptions((prev) => ({ ...prev, category: e.target.value }))
                  }
                  placeholder="thumbnails, banners, etc."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isPublic"
                  checked={uploadOptions.isPublic}
                  onChange={(e) =>
                    setUploadOptions((prev) => ({ ...prev, isPublic: e.target.checked }))
                  }
                  className="rounded"
                />
                <label htmlFor="isPublic" className="text-sm text-gray-700">
                  Acceso público
                </label>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Resumen</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Total archivos</span>
                <span className="font-medium">{files.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Pendientes</span>
                <span className="font-medium text-yellow-600">{pendingCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Subidos</span>
                <span className="font-medium text-green-600">{uploadedCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Errores</span>
                <span className="font-medium text-red-600">{errorCount}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Drop Zone and File List */}
        <div className="lg:col-span-2 space-y-6">
          {/* Drop Zone */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
              isDragging
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 bg-white hover:border-gray-400'
            }`}
          >
            <input
              type="file"
              id="file-input"
              multiple
              onChange={handleFileSelect}
              className="hidden"
            />
            <Cloud className={`w-16 h-16 mx-auto mb-4 ${isDragging ? 'text-blue-500' : 'text-gray-400'}`} />
            <p className="text-lg font-medium text-gray-700 mb-2">
              {isDragging ? 'Suelta los archivos aquí' : 'Arrastra archivos aquí'}
            </p>
            <p className="text-gray-500 mb-4">o</p>
            <label
              htmlFor="file-input"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
            >
              <Upload className="w-5 h-5" />
              Seleccionar archivos
            </label>
            <p className="mt-4 text-sm text-gray-500">
              Máximo 100MB por archivo. Soporta imágenes, videos, audio y documentos.
            </p>
          </div>

          {/* File List */}
          {files.length > 0 && (
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
                <h3 className="font-medium text-gray-900">
                  Archivos ({files.length})
                </h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setFiles([])}
                    className="text-sm text-gray-500 hover:text-gray-700"
                  >
                    Limpiar todo
                  </button>
                  <button
                    onClick={handleUpload}
                    disabled={pendingCount === 0 || isUploading}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isUploading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Subiendo...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        Subir ({pendingCount})
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="divide-y divide-gray-200 max-h-[400px] overflow-y-auto">
                {files.map((uploadingFile) => (
                  <div
                    key={uploadingFile.id}
                    className="px-4 py-3 flex items-center gap-4"
                  >
                    {fileTypeIcons[getFileTypeFromMime(uploadingFile.file.type)]}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">
                        {uploadingFile.file.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formatFileSize(uploadingFile.file.size)} • {uploadingFile.file.type}
                      </p>
                      {uploadingFile.error && (
                        <p className="text-sm text-red-500 mt-1">{uploadingFile.error}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      {uploadingFile.status === 'pending' && (
                        <span className="text-sm text-gray-500">Pendiente</span>
                      )}
                      {uploadingFile.status === 'uploading' && (
                        <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
                      )}
                      {uploadingFile.status === 'success' && (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      )}
                      {uploadingFile.status === 'error' && (
                        <AlertCircle className="w-5 h-5 text-red-500" />
                      )}
                      {uploadingFile.status !== 'uploading' && (
                        <button
                          onClick={() => removeFile(uploadingFile.id)}
                          className="p-1 text-gray-400 hover:text-red-500"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
