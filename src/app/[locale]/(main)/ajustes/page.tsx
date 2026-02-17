'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  User,
  Bell,
  Shield,
  Languages,
  Monitor,
  Smartphone,
  Eye,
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
  Loader2,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useMySubscription } from '@/hooks/useSubscription';

export default function AjustesPage() {
  const { user, isLoading: authLoading } = useAuth();
  const { data: subscription, isLoading: subLoading } = useMySubscription();

  // Initialize state with user preferences or defaults
  const [notificacionesActivas, setNotificacionesActivas] = useState(
    () => user?.preferences?.notifications?.push ?? true
  );
  const [reproduccionAutomatica, setReproduccionAutomatica] = useState(
    () => user?.preferences?.playback?.autoplay ?? true
  );
  const [calidadAuto, setCalidadAuto] = useState(true);
  const [modoOscuro, setModoOscuro] = useState(() => user?.preferences?.theme !== 'light');
  const [subtitulosActivos, setSubtitulosActivos] = useState(
    () => user?.preferences?.playback?.subtitles ?? false
  );

  const isLoading = authLoading || subLoading;

  // Get subscription info
  const planName = subscription?.plan?.name || 'Básico';
  const planPrice = subscription?.plan?.price ? `$${subscription.plan.price}/mes` : '';
  const nextBilling = subscription?.currentPeriodEnd
    ? new Date(subscription.currentPeriodEnd).toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '-';
  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '-';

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
          descripcion: `${planName}${planPrice ? ` • ${planPrice}` : ''}`,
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
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center gap-4">
            <div className="rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 p-3">
              <User className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-4xl font-bold text-transparent">
                Ajustes
              </h1>
              <p className="mt-1 text-zinc-400">Personaliza tu experiencia en la plataforma</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Ajustes Rápidos */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-white">Ajustes Rápidos</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* Modo Oscuro */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
              <div className="mb-3 flex items-center justify-between">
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
              <h3 className="mb-1 font-medium text-white">Modo Oscuro</h3>
              <p className="text-sm text-zinc-400">{modoOscuro ? 'Activado' : 'Desactivado'}</p>
            </div>

            {/* Notificaciones */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
              <div className="mb-3 flex items-center justify-between">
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
              <h3 className="mb-1 font-medium text-white">Notificaciones</h3>
              <p className="text-sm text-zinc-400">
                {notificacionesActivas ? 'Activadas' : 'Desactivadas'}
              </p>
            </div>

            {/* Calidad Auto */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
              <div className="mb-3 flex items-center justify-between">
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
              <h3 className="mb-1 font-medium text-white">Calidad Auto</h3>
              <p className="text-sm text-zinc-400">{calidadAuto ? 'Activada' : 'Desactivada'}</p>
            </div>

            {/* Idioma */}
            <Link
              href="/perfil/configuracion/idioma"
              className="group rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-purple-500/50 hover:bg-zinc-900"
            >
              <div className="mb-3 flex items-center justify-between">
                <Globe className="h-6 w-6 text-orange-400" />
                <ChevronRight className="h-5 w-5 text-zinc-600 transition-colors group-hover:text-purple-400" />
              </div>
              <h3 className="mb-1 font-medium text-white">Idioma</h3>
              <p className="text-sm text-zinc-400">Español (ES)</p>
            </Link>
          </div>
        </section>

        {/* Secciones de Ajustes Principales */}
        <section className="space-y-8">
          {seccionesAjustes.map((seccion) => (
            <div key={seccion.id}>
              <div className="mb-4 flex items-center gap-3">
                <seccion.icono className="h-6 w-6 text-purple-400" />
                <h2 className="text-2xl font-bold text-white">{seccion.titulo}</h2>
              </div>
              <div className="grid gap-3">
                {seccion.items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-zinc-800 bg-zinc-900/50 transition-all hover:border-zinc-700 hover:bg-zinc-900"
                  >
                    {'toggle' in item && item.toggle ? (
                      <div className="flex items-center justify-between p-6">
                        <div className="flex-1">
                          <h3 className="mb-1 font-medium text-white">{item.titulo}</h3>
                          <p className="text-sm text-zinc-400">{item.descripcion}</p>
                        </div>
                        <button
                          onClick={() => 'onChange' in item && item.onChange?.(!item.estado)}
                          className={`relative ml-4 inline-flex h-6 w-11 items-center rounded-full transition-colors ${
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
                        className="group flex items-center justify-between p-6"
                      >
                        <div className="flex-1">
                          <h3 className="mb-1 font-medium text-white transition-colors group-hover:text-purple-400">
                            {item.titulo}
                          </h3>
                          <p className="text-sm text-zinc-400">{item.descripcion}</p>
                        </div>
                        <ChevronRight className="ml-4 h-5 w-5 text-zinc-600 transition-colors group-hover:text-purple-400" />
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
          <h2 className="mb-6 text-2xl font-bold text-white">Información y Soporte</h2>
          <div className="grid gap-3">
            {seccionesAdicionales.map((seccion) => (
              <Link
                key={seccion.id}
                href={seccion.enlace}
                className={`group flex items-center justify-between rounded-xl p-6 transition-all ${
                  seccion.destacado
                    ? 'border border-red-500/30 bg-red-900/20 hover:border-red-500/50 hover:bg-red-900/30'
                    : 'border border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-zinc-900'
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
                      seccion.destacado ? 'text-red-400' : 'text-white group-hover:text-purple-400'
                    } transition-colors`}
                  >
                    {seccion.titulo}
                  </h3>
                </div>
                <ChevronRight
                  className={`h-5 w-5 ${
                    seccion.destacado ? 'text-red-400' : 'text-zinc-600 group-hover:text-purple-400'
                  } transition-colors`}
                />
              </Link>
            ))}
          </div>
        </section>

        {/* Información de la Cuenta */}
        <section className="mt-12 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8">
          <h2 className="mb-4 text-xl font-bold text-white">Información de la Cuenta</h2>
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 text-sm md:grid-cols-2">
              <div>
                <p className="mb-1 text-zinc-400">Usuario desde</p>
                <p className="font-medium text-white">{memberSince}</p>
              </div>
              <div>
                <p className="mb-1 text-zinc-400">Plan actual</p>
                <p className="font-medium text-white">{planName}</p>
              </div>
              <div>
                <p className="mb-1 text-zinc-400">Próxima facturación</p>
                <p className="font-medium text-white">{nextBilling}</p>
              </div>
              <div>
                <p className="mb-1 text-zinc-400">Email</p>
                <p className="font-medium text-white">{user?.email || '-'}</p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
