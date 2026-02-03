'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { userService } from '@/services/user';
import type { UserPreferences } from '@/types/user.types';

export default function PrivacidadPage() {
  const [settings, setSettings] = useState({
    perfilPublico: false,
    mostrarActividad: true,
    mostrarListas: false,
    permitirSeguimiento: true,
    compartirDatos: false,
    publicidadPersonalizada: true,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Load privacy settings from backend
  useEffect(() => {
    const loadPrivacySettings = async () => {
      try {
        const prefs = await userService.getPreferences();
        setSettings({
          perfilPublico: prefs.privacy?.profileVisibility === 'public',
          mostrarActividad: prefs.privacy?.showWatchHistory ?? true,
          mostrarListas: prefs.privacy?.showPlaylists ?? false,
          permitirSeguimiento: true, // Default, not in backend type yet
          compartirDatos: false, // Default, not in backend type yet
          publicidadPersonalizada: true, // Default, not in backend type yet
        });
      } catch (error) {
        console.error('Error loading privacy settings:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadPrivacySettings();
  }, []);

  // Save privacy settings to backend
  const handleSave = async () => {
    setIsSaving(true);
    setSaveError(null);
    setSaveSuccess(false);

    try {
      await userService.updatePreferences({
        privacy: {
          profileVisibility: settings.perfilPublico ? 'public' : 'private',
          showWatchHistory: settings.mostrarActividad,
          showPlaylists: settings.mostrarListas,
        },
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Error al guardar configuración');
    } finally {
      setIsSaving(false);
    }
  };

  const toggleSetting = (key: string) => {
    setSettings({ ...settings, [key]: !settings[key as keyof typeof settings] });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-white pt-24 pb-20 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-purple-500 mx-auto mb-4" />
          <p className="text-gray-400">Cargando configuración de privacidad...</p>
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
                  Privacidad
                </span>
              </h1>
              <p className="text-gray-400">Controla quién puede ver tu actividad</p>
            </div>
            <Link
              href="/perfil/configuracion"
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
            >
              Volver
            </Link>
          </div>
        </div>

        {/* Profile Privacy */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6 text-white">Perfil</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Perfil Público</p>
                <p className="text-sm text-gray-400">Permite que otros usuarios vean tu perfil</p>
              </div>
              <button
                onClick={() => toggleSetting('perfilPublico')}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  settings.perfilPublico ? 'bg-purple-600' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    settings.perfilPublico ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Mostrar Actividad</p>
                <p className="text-sm text-gray-400">Otros pueden ver qué estás viendo</p>
              </div>
              <button
                onClick={() => toggleSetting('mostrarActividad')}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  settings.mostrarActividad ? 'bg-purple-600' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    settings.mostrarActividad ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Mostrar Listas Públicas</p>
                <p className="text-sm text-gray-400">Permite que vean tus listas públicas</p>
              </div>
              <button
                onClick={() => toggleSetting('mostrarListas')}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  settings.mostrarListas ? 'bg-purple-600' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    settings.mostrarListas ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Data & Tracking */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6 text-white">Datos y Seguimiento</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Permitir Seguimiento</p>
                <p className="text-sm text-gray-400">Para mejorar recomendaciones</p>
              </div>
              <button
                onClick={() => toggleSetting('permitirSeguimiento')}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  settings.permitirSeguimiento ? 'bg-purple-600' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    settings.permitirSeguimiento ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Compartir Datos de Uso</p>
                <p className="text-sm text-gray-400">Con socios para análisis</p>
              </div>
              <button
                onClick={() => toggleSetting('compartirDatos')}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  settings.compartirDatos ? 'bg-purple-600' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    settings.compartirDatos ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Publicidad Personalizada</p>
                <p className="text-sm text-gray-400">Anuncios basados en tus intereses</p>
              </div>
              <button
                onClick={() => toggleSetting('publicidadPersonalizada')}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  settings.publicidadPersonalizada ? 'bg-purple-600' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    settings.publicidadPersonalizada ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Privacy Actions */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6 text-white">Acciones de Privacidad</h2>
          <div className="space-y-4">
            <button className="w-full bg-zinc-800 hover:bg-zinc-700 text-white py-4 rounded-xl font-semibold transition-all duration-300 text-left px-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">Ver Datos Recopilados</p>
                  <p className="text-sm text-gray-400">Revisa qué información tenemos</p>
                </div>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>

            <button className="w-full bg-zinc-800 hover:bg-zinc-700 text-white py-4 rounded-xl font-semibold transition-all duration-300 text-left px-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">Solicitar Eliminación de Datos</p>
                  <p className="text-sm text-gray-400">Elimina tu información personal</p>
                </div>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
            </button>

            <button className="w-full bg-zinc-800 hover:bg-zinc-700 text-white py-4 rounded-xl font-semibold transition-all duration-300 text-left px-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">Política de Privacidad</p>
                  <p className="text-sm text-gray-400">Lee nuestras políticas completas</p>
                </div>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
            </button>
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
            ¡Configuración guardada correctamente!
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
            'Guardar Configuración'
          )}
        </button>
      </div>
    </div>
  );
}
