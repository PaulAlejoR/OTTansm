'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  User,
  Bell,
  Shield,
  Languages,
  Monitor,
  Volume2,
  Smartphone,
  Download,
  Eye,
  Lock,
  CreditCard,
  Users,
  Database,
  HelpCircle,
  LogOut,
  ChevronRight,
  Moon,
  Sun,
  Wifi,
  Globe,
} from 'lucide-react';

export default function AjustesPage() {
  const [notificacionesActivas, setNotificacionesActivas] = useState(true);
  const [reproduccionAutomatica, setReproduccionAutomatica] = useState(true);
  const [calidadAuto, setCalidadAuto] = useState(true);
  const [modoOscuro, setModoOscuro] = useState(true);
  const [subtitulosActivos, setSubtitulosActivos] = useState(false);

  const seccionesAjustes = [
    {
      id: 'cuenta',
      titulo: 'Cuenta',
      icono: User,
      items: [
        {
          id: 'informacion-personal',
          titulo: 'Información Personal',
          descripcion: 'Nombre, correo electrónico, teléfono',
          enlace: '/perfil/configuracion/cuenta',
        },
        {
          id: 'cambiar-contraseña',
          titulo: 'Cambiar Contraseña',
          descripcion: 'Actualiza tu contraseña de seguridad',
          enlace: '/perfil/configuracion/seguridad',
        },
        {
          id: 'verificacion-dos-pasos',
          titulo: 'Verificación en Dos Pasos',
          descripcion: 'Protege tu cuenta con autenticación 2FA',
          enlace: '/perfil/configuracion/seguridad',
        },
      ],
    },
    {
      id: 'suscripcion',
      titulo: 'Suscripción y Pagos',
      icono: CreditCard,
      items: [
        {
          id: 'plan-actual',
          titulo: 'Plan Actual',
          descripcion: 'Premium • $14.99/mes',
          enlace: '/perfil/configuracion/suscripcion',
        },
        {
          id: 'metodos-pago',
          titulo: 'Métodos de Pago',
          descripcion: 'Administra tus tarjetas y formas de pago',
          enlace: '/perfil/configuracion/suscripcion',
        },
        {
          id: 'historial-facturacion',
          titulo: 'Historial de Facturación',
          descripcion: 'Ver todas las facturas y recibos',
          enlace: '/perfil/configuracion/suscripcion',
        },
      ],
    },
    {
      id: 'notificaciones',
      titulo: 'Notificaciones',
      icono: Bell,
      items: [
        {
          id: 'notificaciones-email',
          titulo: 'Notificaciones por Email',
          descripcion: 'Recibe actualizaciones por correo',
          enlace: '/perfil/configuracion/notificaciones',
        },
        {
          id: 'notificaciones-push',
          titulo: 'Notificaciones Push',
          descripcion: 'Alertas en tiempo real en tu dispositivo',
          enlace: '/perfil/configuracion/notificaciones',
        },
        {
          id: 'estrenos',
          titulo: 'Nuevos Estrenos',
          descripcion: 'Avísame cuando haya contenido nuevo',
          enlace: '/perfil/configuracion/notificaciones',
        },
      ],
    },
    {
      id: 'reproduccion',
      titulo: 'Reproducción',
      icono: Monitor,
      items: [
        {
          id: 'calidad-video',
          titulo: 'Calidad de Video',
          descripcion: calidadAuto ? 'Automática' : 'Manual',
          toggle: true,
          estado: calidadAuto,
          onChange: setCalidadAuto,
        },
        {
          id: 'reproduccion-auto',
          titulo: 'Reproducción Automática',
          descripcion: 'Siguiente episodio inicia automáticamente',
          toggle: true,
          estado: reproduccionAutomatica,
          onChange: setReproduccionAutomatica,
        },
        {
          id: 'subtitulos',
          titulo: 'Subtítulos',
          descripcion: subtitulosActivos ? 'Activados' : 'Desactivados',
          toggle: true,
          estado: subtitulosActivos,
          onChange: setSubtitulosActivos,
        },
      ],
    },
    {
      id: 'idioma',
      titulo: 'Idioma y Región',
      icono: Languages,
      items: [
        {
          id: 'idioma-interfaz',
          titulo: 'Idioma de la Interfaz',
          descripcion: 'Español (España)',
          enlace: '/perfil/configuracion/idioma',
        },
        {
          id: 'audio-preferido',
          titulo: 'Audio Preferido',
          descripcion: 'Español',
          enlace: '/perfil/configuracion/idioma',
        },
        {
          id: 'region',
          titulo: 'Región',
          descripcion: 'España',
          enlace: '/perfil/configuracion/idioma',
        },
      ],
    },
    {
      id: 'dispositivos',
      titulo: 'Dispositivos',
      icono: Smartphone,
      items: [
        {
          id: 'dispositivos-activos',
          titulo: 'Dispositivos Activos',
          descripcion: '3 dispositivos conectados',
          enlace: '/perfil/configuracion/dispositivos',
        },
        {
          id: 'descargas',
          titulo: 'Descargas',
          descripcion: 'Gestiona contenido descargado',
          enlace: '/perfil/configuracion/dispositivos',
        },
        {
          id: 'cerrar-sesiones',
          titulo: 'Cerrar Todas las Sesiones',
          descripcion: 'Desconecta todos los dispositivos',
          enlace: '/perfil/configuracion/dispositivos',
        },
      ],
    },
    {
      id: 'privacidad',
      titulo: 'Privacidad y Seguridad',
      icono: Shield,
      items: [
        {
          id: 'historial-visualizacion',
          titulo: 'Historial de Visualización',
          descripcion: 'Administra tu historial de reproducción',
          enlace: '/perfil/configuracion/privacidad',
        },
        {
          id: 'datos-personales',
          titulo: 'Datos Personales',
          descripcion: 'Descarga o elimina tus datos',
          enlace: '/perfil/configuracion/privacidad',
        },
        {
          id: 'actividad-cuenta',
          titulo: 'Actividad de la Cuenta',
          descripcion: 'Ver accesos y cambios recientes',
          enlace: '/perfil/configuracion/privacidad',
        },
      ],
    },
    {
      id: 'perfiles',
      titulo: 'Perfiles',
      icono: Users,
      items: [
        {
          id: 'gestionar-perfiles',
          titulo: 'Gestionar Perfiles',
          descripcion: 'Crear, editar o eliminar perfiles',
          enlace: '/perfiles',
        },
        {
          id: 'control-parental',
          titulo: 'Control Parental',
          descripcion: 'Configura restricciones de edad',
          enlace: '/perfil/configuracion/control-parental',
        },
        {
          id: 'pin-perfil',
          titulo: 'PIN del Perfil',
          descripcion: 'Protege perfiles con PIN',
          enlace: '/perfil/configuracion/control-parental',
        },
      ],
    },
  ];

  const seccionesAdicionales = [
    {
      id: 'ayuda',
      titulo: 'Centro de Ayuda',
      icono: HelpCircle,
      enlace: '/ayuda',
    },
    {
      id: 'terminos',
      titulo: 'Términos y Condiciones',
      icono: Database,
      enlace: '/terminos',
    },
    {
      id: 'privacidad-politica',
      titulo: 'Política de Privacidad',
      icono: Eye,
      enlace: '/privacidad',
    },
    {
      id: 'cerrar-sesion',
      titulo: 'Cerrar Sesión',
      icono: LogOut,
      enlace: '/logout',
      destacado: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-900/20 via-blue-900/20 to-purple-900/20">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl">
              <User className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Ajustes
              </h1>
              <p className="text-zinc-400 mt-1">
                Personaliza tu experiencia en la plataforma
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Ajustes Rápidos */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">
            Ajustes Rápidos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Modo Oscuro */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                {modoOscuro ? (
                  <Moon className="h-6 w-6 text-purple-400" />
                ) : (
                  <Sun className="h-6 w-6 text-yellow-400" />
                )}
                <button
                  onClick={() => setModoOscuro(!modoOscuro)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    modoOscuro ? 'bg-purple-600' : 'bg-zinc-700'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      modoOscuro ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              <h3 className="text-white font-medium mb-1">Modo Oscuro</h3>
              <p className="text-sm text-zinc-400">
                {modoOscuro ? 'Activado' : 'Desactivado'}
              </p>
            </div>

            {/* Notificaciones */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <Bell className="h-6 w-6 text-blue-400" />
                <button
                  onClick={() => setNotificacionesActivas(!notificacionesActivas)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notificacionesActivas ? 'bg-purple-600' : 'bg-zinc-700'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notificacionesActivas ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              <h3 className="text-white font-medium mb-1">Notificaciones</h3>
              <p className="text-sm text-zinc-400">
                {notificacionesActivas ? 'Activadas' : 'Desactivadas'}
              </p>
            </div>

            {/* Calidad Auto */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <Wifi className="h-6 w-6 text-green-400" />
                <button
                  onClick={() => setCalidadAuto(!calidadAuto)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    calidadAuto ? 'bg-purple-600' : 'bg-zinc-700'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      calidadAuto ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              <h3 className="text-white font-medium mb-1">Calidad Auto</h3>
              <p className="text-sm text-zinc-400">
                {calidadAuto ? 'Activada' : 'Desactivada'}
              </p>
            </div>

            {/* Idioma */}
            <Link
              href="/perfil/configuracion/idioma"
              className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:bg-zinc-900 hover:border-purple-500/50 transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <Globe className="h-6 w-6 text-orange-400" />
                <ChevronRight className="h-5 w-5 text-zinc-600 group-hover:text-purple-400 transition-colors" />
              </div>
              <h3 className="text-white font-medium mb-1">Idioma</h3>
              <p className="text-sm text-zinc-400">Español (ES)</p>
            </Link>
          </div>
        </section>

        {/* Secciones de Ajustes Principales */}
        <section className="space-y-8">
          {seccionesAjustes.map((seccion) => (
            <div key={seccion.id}>
              <div className="flex items-center gap-3 mb-4">
                <seccion.icono className="h-6 w-6 text-purple-400" />
                <h2 className="text-2xl font-bold text-white">
                  {seccion.titulo}
                </h2>
              </div>
              <div className="grid gap-3">
                {seccion.items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-zinc-900/50 border border-zinc-800 rounded-xl hover:bg-zinc-900 hover:border-zinc-700 transition-all"
                  >
                    {'toggle' in item && item.toggle ? (
                      <div className="flex items-center justify-between p-6">
                        <div className="flex-1">
                          <h3 className="text-white font-medium mb-1">
                            {item.titulo}
                          </h3>
                          <p className="text-sm text-zinc-400">
                            {item.descripcion}
                          </p>
                        </div>
                        <button
                          onClick={() => 'onChange' in item && item.onChange?.(!item.estado)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ml-4 ${
                            'estado' in item && item.estado ? 'bg-purple-600' : 'bg-zinc-700'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              'estado' in item && item.estado ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                    ) : (
                      <Link
                        href={'enlace' in item ? item.enlace : '#'}
                        className="flex items-center justify-between p-6 group"
                      >
                        <div className="flex-1">
                          <h3 className="text-white font-medium mb-1 group-hover:text-purple-400 transition-colors">
                            {item.titulo}
                          </h3>
                          <p className="text-sm text-zinc-400">
                            {item.descripcion}
                          </p>
                        </div>
                        <ChevronRight className="h-5 w-5 text-zinc-600 group-hover:text-purple-400 transition-colors ml-4" />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Secciones Adicionales */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-white mb-6">
            Información y Soporte
          </h2>
          <div className="grid gap-3">
            {seccionesAdicionales.map((seccion) => (
              <Link
                key={seccion.id}
                href={seccion.enlace}
                className={`flex items-center justify-between p-6 rounded-xl transition-all group ${
                  seccion.destacado
                    ? 'bg-red-900/20 border border-red-500/30 hover:bg-red-900/30 hover:border-red-500/50'
                    : 'bg-zinc-900/50 border border-zinc-800 hover:bg-zinc-900 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center gap-4">
                  <seccion.icono
                    className={`h-6 w-6 ${
                      seccion.destacado
                        ? 'text-red-400'
                        : 'text-zinc-400 group-hover:text-purple-400'
                    } transition-colors`}
                  />
                  <h3
                    className={`font-medium ${
                      seccion.destacado
                        ? 'text-red-400'
                        : 'text-white group-hover:text-purple-400'
                    } transition-colors`}
                  >
                    {seccion.titulo}
                  </h3>
                </div>
                <ChevronRight
                  className={`h-5 w-5 ${
                    seccion.destacado
                      ? 'text-red-400'
                      : 'text-zinc-600 group-hover:text-purple-400'
                  } transition-colors`}
                />
              </Link>
            ))}
          </div>
        </section>

        {/* Información de la Cuenta */}
        <section className="mt-12 bg-zinc-900/30 border border-zinc-800 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-white mb-4">
            Información de la Cuenta
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div>
              <p className="text-zinc-400 mb-1">Usuario desde</p>
              <p className="text-white font-medium">15 de marzo, 2024</p>
            </div>
            <div>
              <p className="text-zinc-400 mb-1">Plan actual</p>
              <p className="text-white font-medium">Premium</p>
            </div>
            <div>
              <p className="text-zinc-400 mb-1">Próxima facturación</p>
              <p className="text-white font-medium">15 de enero, 2026</p>
            </div>
            <div>
              <p className="text-zinc-400 mb-1">Versión de la app</p>
              <p className="text-white font-medium">2.5.1</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
