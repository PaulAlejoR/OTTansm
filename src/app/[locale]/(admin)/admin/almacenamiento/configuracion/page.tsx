'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Settings,
  Cloud,
  Server,
  Save,
  TestTube,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Trash2,
  HardDrive,
} from 'lucide-react';
import { StorageProvider } from '@/types/storage.types';
import { useCleanupOrphanedFiles } from '@/hooks/useStorage';

interface ProviderConfig {
  enabled: boolean;
  isDefault: boolean;
}

interface S3Config extends ProviderConfig {
  region: string;
  bucket: string;
  accessKeyId: string;
  secretAccessKey: string;
  cdnUrl: string;
}

interface CloudinaryConfig extends ProviderConfig {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
}

interface LocalConfig extends ProviderConfig {
  basePath: string;
  baseUrl: string;
}

interface StorageConfig {
  maxFileSize: number;
  allowedMimeTypes: string[];
  defaultProvider: StorageProvider;
  s3: S3Config;
  cloudinary: CloudinaryConfig;
  local: LocalConfig;
}

const defaultConfig: StorageConfig = {
  maxFileSize: 104857600, // 100MB
  allowedMimeTypes: [
    'image/*',
    'video/*',
    'audio/*',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.*',
  ],
  defaultProvider: StorageProvider.S3,
  s3: {
    enabled: true,
    isDefault: true,
    region: 'us-east-1',
    bucket: '',
    accessKeyId: '',
    secretAccessKey: '',
    cdnUrl: '',
  },
  cloudinary: {
    enabled: false,
    isDefault: false,
    cloudName: '',
    apiKey: '',
    apiSecret: '',
  },
  local: {
    enabled: true,
    isDefault: false,
    basePath: './uploads',
    baseUrl: 'http://localhost:3000/uploads',
  },
};

export default function StorageConfigPage() {
  const [config, setConfig] = useState<StorageConfig>(defaultConfig);
  const [testResults, setTestResults] = useState<Record<string, 'success' | 'error' | 'testing' | null>>({
    s3: null,
    cloudinary: null,
    local: null,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const cleanupMutation = useCleanupOrphanedFiles();

  const handleSave = async () => {
    setIsSaving(true);
    setSaveMessage(null);
    
    try {
      // Simular guardado (en producción esto sería una llamada API)
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSaveMessage({ type: 'success', text: 'Configuración guardada exitosamente' });
    } catch {
      setSaveMessage({ type: 'error', text: 'Error al guardar la configuración' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleTestProvider = async (provider: 'S3' | 'CLOUDINARY' | 'LOCAL') => {
    const key = provider.toLowerCase();
    setTestResults((prev) => ({ ...prev, [key]: 'testing' }));
    
    try {
      // Simular prueba de conexión
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setTestResults((prev) => ({ ...prev, [key]: 'success' }));
    } catch {
      setTestResults((prev) => ({ ...prev, [key]: 'error' }));
    }
  };

  const handleCleanup = async () => {
    if (!confirm('¿Ejecutar limpieza de archivos huérfanos? Esta acción no se puede deshacer.')) return;
    
    try {
      const result = await cleanupMutation.mutateAsync();
      alert(`Limpieza completada: ${result.deletedFiles} archivos eliminados, ${result.freedSpace} bytes liberados`);
    } catch (err) {
      alert('Error durante la limpieza');
    }
  };

  const setDefaultProvider = (provider: StorageProvider) => {
    setConfig((prev) => ({
      ...prev,
      defaultProvider: provider,
      s3: { ...prev.s3, isDefault: provider === StorageProvider.S3 },
      cloudinary: { ...prev.cloudinary, isDefault: provider === StorageProvider.CLOUDINARY },
      local: { ...prev.local, isDefault: provider === StorageProvider.LOCAL },
    }));
  };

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
            <h1 className="text-2xl font-bold text-gray-900">Configuración de Almacenamiento</h1>
            <p className="text-sm text-gray-500">
              Configura los proveedores de almacenamiento y opciones generales
            </p>
          </div>
        </div>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {isSaving ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          Guardar Cambios
        </button>
      </div>

      {/* Save Message */}
      {saveMessage && (
        <div
          className={`p-4 rounded-lg flex items-center gap-3 ${
            saveMessage.type === 'success'
              ? 'bg-green-50 text-green-800 border border-green-200'
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}
        >
          {saveMessage.type === 'success' ? (
            <CheckCircle className="w-5 h-5" />
          ) : (
            <AlertCircle className="w-5 h-5" />
          )}
          {saveMessage.text}
        </div>
      )}

      {/* General Settings */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Configuración General
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tamaño máximo de archivo (MB)
            </label>
            <input
              type="number"
              value={config.maxFileSize / 1024 / 1024}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  maxFileSize: parseInt(e.target.value) * 1024 * 1024,
                }))
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Proveedor por defecto
            </label>
            <select
              value={config.defaultProvider}
              onChange={(e) => setDefaultProvider(e.target.value as StorageProvider)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value={StorageProvider.S3}>AWS S3</option>
              <option value={StorageProvider.CLOUDINARY}>Cloudinary</option>
              <option value={StorageProvider.LOCAL}>Local</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tipos MIME permitidos (separados por coma)
            </label>
            <input
              type="text"
              value={config.allowedMimeTypes.join(', ')}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  allowedMimeTypes: e.target.value.split(',').map((s) => s.trim()),
                }))
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* AWS S3 Configuration */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Cloud className="w-5 h-5 text-orange-500" />
            AWS S3
            {config.s3.isDefault && (
              <span className="px-2 py-0.5 text-xs bg-orange-100 text-orange-700 rounded-full">
                Por defecto
              </span>
            )}
          </h2>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={config.s3.enabled}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    s3: { ...prev.s3, enabled: e.target.checked },
                  }))
                }
                className="rounded"
              />
              <span className="text-sm text-gray-700">Habilitado</span>
            </label>
            <button
              onClick={() => handleTestProvider('S3')}
              disabled={!config.s3.enabled || testResults.s3 === 'testing'}
              className="flex items-center gap-2 px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
            >
              {testResults.s3 === 'testing' ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : testResults.s3 === 'success' ? (
                <CheckCircle className="w-4 h-4 text-green-500" />
              ) : testResults.s3 === 'error' ? (
                <AlertCircle className="w-4 h-4 text-red-500" />
              ) : (
                <TestTube className="w-4 h-4" />
              )}
              Probar conexión
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Región</label>
            <input
              type="text"
              value={config.s3.region}
              onChange={(e) =>
                setConfig((prev) => ({ ...prev, s3: { ...prev.s3, region: e.target.value } }))
              }
              placeholder="us-east-1"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              disabled={!config.s3.enabled}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Bucket</label>
            <input
              type="text"
              value={config.s3.bucket}
              onChange={(e) =>
                setConfig((prev) => ({ ...prev, s3: { ...prev.s3, bucket: e.target.value } }))
              }
              placeholder="my-bucket"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              disabled={!config.s3.enabled}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Access Key ID</label>
            <input
              type="password"
              value={config.s3.accessKeyId}
              onChange={(e) =>
                setConfig((prev) => ({ ...prev, s3: { ...prev.s3, accessKeyId: e.target.value } }))
              }
              placeholder="AKIAXXXXXXXXXXXXXXXX"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              disabled={!config.s3.enabled}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Secret Access Key</label>
            <input
              type="password"
              value={config.s3.secretAccessKey}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  s3: { ...prev.s3, secretAccessKey: e.target.value },
                }))
              }
              placeholder="••••••••••••••••••••"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              disabled={!config.s3.enabled}
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              CDN URL (opcional)
            </label>
            <input
              type="url"
              value={config.s3.cdnUrl}
              onChange={(e) =>
                setConfig((prev) => ({ ...prev, s3: { ...prev.s3, cdnUrl: e.target.value } }))
              }
              placeholder="https://cdn.example.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              disabled={!config.s3.enabled}
            />
          </div>
        </div>
      </div>

      {/* Cloudinary Configuration */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Cloud className="w-5 h-5 text-blue-500" />
            Cloudinary
            {config.cloudinary.isDefault && (
              <span className="px-2 py-0.5 text-xs bg-blue-100 text-blue-700 rounded-full">
                Por defecto
              </span>
            )}
          </h2>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={config.cloudinary.enabled}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    cloudinary: { ...prev.cloudinary, enabled: e.target.checked },
                  }))
                }
                className="rounded"
              />
              <span className="text-sm text-gray-700">Habilitado</span>
            </label>
            <button
              onClick={() => handleTestProvider('CLOUDINARY')}
              disabled={!config.cloudinary.enabled || testResults.cloudinary === 'testing'}
              className="flex items-center gap-2 px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
            >
              {testResults.cloudinary === 'testing' ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : testResults.cloudinary === 'success' ? (
                <CheckCircle className="w-4 h-4 text-green-500" />
              ) : testResults.cloudinary === 'error' ? (
                <AlertCircle className="w-4 h-4 text-red-500" />
              ) : (
                <TestTube className="w-4 h-4" />
              )}
              Probar conexión
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cloud Name</label>
            <input
              type="text"
              value={config.cloudinary.cloudName}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  cloudinary: { ...prev.cloudinary, cloudName: e.target.value },
                }))
              }
              placeholder="my-cloud"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              disabled={!config.cloudinary.enabled}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">API Key</label>
            <input
              type="password"
              value={config.cloudinary.apiKey}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  cloudinary: { ...prev.cloudinary, apiKey: e.target.value },
                }))
              }
              placeholder="••••••••••••"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              disabled={!config.cloudinary.enabled}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">API Secret</label>
            <input
              type="password"
              value={config.cloudinary.apiSecret}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  cloudinary: { ...prev.cloudinary, apiSecret: e.target.value },
                }))
              }
              placeholder="••••••••••••••••••••••••"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              disabled={!config.cloudinary.enabled}
            />
          </div>
        </div>
      </div>

      {/* Local Storage Configuration */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Server className="w-5 h-5 text-gray-500" />
            Almacenamiento Local
            {config.local.isDefault && (
              <span className="px-2 py-0.5 text-xs bg-gray-100 text-gray-700 rounded-full">
                Por defecto
              </span>
            )}
          </h2>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={config.local.enabled}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    local: { ...prev.local, enabled: e.target.checked },
                  }))
                }
                className="rounded"
              />
              <span className="text-sm text-gray-700">Habilitado</span>
            </label>
            <button
              onClick={() => handleTestProvider('LOCAL')}
              disabled={!config.local.enabled || testResults.local === 'testing'}
              className="flex items-center gap-2 px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
            >
              {testResults.local === 'testing' ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : testResults.local === 'success' ? (
                <CheckCircle className="w-4 h-4 text-green-500" />
              ) : testResults.local === 'error' ? (
                <AlertCircle className="w-4 h-4 text-red-500" />
              ) : (
                <TestTube className="w-4 h-4" />
              )}
              Probar conexión
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ruta base</label>
            <input
              type="text"
              value={config.local.basePath}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  local: { ...prev.local, basePath: e.target.value },
                }))
              }
              placeholder="./uploads"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              disabled={!config.local.enabled}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">URL base</label>
            <input
              type="url"
              value={config.local.baseUrl}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  local: { ...prev.local, baseUrl: e.target.value },
                }))
              }
              placeholder="http://localhost:3000/uploads"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              disabled={!config.local.enabled}
            />
          </div>
        </div>
      </div>

      {/* Maintenance */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
          <HardDrive className="w-5 h-5" />
          Mantenimiento
        </h2>
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <h3 className="font-medium text-gray-900">Limpiar archivos huérfanos</h3>
            <p className="text-sm text-gray-500">
              Elimina archivos que no tienen referencia en la base de datos
            </p>
          </div>
          <button
            onClick={handleCleanup}
            disabled={cleanupMutation.isPending}
            className="flex items-center gap-2 px-4 py-2 text-red-700 bg-red-100 rounded-lg hover:bg-red-200 disabled:opacity-50"
          >
            {cleanupMutation.isPending ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
            Ejecutar limpieza
          </button>
        </div>
      </div>
    </div>
  );
}
