'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { useGlobalNotificationPreferences, useUpdateGlobalNotificationPreferences } from '@/hooks/useSubscription';

export default function NotificacionesPage() {
  const { data: preferences, isLoading, error, refetch } = useGlobalNotificationPreferences();
  const updatePreferences = useUpdateGlobalNotificationPreferences();

  const [settings, setSettings] = useState({
    emailNuevoContenido: true,
    emailPromociones: false,
    emailBoletines: true,
    pushNuevoContenido: true,
    pushRecomendaciones: true,
    pushActividad: false,
    smsImportante: false,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Initialize settings from backend data
  useEffect(() => {
    if (preferences) {
      setSettings({
        emailNuevoContenido: preferences.emailNewContent ?? true,
        emailPromociones: preferences.emailPromotions ?? false,
        emailBoletines: preferences.emailNewsletter ?? true,
        pushNuevoContenido: preferences.pushNewContent ?? true,
        pushRecomendaciones: preferences.pushRecommendations ?? true,
        pushActividad: preferences.pushActivity ?? false,
        smsImportante: preferences.smsAlerts ?? false,
      });
    }
  }, [preferences]);

  const toggleSetting = (key: string) => {
    setSettings({ ...settings, [key]: !settings[key as keyof typeof settings] });
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveError(null);
    setSaveSuccess(false);

    try {
      await updatePreferences.mutateAsync({
        emailNewContent: settings.emailNuevoContenido,
        emailPromotions: settings.emailPromociones,
        emailNewsletter: settings.emailBoletines,
        pushNewContent: settings.pushNuevoContenido,
        pushRecommendations: settings.pushRecomendaciones,
        pushActivity: settings.pushActividad,
        smsAlerts: settings.smsImportante,
      });
      setSaveSuccess(true);
      refetch();
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Error al guardar preferencias');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-white pt-24 pb-20 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-purple-500 mx-auto mb-4" />
          <p className="text-gray-400">Cargando preferencias...</p>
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
                  Notificaciones
                </span>
              </h1>
              <p className="text-gray-400">Configura cómo quieres recibir notificaciones</p>
            </div>
            <Link
              href="/perfil/configuracion"
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
            >
              Volver
            </Link>
          </div>
        </div>

        {/* Email Notifications */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="text-4xl">📧</div>
            <div>
              <h2 className="text-2xl font-bold text-white">Notificaciones por Email</h2>
              <p className="text-sm text-gray-400">Recibe actualizaciones en tu correo</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Nuevo Contenido</p>
                <p className="text-sm text-gray-400">Estrenos y lanzamientos</p>
              </div>
              <button
                onClick={() => toggleSetting('emailNuevoContenido')}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  settings.emailNuevoContenido ? 'bg-purple-600' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    settings.emailNuevoContenido ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Promociones</p>
                <p className="text-sm text-gray-400">Ofertas y descuentos especiales</p>
              </div>
              <button
                onClick={() => toggleSetting('emailPromociones')}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  settings.emailPromociones ? 'bg-purple-600' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    settings.emailPromociones ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Boletines</p>
                <p className="text-sm text-gray-400">Noticias y novedades de ANESMA</p>
              </div>
              <button
                onClick={() => toggleSetting('emailBoletines')}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  settings.emailBoletines ? 'bg-purple-600' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    settings.emailBoletines ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Push Notifications */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="text-4xl">🔔</div>
            <div>
              <h2 className="text-2xl font-bold text-white">Notificaciones Push</h2>
              <p className="text-sm text-gray-400">Alertas en tiempo real</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Nuevo Contenido</p>
                <p className="text-sm text-gray-400">Cuando se añade contenido nuevo</p>
              </div>
              <button
                onClick={() => toggleSetting('pushNuevoContenido')}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  settings.pushNuevoContenido ? 'bg-purple-600' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    settings.pushNuevoContenido ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Recomendaciones</p>
                <p className="text-sm text-gray-400">Sugerencias personalizadas</p>
              </div>
              <button
                onClick={() => toggleSetting('pushRecomendaciones')}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  settings.pushRecomendaciones ? 'bg-purple-600' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    settings.pushRecomendaciones ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Actividad Social</p>
                <p className="text-sm text-gray-400">Interacciones con otros usuarios</p>
              </div>
              <button
                onClick={() => toggleSetting('pushActividad')}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  settings.pushActividad ? 'bg-purple-600' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    settings.pushActividad ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* SMS Notifications */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="text-4xl">📱</div>
            <div>
              <h2 className="text-2xl font-bold text-white">Notificaciones SMS</h2>
              <p className="text-sm text-gray-400">Mensajes de texto importantes</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Alertas Importantes</p>
                <p className="text-sm text-gray-400">Solo notificaciones críticas</p>
              </div>
              <button
                onClick={() => toggleSetting('smsImportante')}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  settings.smsImportante ? 'bg-purple-600' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    settings.smsImportante ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Status Messages */}
        {saveError && (
          <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-xl mb-4">
            {saveError}
          </div>
        )}
        {saveSuccess && (
          <div className="bg-green-900/50 border border-green-500 text-green-200 px-4 py-3 rounded-xl mb-4">
            ¡Preferencias guardadas correctamente!
          </div>
        )}

        {/* Save Button */}
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isSaving ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Guardando...
            </>
          ) : (
            'Guardar Preferencias'
          )}
        </button>
      </div>
    </div>
  );
}
