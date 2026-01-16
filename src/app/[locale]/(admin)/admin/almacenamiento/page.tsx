'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  HardDrive,
  Upload,
  Search,
  Filter,
  MoreVertical,
  Download,
  Trash2,
  Eye,
  Copy,
  FileImage,
  FileVideo,
  FileAudio,
  FileText,
  File,
  RefreshCw,
  Settings,
  BarChart3,
} from 'lucide-react';
import {
  useAdminStorageFiles,
  useDeleteStorageFile,
  useBulkDeleteFiles,
  useAdminRestoreFile,
} from '@/hooks/useStorage';
import { FileType, FileStatus, StorageProvider, StorageQueryDto } from '@/types/storage.types';
import { formatFileSize } from '@/services/storage/storage.api';

const fileTypeIcons: Record<FileType, React.ReactNode> = {
  [FileType.IMAGE]: <FileImage className="w-5 h-5 text-green-500" />,
  [FileType.VIDEO]: <FileVideo className="w-5 h-5 text-purple-500" />,
  [FileType.AUDIO]: <FileAudio className="w-5 h-5 text-blue-500" />,
  [FileType.DOCUMENT]: <FileText className="w-5 h-5 text-orange-500" />,
  [FileType.OTHER]: <File className="w-5 h-5 text-gray-500" />,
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

export default function StorageAdminPage() {
  const [filters, setFilters] = useState<StorageQueryDto>({
    page: 1,
    limit: 20,
    sortBy: 'createdAt',
    sortOrder: 'desc',
    includeDeleted: false,
    includeUser: true,
  });
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const { data, isLoading, error, refetch } = useAdminStorageFiles(filters);
  const deleteMutation = useDeleteStorageFile();
  const bulkDeleteMutation = useBulkDeleteFiles();
  const restoreMutation = useAdminRestoreFile();

  const handleFilterChange = (key: keyof StorageQueryDto, value: unknown) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
  };

  const handlePageChange = (newPage: number) => {
    setFilters((prev) => ({ ...prev, page: newPage }));
  };

  const handleSelectFile = (fileId: string) => {
    setSelectedFiles((prev) =>
      prev.includes(fileId) ? prev.filter((id) => id !== fileId) : [...prev, fileId]
    );
  };

  const handleSelectAll = () => {
    if (data?.data) {
      if (selectedFiles.length === data.data.length) {
        setSelectedFiles([]);
      } else {
        setSelectedFiles(data.data.map((f) => f.id));
      }
    }
  };

  const handleBulkDelete = async () => {
    if (selectedFiles.length === 0) return;
    if (!confirm(`¿Eliminar ${selectedFiles.length} archivos seleccionados?`)) return;

    try {
      await bulkDeleteMutation.mutateAsync({ ids: selectedFiles });
      setSelectedFiles([]);
    } catch (err) {
      console.error('Error deleting files:', err);
    }
  };

  const handleDelete = async (fileId: string) => {
    if (!confirm('¿Eliminar este archivo?')) return;
    try {
      await deleteMutation.mutateAsync(fileId);
    } catch (err) {
      console.error('Error deleting file:', err);
    }
  };

  const handleRestore = async (fileId: string) => {
    try {
      await restoreMutation.mutateAsync(fileId);
    } catch (err) {
      console.error('Error restoring file:', err);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <HardDrive className="w-8 h-8 text-blue-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Almacenamiento</h1>
            <p className="text-sm text-gray-500">
              Gestión de archivos y almacenamiento de la plataforma
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/almacenamiento/estadisticas"
            className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <BarChart3 className="w-4 h-4" />
            Estadísticas
          </Link>
          <Link
            href="/admin/almacenamiento/configuracion"
            className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Settings className="w-4 h-4" />
            Configuración
          </Link>
          <Link
            href="/admin/almacenamiento/subir"
            className="flex items-center gap-2 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            <Upload className="w-4 h-4" />
            Subir Archivos
          </Link>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar archivos..."
              value={filters.search || ''}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 border rounded-lg ${
              showFilters ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-300 text-gray-700'
            }`}
          >
            <Filter className="w-4 h-4" />
            Filtros
          </button>
          <button
            onClick={() => refetch()}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tipo de archivo
              </label>
              <select
                value={filters.fileType || ''}
                onChange={(e) => handleFilterChange('fileType', e.target.value || undefined)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="">Todos</option>
                {Object.values(FileType).map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
              <select
                value={filters.status || ''}
                onChange={(e) => handleFilterChange('status', e.target.value || undefined)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="">Todos</option>
                {Object.values(FileStatus).map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Proveedor</label>
              <select
                value={filters.storageProvider || ''}
                onChange={(e) => handleFilterChange('storageProvider', e.target.value || undefined)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="">Todos</option>
                {Object.values(StorageProvider).map((provider) => (
                  <option key={provider} value={provider}>
                    {provider}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Incluir eliminados
              </label>
              <select
                value={filters.includeDeleted ? 'true' : 'false'}
                onChange={(e) => handleFilterChange('includeDeleted', e.target.value === 'true')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="false">No</option>
                <option value="true">Sí</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Bulk Actions */}
      {selectedFiles.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center justify-between">
          <span className="text-blue-800">
            {selectedFiles.length} archivo(s) seleccionado(s)
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={handleBulkDelete}
              disabled={bulkDeleteMutation.isPending}
              className="flex items-center gap-2 px-4 py-2 text-red-700 bg-red-100 rounded-lg hover:bg-red-200"
            >
              <Trash2 className="w-4 h-4" />
              Eliminar seleccionados
            </button>
            <button
              onClick={() => setSelectedFiles([])}
              className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Files Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center">
            <RefreshCw className="w-8 h-8 mx-auto text-gray-400 animate-spin" />
            <p className="mt-2 text-gray-500">Cargando archivos...</p>
          </div>
        ) : error ? (
          <div className="p-8 text-center text-red-500">Error al cargar archivos</div>
        ) : (
          <>
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left">
                    <input
                      type="checkbox"
                      checked={
                        data?.data && selectedFiles.length === data.data.length && data.data.length > 0
                      }
                      onChange={handleSelectAll}
                      className="rounded"
                    />
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Archivo
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Tipo
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Tamaño
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Proveedor
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Estado
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Usuario
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Fecha
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {data?.data.map((file) => (
                  <tr key={file.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedFiles.includes(file.id)}
                        onChange={() => handleSelectFile(file.id)}
                        className="rounded"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {fileTypeIcons[file.fileType]}
                        <div>
                          <p className="font-medium text-gray-900 truncate max-w-[200px]">
                            {file.originalFilename}
                          </p>
                          <p className="text-xs text-gray-500 truncate max-w-[200px]">
                            {file.storagePath}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-600">{file.mimeType}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-900">{formatFileSize(file.fileSize)}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                          providerColors[file.storageProvider]
                        }`}
                      >
                        {file.storageProvider}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                          statusColors[file.status]
                        }`}
                      >
                        {file.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-600">
                        {file.user?.username || 'Sistema'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-500">
                        {new Date(file.createdAt).toLocaleDateString()}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/almacenamiento/${file.id}`}
                          className="p-1 text-gray-400 hover:text-blue-600"
                          title="Ver detalles"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <a
                          href={file.storageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1 text-gray-400 hover:text-green-600"
                          title="Descargar"
                        >
                          <Download className="w-4 h-4" />
                        </a>
                        <button
                          onClick={() => navigator.clipboard.writeText(file.storageUrl)}
                          className="p-1 text-gray-400 hover:text-purple-600"
                          title="Copiar URL"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        {file.status === FileStatus.DELETED ? (
                          <button
                            onClick={() => handleRestore(file.id)}
                            className="p-1 text-gray-400 hover:text-green-600"
                            title="Restaurar"
                          >
                            <RefreshCw className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleDelete(file.id)}
                            className="p-1 text-gray-400 hover:text-red-600"
                            title="Eliminar"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            {data?.meta && (
              <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between">
                <p className="text-sm text-gray-500">
                  Mostrando {(data.meta.page - 1) * data.meta.limit + 1} a{' '}
                  {Math.min(data.meta.page * data.meta.limit, data.meta.total)} de {data.meta.total}{' '}
                  archivos
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handlePageChange(data.meta.page - 1)}
                    disabled={!data.meta.hasPreviousPage}
                    className="px-3 py-1 border border-gray-300 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Anterior
                  </button>
                  <span className="text-sm text-gray-600">
                    Página {data.meta.page} de {data.meta.totalPages}
                  </span>
                  <button
                    onClick={() => handlePageChange(data.meta.page + 1)}
                    disabled={!data.meta.hasNextPage}
                    className="px-3 py-1 border border-gray-300 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Siguiente
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
