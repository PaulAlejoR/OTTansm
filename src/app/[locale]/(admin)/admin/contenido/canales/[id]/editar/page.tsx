/**
 * Admin Edit Channel Page - Edición de canal desde admin
 * Route: /admin/contenido/canales/[id]/editar
 */

'use client';

import React, { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  useChannel,
  useUpdateChannelAdmin,
  useVerifyChannel,
  useMonetizeChannel,
  useDeleteChannelAdmin,
} from '@/hooks/useChannel';
import { useCategories } from '@/hooks/useCategory';
import { useUploadFile } from '@/hooks/useStorage';
import type { UpdateChannelDto, SocialLinksDto } from '@/types/channel.types';
import {
  ArrowLeft,
  Save,
  Loader2,
  User,
  FileText,
  Image,
  Link as LinkIcon,
  Globe,
  Youtube,
  Twitter,
  Instagram,
  Facebook,
  AlertCircle,
  CheckCircle,
  DollarSign,
  Shield,
  Trash2,
  ToggleLeft,
  ToggleRight,
  Tags,
  Upload,
} from 'lucide-react';

// =============================================================================
// TIPOS
// =============================================================================

interface ChannelFormData {
  name: string;
  slug: string;
  description: string;
  bio: string;
  avatarUrl: string;
  bannerUrl: string;
  isActive: boolean;
  category: string;
  // Social Links
  website: string;
  youtube: string;
  twitter: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  discord: string;
  twitch: string;
}

const initialFormData: ChannelFormData = {
  name: '',
  slug: '',
  description: '',
  bio: '',
  avatarUrl: '',
  bannerUrl: '',
  isActive: true,
  category: '',
  website: '',
  youtube: '',
  twitter: '',
  instagram: '',
  facebook: '',
  tiktok: '',
  discord: '',
  twitch: '',
};

// =============================================================================
// COMPONENTE DE INPUT
// =============================================================================

interface InputFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
  rows?: number;
  icon?: React.ReactNode;
  helpText?: string;
  disabled?: boolean;
}

function InputField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = 'text',
  required = false,
  maxLength,
  rows,
  icon,
  helpText,
  disabled = false,
}: InputFieldProps) {
  const isTextarea = rows && rows > 1;

  return (
    <div className="space-y-2">
      <label htmlFor={name} className="flex items-center gap-2 text-sm font-medium text-gray-300">
        {icon}
        {label}
        {required && <span className="text-red-400">*</span>}
      </label>
      {isTextarea ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          maxLength={maxLength}
          rows={rows}
          disabled={disabled}
          className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 disabled:cursor-not-allowed disabled:opacity-50"
        />
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          maxLength={maxLength}
          disabled={disabled}
          className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 disabled:cursor-not-allowed disabled:opacity-50"
        />
      )}
      {helpText && <p className="text-xs text-gray-500">{helpText}</p>}
      {maxLength && (
        <p className="text-right text-xs text-gray-500">
          {value.length}/{maxLength}
        </p>
      )}
    </div>
  );
}

// =============================================================================
// COMPONENTE DE PREVIEW DE IMAGEN
// =============================================================================

interface ImagePreviewProps {
  url: string;
  alt: string;
  type: 'avatar' | 'banner';
}

function ImagePreview({ url, alt, type }: ImagePreviewProps) {
  if (!url) return null;

  return (
    <div className={`mt-2 overflow-hidden rounded-lg ${type === 'banner' ? 'aspect-[3/1]' : 'h-20 w-20'}`}>
      <img
        src={url}
        alt={alt}
        className="h-full w-full object-cover"
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = 'none';
        }}
      />
    </div>
  );
}

// =============================================================================
// COMPONENTE TOGGLE
// =============================================================================

interface ToggleFieldProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  icon?: React.ReactNode;
  disabled?: boolean;
}

function ToggleField({ label, description, checked, onChange, icon, disabled = false }: ToggleFieldProps) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-gray-700 bg-gray-800 p-4">
      <div className="flex items-center gap-3">
        {icon}
        <div>
          <p className="font-medium text-white">{label}</p>
          {description && <p className="text-sm text-gray-400">{description}</p>}
        </div>
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        disabled={disabled}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
          checked ? 'bg-primary-600' : 'bg-gray-600'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}

// =============================================================================
// PÁGINA PRINCIPAL
// =============================================================================

export default function AdminEditChannelPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();

  const [formData, setFormData] = useState<ChannelFormData>(initialFormData);
  const [hasChanges, setHasChanges] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Queries
  const {
    data: channel,
    isLoading: isLoadingChannel,
    error: channelError,
  } = useChannel(id);

  const { data: categoriesResponse } = useCategories({ isActive: true });
  const categories = categoriesResponse?.data || [];

  // Mutations
  const updateMutation = useUpdateChannelAdmin();
  const verifyMutation = useVerifyChannel();
  const monetizeMutation = useMonetizeChannel();
  const deleteMutation = useDeleteChannelAdmin();
  const uploadMutation = useUploadFile();

  // Handler de carga de archivos
  const handleFileUpload = async (file: File, type: 'avatar' | 'banner') => {
    try {
      const result = await uploadMutation.mutateAsync({
        file,
        options: {
          isPublic: true,
          folder: `channels/${channel?.id}`,
        },
      });

      if (result.storageUrl) {
        setFormData((prev) => ({
          ...prev,
          [type === 'avatar' ? 'avatarUrl' : 'bannerUrl']: result.storageUrl,
        }));
        setHasChanges(true);
        setSaveSuccess(false);
      }
    } catch (error) {
      console.error(`Error uploading ${type}:`, error);
      alert(`Error al subir ${type === 'avatar' ? 'avatar' : 'banner'}`);
    }
  };

  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file, 'avatar');
    }
  };

  const handleBannerFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file, 'banner');
    }
  };

  // Cargar datos del canal en el formulario
  useEffect(() => {
    if (channel) {
      setFormData({
        name: channel.name || '',
        slug: channel.slug || '',
        description: channel.description || '',
        bio: channel.bio || '',
        avatarUrl: channel.avatarUrl || '',
        bannerUrl: channel.bannerUrl || '',
        isActive: channel.isActive ?? true,
        category: (channel.metadata?.category as string) || '',
        website: channel.socialLinks?.website || '',
        youtube: channel.socialLinks?.youtube || '',
        twitter: channel.socialLinks?.twitter || '',
        instagram: channel.socialLinks?.instagram || '',
        facebook: channel.socialLinks?.facebook || '',
        tiktok: channel.socialLinks?.tiktok || '',
        discord: channel.socialLinks?.discord || '',
        twitch: channel.socialLinks?.twitch || '',
      });
    }
  }, [channel]);

  // Handler de cambios
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setHasChanges(true);
    setSaveSuccess(false);
  };

  // Handler de submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!channel) return;

    try {
      // Helper para validar si es una URL válida
      const isValidUrl = (str: string) => {
        if (!str) return false;
        try {
          new URL(str);
          return true;
        } catch {
          return str.startsWith('http://') || str.startsWith('https://');
        }
      };

      // Construir socialLinks solo con valores no vacíos
      const socialLinks: SocialLinksDto = {};
      if (formData.website) socialLinks.website = formData.website;
      if (formData.youtube) socialLinks.youtube = formData.youtube;
      if (formData.twitter) socialLinks.twitter = formData.twitter;
      if (formData.instagram) socialLinks.instagram = formData.instagram;
      if (formData.facebook) socialLinks.facebook = formData.facebook;
      if (formData.tiktok) socialLinks.tiktok = formData.tiktok;
      if (formData.discord) socialLinks.discord = formData.discord;
      if (formData.twitch) socialLinks.twitch = formData.twitch;

      const updateData: UpdateChannelDto = {
        name: formData.name,
        slug: formData.slug,
        description: formData.description || undefined,
        bio: formData.bio || undefined,
        avatarUrl: isValidUrl(formData.avatarUrl) ? formData.avatarUrl : undefined,
        bannerUrl: isValidUrl(formData.bannerUrl) ? formData.bannerUrl : undefined,
        socialLinks: Object.keys(socialLinks).length > 0 ? socialLinks : undefined,
        metadata: formData.category ? { category: formData.category } : undefined,
      };

      await updateMutation.mutateAsync({ id: channel.id, data: updateData });
      setHasChanges(false);
      setSaveSuccess(true);

      // Ocultar mensaje de éxito después de 3 segundos
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error: unknown) {
      console.error('Error updating channel:', error);
      const errorMessage = error instanceof Error ? error.message : 'Error al actualizar el canal';
      alert(errorMessage);
    }
  };

  // Handler verificación
  const handleVerify = async () => {
    if (!channel) return;
    try {
      await verifyMutation.mutateAsync({ id: channel.id, data: { isVerified: !channel.isVerified } });
    } catch (error) {
      console.error('Error verifying channel:', error);
      alert('Error al cambiar el estado de verificación');
    }
  };

  // Handler monetización
  const handleMonetize = async () => {
    if (!channel) return;
    try {
      await monetizeMutation.mutateAsync({ id: channel.id, data: { isMonetized: !channel.isMonetized } });
    } catch (error) {
      console.error('Error monetizing channel:', error);
      alert('Error al cambiar el estado de monetización');
    }
  };

  // Handler eliminar
  const handleDelete = async () => {
    if (!channel) return;
    if (!confirm(`¿Estás ABSOLUTAMENTE seguro de eliminar el canal "${channel.name}"? Esta acción es IRREVERSIBLE.`)) {
      return;
    }

    try {
      await deleteMutation.mutateAsync(channel.id);
      router.push('/admin/contenido/canales');
    } catch (error) {
      console.error('Error deleting channel:', error);
      alert('Error al eliminar el canal');
    }
  };

  // Loading state
  if (isLoadingChannel) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary-500" />
          <p className="mt-4 text-gray-400">Cargando canal...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (channelError || !channel) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <AlertCircle className="mx-auto h-12 w-12 text-red-500" />
          <h1 className="mt-4 text-2xl font-bold text-white">Canal no encontrado</h1>
          <p className="mt-2 text-gray-400">El canal que buscas no existe.</p>
          <Link
            href="/admin/contenido/canales"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary-600 px-6 py-3 font-medium text-white transition-colors hover:bg-primary-700"
          >
            <ArrowLeft className="h-5 w-5" />
            Volver a Canales
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/admin/contenido/canales"
              className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-800 hover:text-white"
            >
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-white">Editar Canal</h1>
              <p className="text-gray-400">{channel.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Indicador de cambios */}
            {hasChanges && (
              <span className="rounded-full bg-yellow-900/50 px-3 py-1 text-sm text-yellow-400">
                Cambios sin guardar
              </span>
            )}

            {/* Mensaje de éxito */}
            {saveSuccess && (
              <span className="flex items-center gap-2 rounded-full bg-green-900/50 px-3 py-1 text-sm text-green-400">
                <CheckCircle className="h-4 w-4" />
                Guardado
              </span>
            )}

            {/* Badges de estado */}
            {channel.isVerified && (
              <span className="flex items-center gap-1 rounded-full bg-blue-900/50 px-3 py-1 text-sm text-blue-400">
                <CheckCircle className="h-4 w-4" />
                Verificado
              </span>
            )}
            {channel.isMonetized && (
              <span className="flex items-center gap-1 rounded-full bg-green-900/50 px-3 py-1 text-sm text-green-400">
                <DollarSign className="h-4 w-4" />
                Monetizado
              </span>
            )}
          </div>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Formulario Principal */}
        <form onSubmit={handleSubmit} className="space-y-8 lg:col-span-2">
          {/* Sección: Información Básica */}
          <section className="rounded-xl border border-gray-800 bg-gray-900 p-6">
            <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold text-white">
              <User className="h-5 w-5 text-primary-500" />
              Información Básica
            </h2>

            <div className="space-y-6">
              <InputField
                label="Nombre del Canal"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Mi Canal Increíble"
                required
                maxLength={100}
                helpText="El nombre que verán los usuarios (2-100 caracteres)"
              />

              <InputField
                label="Slug (URL)"
                name="slug"
                value={formData.slug}
                onChange={handleChange}
                placeholder="mi-canal-increible"
                required
                helpText="Se usará en la URL: /canales/tu-slug"
              />

              <InputField
                label="Bio"
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Una breve descripción del canal..."
                maxLength={500}
                rows={2}
                helpText="Descripción corta para vistas previas"
              />

              {/* Selector de Categoría */}
              <div className="space-y-2">
                <label htmlFor="category" className="flex items-center gap-2 text-sm font-medium text-gray-300">
                  <Tags className="h-4 w-4" />
                  Categoría
                  <span className="text-xs font-normal text-gray-500">(Opcional)</span>
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white transition-colors focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                >
                  <option value="">Sin categoría</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.slug}>
                      {category.name}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-gray-500">Selecciona la categoría que mejor describe tu canal (opcional)</p>
              </div>

              <InputField
                label="Descripción"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Descripción detallada del canal..."
                maxLength={5000}
                rows={5}
                icon={<FileText className="h-4 w-4" />}
                helpText="Descripción completa del canal"
              />
            </div>
          </section>

          {/* Sección: Imágenes */}
          <section className="rounded-xl border border-gray-800 bg-gray-900 p-6">
            <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold text-white">
              <Image className="h-5 w-5 text-primary-500" />
              Imágenes del Canal
            </h2>

            <div className="space-y-6">
              <div>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
                    <Upload className="h-4 w-4" />
                    Avatar del Canal
                  </label>
                  <div className="flex gap-4">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarFileChange}
                      disabled={uploadMutation.isPending}
                      className="flex-1 rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white file:mr-4 file:rounded-lg file:border-0 file:bg-primary-600 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-primary-700 disabled:opacity-50"
                    />
                  </div>
                  <InputField
                    label="O ingresa la ruta manualmente"
                    name="avatarUrl"
                    value={formData.avatarUrl}
                    onChange={handleChange}
                    type="text"
                    placeholder="/image/avatar.jpg"
                    helpText="Imagen cuadrada (mínimo 200x200px)"
                  />
                </div>
                {uploadMutation.isPending && (
                  <div className="mt-2 flex items-center gap-2 text-sm text-blue-400">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Subiendo imagen...
                  </div>
                )}
                <ImagePreview url={formData.avatarUrl} alt="Avatar preview" type="avatar" />
              </div>

              <div>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
                    <Upload className="h-4 w-4" />
                    Banner del Canal
                  </label>
                  <div className="flex gap-4">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleBannerFileChange}
                      disabled={uploadMutation.isPending}
                      className="flex-1 rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white file:mr-4 file:rounded-lg file:border-0 file:bg-primary-600 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-primary-700 disabled:opacity-50"
                    />
                  </div>
                  <InputField
                    label="O ingresa la ruta manualmente"
                    name="bannerUrl"
                    value={formData.bannerUrl}
                    onChange={handleChange}
                    type="text"
                    placeholder="/image/banner.jpg"
                    helpText="Relación 3:1 recomendada (mínimo 1200x400px)"
                  />
                </div>
                {uploadMutation.isPending && (
                  <div className="mt-2 flex items-center gap-2 text-sm text-blue-400">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Subiendo imagen...
                  </div>
                )}
                <ImagePreview url={formData.bannerUrl} alt="Banner preview" type="banner" />
              </div>
            </div>
          </section>

          {/* Sección: Redes Sociales */}
          <section className="rounded-xl border border-gray-800 bg-gray-900 p-6">
            <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold text-white">
              <LinkIcon className="h-5 w-5 text-primary-500" />
              Enlaces y Redes Sociales
            </h2>

            <div className="grid gap-6 md:grid-cols-2">
              <InputField
                label="Sitio Web"
                name="website"
                value={formData.website}
                onChange={handleChange}
                type="url"
                placeholder="https://mi-sitio.com"
                icon={<Globe className="h-4 w-4" />}
              />

              <InputField
                label="YouTube"
                name="youtube"
                value={formData.youtube}
                onChange={handleChange}
                type="url"
                placeholder="https://youtube.com/@canal"
                icon={<Youtube className="h-4 w-4" />}
              />

              <InputField
                label="Twitter/X"
                name="twitter"
                value={formData.twitter}
                onChange={handleChange}
                type="url"
                placeholder="https://twitter.com/canal"
                icon={<Twitter className="h-4 w-4" />}
              />

              <InputField
                label="Instagram"
                name="instagram"
                value={formData.instagram}
                onChange={handleChange}
                type="url"
                placeholder="https://instagram.com/canal"
                icon={<Instagram className="h-4 w-4" />}
              />

              <InputField
                label="Facebook"
                name="facebook"
                value={formData.facebook}
                onChange={handleChange}
                type="url"
                placeholder="https://facebook.com/canal"
                icon={<Facebook className="h-4 w-4" />}
              />

              <InputField
                label="TikTok"
                name="tiktok"
                value={formData.tiktok}
                onChange={handleChange}
                type="url"
                placeholder="https://tiktok.com/@canal"
              />

              <InputField
                label="Discord"
                name="discord"
                value={formData.discord}
                onChange={handleChange}
                type="url"
                placeholder="https://discord.gg/servidor"
              />

              <InputField
                label="Twitch"
                name="twitch"
                value={formData.twitch}
                onChange={handleChange}
                type="url"
                placeholder="https://twitch.tv/canal"
              />
            </div>
          </section>

          {/* Botones de guardar */}
          <div className="flex items-center justify-between rounded-xl border border-gray-800 bg-gray-900 p-6">
            <Link
              href="/admin/contenido/canales"
              className="rounded-lg border border-gray-700 px-6 py-3 text-gray-300 transition-colors hover:bg-gray-800"
            >
              Cancelar
            </Link>

            <button
              type="submit"
              disabled={updateMutation.isPending || !hasChanges}
              className="flex items-center gap-2 rounded-lg bg-primary-600 px-6 py-3 font-medium text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {updateMutation.isPending ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Guardando...
                </>
              ) : (
                <>
                  <Save className="h-5 w-5" />
                  Guardar Cambios
                </>
              )}
            </button>
          </div>
        </form>

        {/* Panel Lateral - Acciones Admin */}
        <aside className="space-y-6">
          {/* Info del Canal */}
          <section className="rounded-xl border border-gray-800 bg-gray-900 p-6">
            <h3 className="mb-4 font-semibold text-white">Información</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">ID</span>
                <span className="font-mono text-gray-300">{channel.id.slice(0, 8)}...</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Suscriptores</span>
                <span className="text-white">{channel.subscribersCount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Videos</span>
                <span className="text-white">{channel.videosCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Vistas Totales</span>
                <span className="text-white">{channel.totalViews.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Creado</span>
                <span className="text-white">{new Date(channel.createdAt).toLocaleDateString('es')}</span>
              </div>
              {channel.user && (
                <div className="mt-4 border-t border-gray-800 pt-4">
                  <span className="text-gray-400">Propietario</span>
                  <p className="mt-1 text-white">{channel.user.username}</p>
                  <p className="text-xs text-gray-500">{channel.user.email}</p>
                </div>
              )}
            </div>
          </section>

          {/* Acciones de Admin */}
          <section className="rounded-xl border border-gray-800 bg-gray-900 p-6">
            <h3 className="mb-4 font-semibold text-white">Acciones de Admin</h3>
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleVerify}
                disabled={verifyMutation.isPending}
                className={`flex w-full items-center justify-between rounded-lg px-4 py-3 transition-colors ${
                  channel.isVerified
                    ? 'bg-blue-900/30 text-blue-400 hover:bg-blue-900/50'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  {channel.isVerified ? 'Verificado' : 'No Verificado'}
                </span>
                {verifyMutation.isPending ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : channel.isVerified ? (
                  <ToggleRight className="h-6 w-6" />
                ) : (
                  <ToggleLeft className="h-6 w-6" />
                )}
              </button>

              <button
                type="button"
                onClick={handleMonetize}
                disabled={monetizeMutation.isPending}
                className={`flex w-full items-center justify-between rounded-lg px-4 py-3 transition-colors ${
                  channel.isMonetized
                    ? 'bg-green-900/30 text-green-400 hover:bg-green-900/50'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <span className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  {channel.isMonetized ? 'Monetizado' : 'Sin Monetizar'}
                </span>
                {monetizeMutation.isPending ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : channel.isMonetized ? (
                  <ToggleRight className="h-6 w-6" />
                ) : (
                  <ToggleLeft className="h-6 w-6" />
                )}
              </button>
            </div>
          </section>

          {/* Zona de Peligro */}
          <section className="rounded-xl border border-red-900/50 bg-red-950/20 p-6">
            <h3 className="mb-4 font-semibold text-red-400">Zona de Peligro</h3>
            <p className="mb-4 text-sm text-gray-400">
              Esta acción es irreversible.
            </p>
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-700 bg-red-900/30 px-4 py-3 text-red-400 transition-colors hover:bg-red-900/50 disabled:opacity-50"
            >
              {deleteMutation.isPending ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Trash2 className="h-5 w-5" />
              )}
              Eliminar Canal
            </button>
          </section>
        </aside>
      </div>
    </div>
  );
}
