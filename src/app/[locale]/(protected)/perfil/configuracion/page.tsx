'use client';

import Link from 'next/link';

export default function ConfiguracionPage() {
  const sections = [
    {
      title: 'Cuenta',
      description: 'Administra tu información personal y contraseña',
      icon: '👤',
      href: '/perfil/configuracion/cuenta',
      color: 'from-purple-600 to-blue-600',
    },
    {
      title: 'Notificaciones',
      description: 'Configura tus preferencias de notificaciones',
      icon: '🔔',
      href: '/perfil/configuracion/notificaciones',
      color: 'from-pink-600 to-purple-600',
    },
    {
      title: 'Privacidad',
      description: 'Controla quién puede ver tu actividad',
      icon: '🔒',
      href: '/perfil/configuracion/privacidad',
      color: 'from-blue-600 to-cyan-600',
    },
    {
      title: 'Preferencias',
      description: 'Personaliza tu experiencia de visualización',
      icon: '⚙️',
      href: '/perfil/configuracion/preferencias',
      color: 'from-green-600 to-teal-600',
    },
    {
      title: 'Seguridad',
      description: 'Protege tu cuenta con opciones de seguridad',
      icon: '🛡️',
      href: '/perfil/configuracion/seguridad',
      color: 'from-amber-600 to-orange-600',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                  Configuración
                </span>
              </h1>
              <p className="text-gray-400">Personaliza tu experiencia en ANESMA</p>
            </div>
            <Link
              href="/perfil"
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
            >
              Volver
            </Link>
          </div>
        </div>

        {/* Configuration Sections */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:scale-[1.02]"
            >
              {/* Icon Header */}
              <div className={`relative h-32 bg-gradient-to-br ${section.color} flex items-center justify-center text-6xl`}>
                {section.icon}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-bold text-xl text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {section.title}
                </h3>
                <p className="text-sm text-gray-400 line-clamp-2">
                  {section.description}
                </p>
                <div className="mt-4 flex items-center text-purple-400 font-semibold text-sm">
                  Configurar
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Settings */}
        <div className="mt-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Accesos Rápidos</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Modo Oscuro</p>
                <p className="text-sm text-gray-400">Siempre activado</p>
              </div>
              <div className="w-12 h-6 bg-purple-600 rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Calidad Automática</p>
                <p className="text-sm text-gray-400">Ajustar según conexión</p>
              </div>
              <div className="w-12 h-6 bg-purple-600 rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Reproducción Automática</p>
                <p className="text-sm text-gray-400">Siguiente episodio</p>
              </div>
              <div className="w-12 h-6 bg-gray-700 rounded-full relative">
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Subtítulos</p>
                <p className="text-sm text-gray-400">Desactivados</p>
              </div>
              <div className="w-12 h-6 bg-gray-700 rounded-full relative">
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
