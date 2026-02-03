'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { userService } from '@/services/user';
import type { UserPreferences } from '@/types/user.types';

export default function PreferenciasPage() {
  const [settings, setSettings] = useState({
    calidad: 'auto',
    autoplay: true,
    autoplayTrailer: false,
    subtitulos: 'off',
    audioIdioma: 'es',
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Load preferences from backend
  useEffect(() => {
    const loadPreferences = async () => {
      try {
        const prefs = await userService.getPreferences();
        setSettings({
          calidad: prefs.playback?.quality || 'auto',
          autoplay: prefs.playback?.autoplay ?? true,
          autoplayTrailer: false, // Not in backend type yet
          subtitulos: prefs.language === 'es' ? 'es' : 'off',
          audioIdioma: prefs.language || 'es',
        });
      } catch (error) {
        console.error('Error loading preferences:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadPreferences();
  }, []);

  // Save preferences to backend
  const handleSave = async () => {
    setIsSaving(true);
    setSaveError(null);
    setSaveSuccess(false);

    try {
      await userService.updatePreferences({
        playback: {
          autoplay: settings.autoplay,
          quality: settings.calidad,
        },
        language: settings.audioIdioma,
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Error al guardar preferencias');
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
                  Preferencias de Visualización
                </span>
              </h1>
              <p className="text-gray-400">Personaliza tu experiencia de reproducción</p>
            </div>
            <Link
              href="/perfil/configuracion"
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
            >
              Volver
            </Link>
          </div>
        </div>

        {/* Video Quality */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6 text-white">Calidad de Video</h2>
          <div className="space-y-3">
            {['auto', '4k', '1080p', '720p', '480p'].map((quality) => (
              <button
                key={quality}
                onClick={() => setSettings({ ...settings, calidad: quality })}
                className={`w-full p-4 rounded-xl text-left transition-all duration-300 ${
                  settings.calidad === quality
                    ? 'bg-purple-600 border-2 border-purple-400'
                    : 'bg-zinc-800/50 border-2 border-transparent hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-white capitalize">
                      {quality === 'auto' ? 'Automático' : quality.toUpperCase()}
                    </p>
                    <p className="text-sm text-gray-400">
                      {quality === 'auto' && 'Se ajusta según tu conexión'}
                      {quality === '4k' && 'Ultra HD - Máxima calidad'}
                      {quality === '1080p' && 'Full HD - Alta calidad'}
                      {quality === '720p' && 'HD - Buena calidad'}
                      {quality === '480p' && 'SD - Menor consumo de datos'}
                    </p>
                  </div>
                  {settings.calidad === quality && (
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Playback Settings */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6 text-white">Reproducción</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Reproducción Automática</p>
                <p className="text-sm text-gray-400">Siguiente episodio automáticamente</p>
              </div>
              <button
                onClick={() => setSettings({ ...settings, autoplay: !settings.autoplay })}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  settings.autoplay ? 'bg-purple-600' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    settings.autoplay ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-white">Avances Automáticos</p>
                <p className="text-sm text-gray-400">Reproducir tráilers al navegar</p>
              </div>
              <button
                onClick={() => setSettings({ ...settings, autoplayTrailer: !settings.autoplayTrailer })}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  settings.autoplayTrailer ? 'bg-purple-600' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    settings.autoplayTrailer ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Subtitles */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6 text-white">Subtítulos</h2>
          <div className="space-y-3">
            {[
              { value: 'off', label: 'Desactivados', desc: 'Sin subtítulos' },
              { value: 'es', label: 'Español', desc: 'Subtítulos en español' },
              { value: 'en', label: 'Inglés', desc: 'English subtitles' },
              { value: 'auto', label: 'Automático', desc: 'Según el contenido' },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setSettings({ ...settings, subtitulos: option.value })}
                className={`w-full p-4 rounded-xl text-left transition-all duration-300 ${
                  settings.subtitulos === option.value
                    ? 'bg-purple-600 border-2 border-purple-400'
                    : 'bg-zinc-800/50 border-2 border-transparent hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-white">{option.label}</p>
                    <p className="text-sm text-gray-400">{option.desc}</p>
                  </div>
                  {settings.subtitulos === option.value && (
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Audio Language */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6 text-white">Idioma de Audio</h2>
          <div className="space-y-3">
            {[
              { value: 'es', label: 'Español', desc: 'Audio en español' },
              { value: 'en', label: 'Inglés', desc: 'English audio' },
              { value: 'original', label: 'Original', desc: 'Idioma original del contenido' },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setSettings({ ...settings, audioIdioma: option.value })}
                className={`w-full p-4 rounded-xl text-left transition-all duration-300 ${
                  settings.audioIdioma === option.value
                    ? 'bg-purple-600 border-2 border-purple-400'
                    : 'bg-zinc-800/50 border-2 border-transparent hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-white">{option.label}</p>
                    <p className="text-sm text-gray-400">{option.desc}</p>
                  </div>
                  {settings.audioIdioma === option.value && (
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </button>
            ))}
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
