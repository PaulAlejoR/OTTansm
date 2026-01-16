'use client';

import { use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Download,
  Trash2,
  Copy,
  ExternalLink,
  FileImage,
  FileVideo,
  FileAudio,
  FileText,
  File,
  RefreshCw,
  Edit,
  Move,
  Clock,
  User,
  HardDrive,
  Hash,
  FolderOpen,
  Link2,
} from 'lucide-react';
import {
  useStorageFileById,
  useDeleteStorageFile,
  useDownloadFile,
  useFileSignedUrl,
  useAdminRestoreFile,
} from '@/hooks/useStorage';
import { FileType, FileStatus, StorageProvider } from '@/types/storage.types';
import { formatFileSize } from '@/services/storage/storage.api';

const fileTypeIcons: Record<FileType, React.ReactNode> = {
  [FileType.IMAGE]: <FileImage className="w-12 h-12 text-green-500" />,
  [FileType.VIDEO]: <FileVideo className="w-12 h-12 text-purple-500" />,
  [FileType.AUDIO]: <FileAudio className="w-12 h-12 text-blue-500" />,
  [FileType.DOCUMENT]: <FileText className="w-12 h-12 text-orange-500" />,
  [FileType.OTHER]: <File className="w-12 h-12 text-gray-500" />,
};

const statusColors: Record<FileStatus, string> = {
  [FileStatus.ACTIVE]: 'bg-green-100 text-green-800',
  [FileStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
  [FileStatus.PROCESSING]: 'bg-blue-100 text-blue-800',
  [FileStatus.INACTIVE]: 'bg-gray-100 text-gray-800',
  [FileStatus.DELETED]: 'bg-red-100 text-red-800',
  [FileStatus.ERROR]: 'bg-red-100 text-red-800',
};

const providerColors: Record<StorageProvider, string> = {
  [StorageProvider.S3]: 'bg-orange-100 text-orange-800',
  [StorageProvider.CLOUDINARY]: 'bg-blue-100 text-blue-800',
  [StorageProvider.LOCAL]: 'bg-gray-100 text-gray-800',
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function StorageFileDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();

  const { data: file, isLoading, error } = useStorageFileById(id);
  const { data: signedUrl } = useFileSignedUrl(id, 3600);
  const deleteMutation = useDeleteStorageFile();
  const downloadMutation = useDownloadFile();
  const restoreMutation = useAdminRestoreFile();

  const handleDelete = async () => {
    if (!confirm('¿Eliminar este archivo?')) return;
    try {
      await deleteMutation.mutateAsync(id);
      router.push('/admin/almacenamiento');
    } catch (err) {
      console.error('Error deleting file:', err);
    }
  };

  const handleRestore = async () => {
    try {
      await restoreMutation.mutateAsync(id);
    } catch (err) {
      console.error('Error restoring file:', err);
    }
  };

  const handleDownload = async () => {
    try {
      const blob = await downloadMutation.mutateAsync(id);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = file?.originalFilename || 'file';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Error downloading file:', err);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  if (isLoading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[400px]">
        <RefreshCw className="w-8 h-8 text-gray-400 animate-spin" />
      </div>
    );
  }

  if (error || !file) {
    return (
      <div className="p-6">
        <div className="bg-red-50 text-red-600 rounded-lg p-4">
          Error al cargar el archivo
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/almacenamiento"
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-4">
            {fileTypeIcons[file.fileType]}
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{file.originalFilename}</h1>
              <p className="text-sm text-gray-500">{file.mimeType}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => copyToClipboard(file.storageUrl)}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Copy className="w-4 h-4" />
            Copiar URL
          </button>
          <a
            href={file.storageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <ExternalLink className="w-4 h-4" />
            Abrir
          </a>
          <button
            onClick={handleDownload}
            disabled={downloadMutation.isPending}
            className="flex items-center gap-2 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            <Download className="w-4 h-4" />
            Descargar
          </button>
          {file.status === FileStatus.DELETED ? (
            <button
              onClick={handleRestore}
              disabled={restoreMutation.isPending}
              className="flex items-center gap-2 px-4 py-2 text-green-700 bg-green-100 rounded-lg hover:bg-green-200"
            >
              <RefreshCw className="w-4 h-4" />
              Restaurar
            </button>
          ) : (
            <button
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              className="flex items-center gap-2 px-4 py-2 text-red-700 bg-red-100 rounded-lg hover:bg-red-200"
            >
              <Trash2 className="w-4 h-4" />
              Eliminar
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Preview */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <h2 className="font-semibold text-gray-900">Vista previa</h2>
            </div>
            <div className="p-4 flex items-center justify-center min-h-[400px] bg-gray-50">
              {file.fileType === FileType.IMAGE ? (
                <img
                  src={file.storageUrl}
                  alt={file.originalFilename}
                  className="max-w-full max-h-[400px] object-contain rounded-lg"
                />
              ) : file.fileType === FileType.VIDEO ? (
                <video
                  src={file.storageUrl}
                  controls
                  className="max-w-full max-h-[400px] rounded-lg"
                />
              ) : file.fileType === FileType.AUDIO ? (
                <audio src={file.storageUrl} controls className="w-full max-w-md" />
              ) : (
                <div className="text-center">
                  {fileTypeIcons[file.fileType]}
                  <p className="mt-4 text-gray-500">
                    Vista previa no disponible para este tipo de archivo
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="space-y-6">
          {/* Status */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Estado</h2>
            <div className="flex items-center gap-3">
              <span
                className={`px-3 py-1 text-sm font-medium rounded-full ${statusColors[file.status]}`}
              >
                {file.status}
              </span>
              <span
                className={`px-3 py-1 text-sm font-medium rounded-full ${providerColors[file.storageProvider]}`}
              >
                {file.storageProvider}
              </span>
            </div>
          </div>

          {/* Details */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Detalles</h2>
            <dl className="space-y-4">
              <div className="flex items-start gap-3">
                <HardDrive className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <dt className="text-sm text-gray-500">Tamaño</dt>
                  <dd className="font-medium text-gray-900">{formatFileSize(file.fileSize)}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Hash className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <dt className="text-sm text-gray-500">ID</dt>
                  <dd className="font-mono text-sm text-gray-900 break-all">{file.id}</dd>
                </div>
              </div>

              {file.fileHash && (
                <div className="flex items-start gap-3">
                  <Hash className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <dt className="text-sm text-gray-500">Hash</dt>
                    <dd className="font-mono text-sm text-gray-900 break-all">{file.fileHash}</dd>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <FolderOpen className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <dt className="text-sm text-gray-500">Ruta</dt>
                  <dd className="text-sm text-gray-900 break-all">{file.storagePath}</dd>
                </div>
              </div>

              {file.storageBucket && (
                <div className="flex items-start gap-3">
                  <HardDrive className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <dt className="text-sm text-gray-500">Bucket</dt>
                    <dd className="text-sm text-gray-900">{file.storageBucket}</dd>
                  </div>
                </div>
              )}

              {file.category && (
                <div className="flex items-start gap-3">
                  <FolderOpen className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <dt className="text-sm text-gray-500">Categoría</dt>
                    <dd className="text-sm text-gray-900">{file.category}</dd>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <dt className="text-sm text-gray-500">Usuario</dt>
                  <dd className="text-sm text-gray-900">{file.user?.username || 'Sistema'}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <dt className="text-sm text-gray-500">Creado</dt>
                  <dd className="text-sm text-gray-900">
                    {new Date(file.createdAt).toLocaleString()}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <dt className="text-sm text-gray-500">Actualizado</dt>
                  <dd className="text-sm text-gray-900">
                    {new Date(file.updatedAt).toLocaleString()}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* URL Firmada */}
          {signedUrl && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="font-semibold text-gray-900 mb-4">URL Firmada</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Link2 className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-500">
                    Expira: {new Date(signedUrl.expiresAt).toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={signedUrl.url}
                    readOnly
                    className="flex-1 px-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded-lg truncate"
                  />
                  <button
                    onClick={() => copyToClipboard(signedUrl.url)}
                    className="p-2 text-gray-400 hover:text-blue-600 border border-gray-300 rounded-lg"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Metadata */}
          {file.metadata && Object.keys(file.metadata).length > 0 && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="font-semibold text-gray-900 mb-4">Metadata</h2>
              <pre className="text-sm text-gray-700 bg-gray-50 rounded-lg p-4 overflow-auto">
                {JSON.stringify(file.metadata, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
