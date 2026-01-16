'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  HardDrive,
  FileImage,
  FileVideo,
  FileAudio,
  FileText,
  File,
  Cloud,
  Database,
  Server,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Calendar,
} from 'lucide-react';
import { useStorageStats, useAdminProviderStats } from '@/hooks/useStorage';
import { formatFileSize } from '@/services/storage/storage.api';
import { FileType, FileStatus, StorageProvider } from '@/types/storage.types';

const fileTypeIcons: Record<FileType, React.ReactNode> = {
  [FileType.IMAGE]: <FileImage className="w-6 h-6 text-green-500" />,
  [FileType.VIDEO]: <FileVideo className="w-6 h-6 text-purple-500" />,
  [FileType.AUDIO]: <FileAudio className="w-6 h-6 text-blue-500" />,
  [FileType.DOCUMENT]: <FileText className="w-6 h-6 text-orange-500" />,
  [FileType.OTHER]: <File className="w-6 h-6 text-gray-500" />,
};

const fileTypeColors: Record<FileType, string> = {
  [FileType.IMAGE]: 'bg-green-500',
  [FileType.VIDEO]: 'bg-purple-500',
  [FileType.AUDIO]: 'bg-blue-500',
  [FileType.DOCUMENT]: 'bg-orange-500',
  [FileType.OTHER]: 'bg-gray-500',
};

const providerIcons: Record<StorageProvider, React.ReactNode> = {
  [StorageProvider.S3]: <Cloud className="w-6 h-6 text-orange-500" />,
  [StorageProvider.CLOUDINARY]: <Cloud className="w-6 h-6 text-blue-500" />,
  [StorageProvider.LOCAL]: <Server className="w-6 h-6 text-gray-500" />,
};

const statusColors: Record<FileStatus, string> = {
  [FileStatus.ACTIVE]: 'bg-green-500',
  [FileStatus.PENDING]: 'bg-yellow-500',
  [FileStatus.PROCESSING]: 'bg-blue-500',
  [FileStatus.INACTIVE]: 'bg-gray-500',
  [FileStatus.DELETED]: 'bg-red-500',
  [FileStatus.ERROR]: 'bg-red-700',
};

export default function StorageStatsPage() {
  const { data: stats, isLoading: statsLoading, error: statsError } = useStorageStats();
  const { data: providerStats, isLoading: providerLoading } = useAdminProviderStats();

  const isLoading = statsLoading || providerLoading;

  if (isLoading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[400px]">
        <RefreshCw className="w-8 h-8 text-gray-400 animate-spin" />
      </div>
    );
  }

  if (statsError || !stats) {
    return (
      <div className="p-6">
        <div className="bg-red-50 text-red-600 rounded-lg p-4">
          Error al cargar estadísticas
        </div>
      </div>
    );
  }

  // Calculate percentages for file types
  const totalSize = stats.totalSize || 1;
  const totalFiles = stats.totalFiles || 1;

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
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Estadísticas de Almacenamiento</h1>
            <p className="text-sm text-gray-500">
              Vista general del uso de almacenamiento de la plataforma
            </p>
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Archivos</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalFiles.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <HardDrive className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Espacio Total</p>
              <p className="text-3xl font-bold text-gray-900">{formatFileSize(stats.totalSize)}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Database className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Archivos Activos</p>
              <p className="text-3xl font-bold text-gray-900">
                {stats.filesByStatus.find((s) => s.status === FileStatus.ACTIVE)?.count.toLocaleString() || 0}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Archivos Eliminados</p>
              <p className="text-3xl font-bold text-gray-900">
                {stats.filesByStatus.find((s) => s.status === FileStatus.DELETED)?.count.toLocaleString() || 0}
              </p>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <TrendingDown className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Files by Type */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Archivos por Tipo</h2>
          <div className="space-y-4">
            {stats.filesByType.map((item) => {
              const percentage = (item.count / totalFiles) * 100;
              const sizePercentage = (item.size / totalSize) * 100;
              return (
                <div key={item.type} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {fileTypeIcons[item.type]}
                      <span className="font-medium text-gray-900">{item.type}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-medium text-gray-900">
                        {item.count.toLocaleString()}
                      </span>
                      <span className="text-sm text-gray-500 ml-2">
                        ({formatFileSize(item.size)})
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${fileTypeColors[item.type]}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 w-12 text-right">
                      {percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Files by Provider */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Archivos por Proveedor</h2>
          <div className="space-y-4">
            {stats.filesByProvider.map((item) => {
              const percentage = (item.count / totalFiles) * 100;
              return (
                <div key={item.provider} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {providerIcons[item.provider]}
                      <span className="font-medium text-gray-900">{item.provider}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-medium text-gray-900">
                        {item.count.toLocaleString()}
                      </span>
                      <span className="text-sm text-gray-500 ml-2">
                        ({formatFileSize(item.size)})
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${
                          item.provider === StorageProvider.S3
                            ? 'bg-orange-500'
                            : item.provider === StorageProvider.CLOUDINARY
                            ? 'bg-blue-500'
                            : 'bg-gray-500'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 w-12 text-right">
                      {percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Files by Status */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Archivos por Estado</h2>
          <div className="space-y-4">
            {stats.filesByStatus.map((item) => {
              const percentage = (item.count / totalFiles) * 100;
              return (
                <div key={item.status} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${statusColors[item.status]}`} />
                      <span className="font-medium text-gray-900">{item.status}</span>
                    </div>
                    <span className="font-medium text-gray-900">{item.count.toLocaleString()}</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={statusColors[item.status]}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 w-12 text-right">
                      {percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Provider Details */}
        {providerStats && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Detalles por Proveedor</h2>
            <div className="space-y-6">
              {providerStats.providers.map((provider) => (
                <div
                  key={provider.provider}
                  className="p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3 mb-4">
                    {providerIcons[provider.provider as StorageProvider]}
                    <span className="font-semibold text-gray-900">{provider.provider}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        {provider.totalFiles.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-500">Total</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-green-600">
                        {provider.activeFiles.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-500">Activos</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-blue-600">
                        {formatFileSize(provider.totalSize)}
                      </p>
                      <p className="text-xs text-gray-500">Espacio</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
