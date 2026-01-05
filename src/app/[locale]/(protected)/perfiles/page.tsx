'use client';

import Link from 'next/link';
import { useState } from 'react';

interface Profile {
  id: string;
  name: string;
  avatar: string;
  color: string;
  isKids: boolean;
  isMain: boolean;
}

export default function PerfilesPage() {
  const [profiles, setProfiles] = useState<Profile[]>([
    {
      id: '1',
      name: 'Fabrizzio',
      avatar: 'F',
      color: '#1E88E5',
      isKids: false,
      isMain: true,
    },
    {
      id: '2',
      name: 'Niños',
      avatar: '👶',
      color: '#4CAF50',
      isKids: true,
      isMain: false,
    },
    {
      id: '3',
      name: 'Mamá',
      avatar: '👩',
      color: '#FFC107',
      isKids: false,
      isMain: false,
    },
    {
      id: '4',
      name: 'Beto',
      avatar: '👨',
      color: '#9C27B0',
      isKids: false,
      isMain: false,
    },
  ]);

  const [isEditing, setIsEditing] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProfile, setEditingProfile] = useState<Profile | null>(null);
  const [newProfile, setNewProfile] = useState({
    name: '',
    avatar: '',
    color: '#1E88E5',
    isKids: false,
  });

  const avatarOptions = ['😀', '😎', '🤓', '😇', '🥳', '🤩', '😍', '🤗', '👶', '👧', '👨', '👩', '🧒', '👴', '👵', '🐶', '🐱', '🦊', '🐻', '🐼', '🦁', '🐯'];
  const colorOptions = ['#1E88E5', '#4CAF50', '#FFC107', '#9C27B0', '#F44336', '#FF5722', '#3F51B5', '#00BCD4', '#8BC34A', '#CDDC39', '#FF9800', '#795548'];

  const handleAddProfile = () => {
    if (newProfile.name.trim()) {
      const profile: Profile = {
        id: Date.now().toString(),
        name: newProfile.name,
        avatar: newProfile.avatar || newProfile.name.charAt(0).toUpperCase(),
        color: newProfile.color,
        isKids: newProfile.isKids,
        isMain: false,
      };
      setProfiles([...profiles, profile]);
      setNewProfile({ name: '', avatar: '', color: '#1E88E5', isKids: false });
      setShowAddModal(false);
    }
  };

  const handleEditProfile = (profile: Profile) => {
    setEditingProfile(profile);
    setShowAddModal(true);
  };

  const handleUpdateProfile = () => {
    if (editingProfile && editingProfile.name.trim()) {
      setProfiles(profiles.map(p => p.id === editingProfile.id ? editingProfile : p));
      setEditingProfile(null);
      setShowAddModal(false);
    }
  };

  const handleDeleteProfile = (id: string) => {
    if (profiles.length > 1 && !profiles.find(p => p.id === id)?.isMain) {
      setProfiles(profiles.filter(p => p.id !== id));
    }
  };

  const ProfileCard = ({ profile }: { profile: Profile }) => (
    <div className="group relative">
      <div className="relative">
        {/* Avatar */}
        <div
          className="relative rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 cursor-pointer"
          style={{
            aspectRatio: '1',
            backgroundColor: profile.color,
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center text-white text-6xl font-bold">
            {profile.avatar}
          </div>
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button
              onClick={() => handleEditProfile(profile)}
              className="bg-white hover:bg-gray-100 text-black p-3 rounded-full transition-all duration-300 hover:scale-110"
              title="Editar perfil"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
            {!profile.isMain && (
              <button
                onClick={() => handleDeleteProfile(profile.id)}
                className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
                title="Eliminar perfil"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            )}
          </div>

          {/* Badges */}
          {profile.isMain && (
            <div className="absolute top-3 right-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              Principal
            </div>
          )}
          {profile.isKids && (
            <div className="absolute top-3 left-3 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              Niños
            </div>
          )}
        </div>

        {/* Name */}
        <div className="mt-4 text-center">
          <h3 className="text-xl font-semibold text-white group-hover:text-purple-400 transition-colors">
            {profile.name}
          </h3>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full min-h-full bg-[#0a0a0a] text-white pb-8 sm:pb-12 md:pb-16 lg:pb-20">
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pt-20 sm:pt-24">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
              ¿Quién está viendo?
            </span>
          </h1>
          <p className="text-zinc-400 text-base sm:text-lg">
            Administra los perfiles de tu cuenta
          </p>
        </div>

        {/* Edit Mode Toggle */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl font-semibold transition-all duration-300 text-sm sm:text-base ${
              isEditing
                ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-lg shadow-red-500/50'
                : 'bg-zinc-900 text-gray-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
            }`}
          >
            {isEditing ? 'Terminar edición' : 'Administrar perfiles'}
          </button>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-12">
          {profiles.map((profile) => (
            <ProfileCard key={profile.id} profile={profile} />
          ))}

          {/* Add Profile Card */}
          {profiles.length < 5 && (
            <div
              onClick={() => {
                setEditingProfile(null);
                setNewProfile({ name: '', avatar: '', color: '#1E88E5', isKids: false });
                setShowAddModal(true);
              }}
              className="group cursor-pointer"
            >
              <div
                className="relative rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 bg-zinc-900 border-2 border-dashed border-zinc-700 hover:border-purple-500"
                style={{ aspectRatio: '1' }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="bg-zinc-800 group-hover:bg-purple-600 rounded-full p-6 transition-colors">
                    <svg className="w-12 h-12 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="mt-4 text-center">
                <h3 className="text-xl font-semibold text-gray-400 group-hover:text-purple-400 transition-colors">
                  Agregar perfil
                </h3>
              </div>
            </div>
          )}
        </div>

        {/* Back Button */}
        <div className="flex justify-center">
          <Link
            href="/inicio"
            className="bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
          >
            Continuar
          </Link>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 rounded-2xl p-8 max-w-2xl w-full border border-zinc-800 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-white">
                {editingProfile ? 'Editar perfil' : 'Agregar perfil'}
              </h2>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setEditingProfile(null);
                }}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-6">
              {/* Name Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-400 mb-2">
                  Nombre del perfil
                </label>
                <input
                  type="text"
                  value={editingProfile ? editingProfile.name : newProfile.name}
                  onChange={(e) => {
                    if (editingProfile) {
                      setEditingProfile({ ...editingProfile, name: e.target.value });
                    } else {
                      setNewProfile({ ...newProfile, name: e.target.value });
                    }
                  }}
                  placeholder="Ingresa un nombre"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  maxLength={15}
                />
              </div>

              {/* Avatar Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-400 mb-2">
                  Avatar
                </label>
                <div className="grid grid-cols-11 gap-2">
                  {avatarOptions.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => {
                        if (editingProfile) {
                          setEditingProfile({ ...editingProfile, avatar: emoji });
                        } else {
                          setNewProfile({ ...newProfile, avatar: emoji });
                        }
                      }}
                      className={`aspect-square rounded-lg text-2xl flex items-center justify-center transition-all duration-300 ${
                        (editingProfile ? editingProfile.avatar : newProfile.avatar) === emoji
                          ? 'bg-purple-600 scale-110'
                          : 'bg-zinc-800 hover:bg-zinc-700'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-400 mb-2">
                  Color
                </label>
                <div className="grid grid-cols-12 gap-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color}
                      onClick={() => {
                        if (editingProfile) {
                          setEditingProfile({ ...editingProfile, color });
                        } else {
                          setNewProfile({ ...newProfile, color });
                        }
                      }}
                      className={`aspect-square rounded-lg transition-all duration-300 ${
                        (editingProfile ? editingProfile.color : newProfile.color) === color
                          ? 'scale-110 ring-4 ring-white'
                          : 'hover:scale-105'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Kids Toggle */}
              <div>
                <label className="flex items-center justify-between cursor-pointer bg-zinc-800 rounded-xl p-4">
                  <div>
                    <div className="font-semibold text-white mb-1">Perfil infantil</div>
                    <div className="text-sm text-gray-400">Contenido apropiado para niños</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={editingProfile ? editingProfile.isKids : newProfile.isKids}
                    onChange={(e) => {
                      if (editingProfile) {
                        setEditingProfile({ ...editingProfile, isKids: e.target.checked });
                      } else {
                        setNewProfile({ ...newProfile, isKids: e.target.checked });
                      }
                    }}
                    className="w-6 h-6 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
                  />
                </label>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setEditingProfile(null);
                  }}
                  className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300"
                >
                  Cancelar
                </button>
                <button
                  onClick={editingProfile ? handleUpdateProfile : handleAddProfile}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-purple-500/50"
                >
                  {editingProfile ? 'Guardar cambios' : 'Crear perfil'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}