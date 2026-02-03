'use client';

import Link from 'next/link';
import { useState, useEffect, useCallback } from 'react';
import { Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import type { SessionInfo } from '@/types/auth.types';

export default function SeguridadPage() {
  const { getSessions, revokeSession, revokeAllSessions, isLoading: authLoading } = useAuth();

  const [settings, setSettings] = useState({
    autenticacion2FA: false,
    alertaInicioSesion: true,
    sesionesActivas: 0,
  });

  const [sesiones, setSesiones] = useState<Array<{
    id: string;
    dispositivo: string;
    ubicacion: string;
    ip: string;
    ultimaActividad: string;
    actual: boolean;
  }>>([]);
  const [isLoadingSessions, setIsLoadingSessions] = useState(true);
  const [isRevoking, setIsRevoking] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Format relative time
  const formatRelativeTime = (date: string | Date): string => {
    const now = new Date();
    const then = new Date(date);
    const diffMs = now.getTime() - then.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 5) return 'Activo ahora';
    if (diffMins < 60) return `Hace ${diffMins} minutos`;
    if (diffHours < 24) return `Hace ${diffHours} hora${diffHours !== 1 ? 's' : ''}`;
    if (diffDays === 1) return 'Ayer';
    return `Hace ${diffDays} días`;
  };

  // Load sessions from backend
  const loadSessions = useCallback(async () => {
    setIsLoadingSessions(true);
    setError(null);
    try {
      const sessions = await getSessions();
      const transformedSessions = sessions.map((session: SessionInfo) => ({
        id: session.id,
        dispositivo: session.deviceName || session.userAgent || 'Dispositivo desconocido',
        ubicacion: session.location || 'Ubicación desconocida',
        ip: session.ipAddress || 'IP desconocida',
        ultimaActividad: session.lastActivity ? formatRelativeTime(session.lastActivity) : 'Desconocido',
        actual: session.isCurrent || false,
      }));
      setSesiones(transformedSessions);
      setSettings(prev => ({ ...prev, sesionesActivas: transformedSessions.length }));
    } catch (err) {
      setError('Error al cargar sesiones');
      console.error('Error loading sessions:', err);
    } finally {
      setIsLoadingSessions(false);
    }
  }, [getSessions]);

  // Load sessions on mount
  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  // Handle revoking a single session
  const handleRevokeSession = async (sessionId: string) => {
    setIsRevoking(sessionId);
    try {
      await revokeSession(sessionId);
      await loadSessions();
    } catch (err) {
      setError('Error al cerrar sesión');
    } finally {
      setIsRevoking(null);
    }
  };

  // Handle revoking all sessions
  const handleRevokeAllSessions = async () => {
    setIsRevoking('all');
    try {
      await revokeAllSessions();
      await loadSessions();
    } catch (err) {
      setError('Error al cerrar todas las sesiones');
    } finally {
      setIsRevoking(null);
    }
  };

  if (authLoading || isLoadingSessions) {
    return (
      <div className="min-h-screen bg-black text-white pt-24 pb-20 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-purple-500 mx-auto mb-4" />
          <p className="text-gray-400">Cargando configuración de seguridad...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                  Seguridad
                </span>
              </h1>
              <p className="text-gray-400">Protege tu cuenta con opciones de seguridad</p>
            </div>
            <Link
              href="/perfil/configuracion"
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
            >
              Volver
            </Link>
          </div>
        </div>

        {/* Password */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6 text-white">Contraseña</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Contraseña Actual</p>
                <p className="text-sm text-gray-400">Última actualización: Hace 3 meses</p>
              </div>
              <button className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-xl font-semibold transition-all duration-300">
                Cambiar
              </button>
            </div>
          </div>
        </div>

        {/* Two-Factor Authentication */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6 text-white">Autenticación de Dos Factores</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">2FA</p>
                <p className="text-sm text-gray-400">Protección adicional al iniciar sesión</p>
              </div>
              <button
                onClick={() => setSettings({ ...settings, autenticacion2FA: !settings.autenticacion2FA })}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  settings.autenticacion2FA ? 'bg-purple-600' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    settings.autenticacion2FA ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>

            {settings.autenticacion2FA && (
              <div className="bg-purple-900/30 border border-purple-700/50 rounded-xl p-4">
                <p className="text-sm text-purple-200 mb-3">
                  La autenticación de dos factores añade una capa extra de seguridad a tu cuenta.
                </p>
                <button className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-xl font-semibold transition-all duration-300">
                  Configurar 2FA
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Login Alerts */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6 text-white">Alertas de Inicio de Sesión</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Notificar Nuevos Inicios</p>
                <p className="text-sm text-gray-400">Recibe alertas de accesos no reconocidos</p>
              </div>
              <button
                onClick={() => setSettings({ ...settings, alertaInicioSesion: !settings.alertaInicioSesion })}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  settings.alertaInicioSesion ? 'bg-purple-600' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    settings.alertaInicioSesion ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-xl mb-6">
            {error}
          </div>
        )}

        {/* Active Sessions */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Sesiones Activas ({settings.sesionesActivas})</h2>
            <button
              onClick={handleRevokeAllSessions}
              disabled={isRevoking === 'all' || sesiones.filter(s => !s.actual).length === 0}
              className="bg-red-900/50 hover:bg-red-900 border border-red-800 text-white px-4 py-2 rounded-xl font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isRevoking === 'all' && <Loader2 className="h-4 w-4 animate-spin" />}
              Cerrar Todas
            </button>
          </div>

          <div className="space-y-4">
            {sesiones.length === 0 ? (
              <p className="text-gray-400 text-center py-4">No hay sesiones activas</p>
            ) : (
              sesiones.map((sesion) => (
                <div
                  key={sesion.id}
                  className={`p-4 rounded-xl ${
                    sesion.actual
                      ? 'bg-purple-900/30 border border-purple-700/50'
                      : 'bg-zinc-800/50 border border-transparent'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <p className="font-semibold text-white">{sesion.dispositivo}</p>
                        {sesion.actual && (
                          <span className="bg-green-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                            ACTUAL
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-400 mb-1">
                        📍 {sesion.ubicacion}
                      </p>
                      <p className="text-sm text-gray-500">
                        IP: {sesion.ip} • {sesion.ultimaActividad}
                      </p>
                    </div>
                    {!sesion.actual && (
                      <button
                        onClick={() => handleRevokeSession(sesion.id)}
                        disabled={isRevoking === sesion.id}
                        className="bg-red-900/50 hover:bg-red-900 border border-red-800 text-white px-4 py-2 rounded-xl font-semibold transition-all duration-300 disabled:opacity-50 flex items-center gap-2"
                      >
                        {isRevoking === sesion.id && <Loader2 className="h-4 w-4 animate-spin" />}
                        Cerrar
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Security Actions */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6 text-white">Acciones de Seguridad</h2>
          <div className="space-y-4">
            <button className="w-full bg-zinc-800 hover:bg-zinc-700 text-white py-4 rounded-xl font-semibold transition-all duration-300 text-left px-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">Historial de Actividad</p>
                  <p className="text-sm text-gray-400">Revisa el registro de acciones</p>
                </div>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>

            <button className="w-full bg-zinc-800 hover:bg-zinc-700 text-white py-4 rounded-xl font-semibold transition-all duration-300 text-left px-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">Dispositivos Autorizados</p>
                  <p className="text-sm text-gray-400">Gestiona accesos permanentes</p>
                </div>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          </div>
        </div>

        {/* Save Button */}
        <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-purple-500/50">
          Guardar Configuración
        </button>
      </div>
    </div>
  );
}
