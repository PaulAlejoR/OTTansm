'use client';

import Link from 'next/link';
import { Settings, Globe, Mail, Palette, Code, Zap, Shield, DollarSign, Loader2, RefreshCw, Radio } from 'lucide-react';
import { useSiteConfig, useUpdateSiteConfig, useFeatureFlags, useToggleFeatureFlag } from '@/hooks/useConfig';
import { useState } from 'react';

export default function ConfiguracionPage() {
  const { data: siteConfig, isLoading: loadingSite, refetch } = useSiteConfig();
  const { data: featureFlags, isLoading: loadingFlags } = useFeatureFlags();
  const updateSiteMutation = useUpdateSiteConfig();
  const toggleFlagMutation = useToggleFeatureFlag();

  const [maintenanceMode, setMaintenanceMode] = useState(siteConfig?.maintenanceMode ?? false);

  const handleToggleMaintenance = async () => {
    try {
      await updateSiteMutation.mutateAsync({ maintenanceMode: !maintenanceMode });
      setMaintenanceMode(!maintenanceMode);
    } catch (err) {
      console.error('Error al cambiar modo mantenimiento:', err);
    }
  };

  const handleToggleFlag = async (key: string) => {
    try {
      await toggleFlagMutation.mutateAsync(key);
    } catch (err) {
      console.error('Error al cambiar feature flag:', err);
    }
  };

  // Encontrar flags específicos
  const registrationFlag = featureFlags?.find(f => f.key === 'public_registration');
  const commentsFlag = featureFlags?.find(f => f.key === 'comments_enabled');
  const debugFlag = featureFlags?.find(f => f.key === 'debug_mode');

  const sections = [
    { 
      name: 'General', 
      description: 'Configuración básica del sitio', 
      icon: Settings, 
      color: 'from-blue-600 to-cyan-600',
      href: '/admin/configuracion/general',
      items: ['Nombre del sitio', 'Descripción', 'Logo', 'Favicon']
    },
    { 
      name: 'SEO', 
      description: 'Optimización para motores de búsqueda', 
      icon: Globe, 
      color: 'from-green-600 to-emerald-600',
      href: '/admin/configuracion/seo',
      items: ['Meta tags', 'Sitemap', 'Robots.txt', 'Analytics']
    },
    { 
      name: 'Email', 
      description: 'Configuración de correo electrónico', 
      icon: Mail, 
      color: 'from-purple-600 to-pink-600',
      href: '/admin/configuracion/email',
      items: ['SMTP', 'Plantillas', 'Notificaciones', 'Listas']
    },
    { 
      name: 'Temas', 
      description: 'Personalización visual', 
      icon: Palette, 
      color: 'from-pink-600 to-rose-600',
      href: '/admin/configuracion/temas',
      items: ['Colores', 'Tipografía', 'Estilos', 'Modo oscuro']
    },
    { 
      name: 'Streaming', 
      description: 'Configuración de transmisión', 
      icon: Radio, 
      color: 'from-red-600 to-orange-600',
      href: '/admin/configuracion/streaming',
      items: ['Servidores', 'Calidad', 'Protocolos', 'CDN']
    },
    { 
      name: 'CDN', 
      description: 'Red de distribución de contenido', 
      icon: Globe, 
      color: 'from-cyan-600 to-blue-600',
      href: '/admin/configuracion/cdn',
      items: ['Proveedores', 'Regiones', 'Cache', 'Purga']
    },
    { 
      name: 'Integraciones', 
      description: 'Servicios de terceros', 
      icon: Code, 
      color: 'from-yellow-600 to-orange-600',
      href: '/admin/configuracion/integraciones',
      items: ['Analytics', 'Pagos', 'Social', 'YouTube']
    },
    { 
      name: 'Feature Flags', 
      description: 'Control de funcionalidades', 
      icon: Shield, 
      color: 'from-indigo-600 to-purple-600',
      href: '/admin/configuracion/feature-flags',
      items: ['Habilitar/Deshabilitar', 'Beta features', 'A/B Testing']
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Configuración</h1>
          <p className="mt-1 text-zinc-400">Personaliza tu plataforma</p>
        </div>
        <button
          onClick={() => refetch()}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700"
        >
          <RefreshCw className="h-4 w-4" />
          Actualizar
        </button>
      </div>

      {/* Configuration Sections */}
      <div className="grid gap-6 md:grid-cols-2">
        {sections.map((section) => (
          <Link
            key={section.name}
            href={section.href}
            className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700 hover:bg-zinc-900"
          >
            <div className="flex items-start gap-4">
              <div className={`rounded-lg bg-gradient-to-br ${section.color} p-3`}>
                <section.icon className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors">
                  {section.name}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">{section.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {section.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-zinc-800 px-2 py-1 text-xs text-zinc-400"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Settings */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Ajustes Rápidos</h2>
        {loadingSite || loadingFlags ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <div>
                <p className="font-medium text-white">Modo Mantenimiento</p>
                <p className="text-sm text-zinc-400">Desactivar el sitio temporalmente</p>
              </div>
              <button 
                onClick={handleToggleMaintenance}
                disabled={updateSiteMutation.isPending}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  maintenanceMode ? 'bg-purple-600' : 'bg-zinc-700'
                }`}
              >
                <span className={`inline-block h-4 w-4 rounded-full bg-white transition ${
                  maintenanceMode ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <div>
                <p className="font-medium text-white">Registros Públicos</p>
                <p className="text-sm text-zinc-400">Permitir nuevos registros</p>
              </div>
              <button 
                onClick={() => registrationFlag && handleToggleFlag(registrationFlag.key)}
                disabled={toggleFlagMutation.isPending}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  registrationFlag?.status === 'enabled' ? 'bg-purple-600' : 'bg-zinc-700'
                }`}
              >
                <span className={`inline-block h-4 w-4 rounded-full bg-white transition ${
                  registrationFlag?.status === 'enabled' ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <div>
                <p className="font-medium text-white">Comentarios</p>
                <p className="text-sm text-zinc-400">Habilitar comentarios en videos</p>
              </div>
              <button 
                onClick={() => commentsFlag && handleToggleFlag(commentsFlag.key)}
                disabled={toggleFlagMutation.isPending}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  commentsFlag?.status === 'enabled' ? 'bg-purple-600' : 'bg-zinc-700'
                }`}
              >
                <span className={`inline-block h-4 w-4 rounded-full bg-white transition ${
                  commentsFlag?.status === 'enabled' ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <div>
                <p className="font-medium text-white">Modo Debug</p>
                <p className="text-sm text-zinc-400">Mostrar errores detallados</p>
              </div>
              <button 
                onClick={() => debugFlag && handleToggleFlag(debugFlag.key)}
                disabled={toggleFlagMutation.isPending}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  debugFlag?.status === 'enabled' ? 'bg-purple-600' : 'bg-zinc-700'
                }`}
              >
                <span className={`inline-block h-4 w-4 rounded-full bg-white transition ${
                  debugFlag?.status === 'enabled' ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
