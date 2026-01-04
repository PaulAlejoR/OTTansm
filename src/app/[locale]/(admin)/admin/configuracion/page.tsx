'use client';

import Link from 'next/link';
import { Settings, Globe, Mail, Palette, Code, Zap, Shield, DollarSign } from 'lucide-react';

export default function ConfiguracionPage() {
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
      icon: Zap, 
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
      <div>
        <h1 className="text-3xl font-bold text-white">Configuración</h1>
        <p className="mt-1 text-zinc-400">Personaliza tu plataforma</p>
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
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
            <div>
              <p className="font-medium text-white">Modo Mantenimiento</p>
              <p className="text-sm text-zinc-400">Desactivar el sitio temporalmente</p>
            </div>
            <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-zinc-700">
              <span className="inline-block h-4 w-4 translate-x-1 rounded-full bg-white transition" />
            </button>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
            <div>
              <p className="font-medium text-white">Registros Públicos</p>
              <p className="text-sm text-zinc-400">Permitir nuevos registros</p>
            </div>
            <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-purple-600">
              <span className="inline-block h-4 w-4 translate-x-6 rounded-full bg-white transition" />
            </button>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
            <div>
              <p className="font-medium text-white">Comentarios</p>
              <p className="text-sm text-zinc-400">Habilitar comentarios en videos</p>
            </div>
            <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-purple-600">
              <span className="inline-block h-4 w-4 translate-x-6 rounded-full bg-white transition" />
            </button>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
            <div>
              <p className="font-medium text-white">Modo Debug</p>
              <p className="text-sm text-zinc-400">Mostrar errores detallados</p>
            </div>
            <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-zinc-700">
              <span className="inline-block h-4 w-4 translate-x-1 rounded-full bg-white transition" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
