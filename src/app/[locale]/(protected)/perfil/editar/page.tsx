'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { userService } from '@/services/user';

export default function EditarPerfilPage() {
  // Fetch current user data
  const { user, isLoading, getCurrentUser } = useAuth();

  const [formData, setFormData] = useState({
    nombre: '',
    bio: '',
    ubicacion: '',
    sitioWeb: '',
    generosFavoritos: [] as string[],
  });

  const [selectedAvatar, setSelectedAvatar] = useState('😎');
  const [selectedColor, setSelectedColor] = useState('from-purple-600 to-blue-600');
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Initialize form with user data
  useEffect(() => {
    if (user) {
      setFormData({
        nombre: user.firstName || user.username || '',
        bio: '', // User bio not in AuthUserResponse - would need extended profile
        ubicacion: '', // Location not in AuthUserResponse
        sitioWeb: '', // Website not in AuthUserResponse
        generosFavoritos: [],
      });
      // Set avatar from user's avatar or first letter of name
      if (user.avatarUrl) {
        setSelectedAvatar('👤'); // Avatar URL exists
      } else {
        setSelectedAvatar((user.firstName?.[0] || user.username?.[0] || '👤'));
      }
    }
  }, [user]);

  // Handle form save
  const handleSave = async () => {
    setIsSaving(true);
    setSaveError(null);
    setSaveSuccess(false);

    try {
      await userService.updateCurrentUser({
        firstName: formData.nombre,
        // Note: Additional profile fields would need to be added to UpdateUserDto
      });
      setSaveSuccess(true);
      getCurrentUser(); // Refresh user data
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Error al guardar los cambios');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="w-full min-h-full bg-[#0a0a0a] text-white pt-20 sm:pt-24 pb-12 sm:pb-20 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-purple-500 mx-auto mb-4" />
          <p className="text-gray-400">Cargando perfil...</p>
        </div>
      </div>
    );
  }

  const avatarOptions = [
    '😎', '🎭', '🎨', '🎮', '🎸', '⚽', '🎬', '📚',
    '🌟', '🔥', '💎', '🎯', '🚀', '⚡', '🌈', '🎵',
  ];

  const colorOptions = [
    'from-purple-600 to-blue-600',
    'from-pink-600 to-purple-600',
    'from-red-600 to-orange-600',
    'from-green-600 to-teal-600',
    'from-blue-600 to-cyan-600',
    'from-yellow-600 to-amber-600',
  ];

  const generos = [
    'Acción', 'Aventura', 'Comedia', 'Drama', 'Sci-Fi',
    'Terror', 'Thriller', 'Romance', 'Documental', 'Anime',
  ];

  const toggleGenero = (genero: string) => {
    if (formData.generosFavoritos.includes(genero)) {
      setFormData({
        ...formData,
        generosFavoritos: formData.generosFavoritos.filter((g) => g !== genero),
      });
    } else {
      setFormData({
        ...formData,
        generosFavoritos: [...formData.generosFavoritos, genero],
      });
    }
  };

  return (
    <div className="w-full min-h-full bg-[#0a0a0a] text-white pb-8 sm:pb-12 md:pb-16 lg:pb-20">
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pt-20 sm:pt-24">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3 sm:mb-4 gap-3 sm:gap-4">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                Editar Perfil
              </span>
            </h1>
            <Link
              href="/perfil"
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 text-sm sm:text-base whitespace-nowrap"
            >
              Volver
            </Link>
          </div>
          <p className="text-zinc-400 text-sm sm:text-base">Personaliza tu perfil público</p>
        </div>

        {/* Avatar & Color Selection */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 sm:p-6 md:p-8 mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-white">Apariencia</h2>
          
          {/* Preview */}
          <div className="flex items-center gap-6 mb-6">
            <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${selectedColor} flex items-center justify-center text-5xl`}>
              {selectedAvatar}
            </div>
            <div>
              <p className="text-xl font-bold text-white">{formData.nombre}</p>
              <p className="text-gray-400">{formData.bio}</p>
            </div>
          </div>

          {/* Avatar Options */}
          <div className="mb-4 sm:mb-6">
            <p className="text-xs sm:text-sm font-semibold text-gray-400 mb-2 sm:mb-3">Selecciona un avatar</p>
            <div className="grid grid-cols-6 sm:grid-cols-8 gap-1.5 sm:gap-2">
              {avatarOptions.map((avatar) => (
                <button
                  key={avatar}
                  onClick={() => setSelectedAvatar(avatar)}
                  className={`w-12 h-12 rounded-xl text-2xl transition-all duration-300 hover:scale-110 ${
                    selectedAvatar === avatar
                      ? 'bg-purple-600 shadow-lg shadow-purple-500/50'
                      : 'bg-zinc-800 hover:bg-zinc-700'
                  }`}
                >
                  {avatar}
                </button>
              ))}
            </div>
          </div>

          {/* Color Options */}
          <div>
            <p className="text-sm font-semibold text-gray-400 mb-3">Selecciona un color</p>
            <div className="grid grid-cols-6 gap-3">
              {colorOptions.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`relative h-16 rounded-xl bg-gradient-to-br ${color} transition-all duration-300 hover:scale-105 ${
                    selectedColor === color
                      ? 'ring-4 ring-purple-500 ring-offset-2 ring-offset-black'
                      : ''
                  }`}
                >
                  {selectedColor === color && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Profile Information */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6 text-white">Información del Perfil</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-400 mb-2">
                Nombre de Usuario
              </label>
              <input
                type="text"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                maxLength={15}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:border-purple-500 focus:outline-none transition-colors"
              />
              <p className="text-xs text-gray-500 mt-1">{formData.nombre.length}/15 caracteres</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-400 mb-2">
                Biografía
              </label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                maxLength={150}
                rows={3}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:border-purple-500 focus:outline-none transition-colors resize-none"
              />
              <p className="text-xs text-gray-500 mt-1">{formData.bio.length}/150 caracteres</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-400 mb-2">
                  Ubicación
                </label>
                <input
                  type="text"
                  value={formData.ubicacion}
                  onChange={(e) => setFormData({ ...formData, ubicacion: e.target.value })}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:border-purple-500 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-400 mb-2">
                  Sitio Web
                </label>
                <input
                  type="url"
                  value={formData.sitioWeb}
                  onChange={(e) => setFormData({ ...formData, sitioWeb: e.target.value })}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:border-purple-500 focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Favorite Genres */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6 text-white">Géneros Favoritos</h2>
          <p className="text-sm text-gray-400 mb-4">Selecciona hasta 5 géneros</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {generos.map((genero) => (
              <button
                key={genero}
                onClick={() => toggleGenero(genero)}
                disabled={!formData.generosFavoritos.includes(genero) && formData.generosFavoritos.length >= 5}
                className={`px-4 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  formData.generosFavoritos.includes(genero)
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50'
                    : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700 hover:text-white'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {genero}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        {saveError && (
          <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-xl mb-4">
            {saveError}
          </div>
        )}
        {saveSuccess && (
          <div className="bg-green-900/50 border border-green-500 text-green-200 px-4 py-3 rounded-xl mb-4">
            ¡Cambios guardados correctamente!
          </div>
        )}
        <div className="flex gap-4">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSaving ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Guardando...
              </>
            ) : (
              'Guardar Cambios'
            )}
          </button>
          <Link
            href="/perfil"
            className="flex-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white py-4 rounded-xl font-bold text-lg text-center transition-all duration-300 hover:scale-105"
          >
            Cancelar
          </Link>
        </div>
      </div>
    </div>
  );
}
