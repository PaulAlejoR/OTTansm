/**
 * Edit Channel Page - Edición de canal por el propietario
 * Route: /canales/[canalId]/editar
 */

'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  useChannelBySlug,
  useUpdateChannel,
} from '@/hooks/useChannel';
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
          className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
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
          className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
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
// PÁGINA PRINCIPAL
// =============================================================================

export default function EditChannelPage() {
  const params = useParams();
  const router = useRouter();
  const canalId = params.canalId as string;

  const [formData, setFormData] = useState<ChannelFormData>(initialFormData);
  const [hasChanges, setHasChanges] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Queries
  const {
    data: channel,
    isLoading: isLoadingChannel,
    error: channelError,
  } = useChannelBySlug(canalId);

  // Mutations
  const updateMutation = useUpdateChannel();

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
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
        avatarUrl: formData.avatarUrl || undefined,
        bannerUrl: formData.bannerUrl || undefined,
        socialLinks: Object.keys(socialLinks).length > 0 ? socialLinks : undefined,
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

  // Loading state
  if (isLoadingChannel) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-950">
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
      <div className="flex min-h-screen items-center justify-center bg-gray-950">
        <div className="text-center">
          <AlertCircle className="mx-auto h-12 w-12 text-red-500" />
          <h1 className="mt-4 text-2xl font-bold text-white">Canal no encontrado</h1>
          <p className="mt-2 text-gray-400">El canal que buscas no existe o no tienes permisos para editarlo.</p>
          <Link
            href="/canales"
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
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href={`/canales/${canalId}`}
                className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-800 hover:text-white"
              >
                <ArrowLeft className="h-6 w-6" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-white">Editar Canal</h1>
                <p className="text-gray-400">{channel.name}</p>
              </div>
            </div>

            {/* Indicador de cambios no guardados */}
            {hasChanges && (
              <span className="rounded-full bg-yellow-900/50 px-3 py-1 text-sm text-yellow-400">
                Cambios sin guardar
              </span>
            )}

            {/* Mensaje de éxito */}
            {saveSuccess && (
              <span className="flex items-center gap-2 rounded-full bg-green-900/50 px-3 py-1 text-sm text-green-400">
                <CheckCircle className="h-4 w-4" />
                Guardado exitosamente
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Formulario */}
      <main className="container mx-auto px-4 py-8">
        <form onSubmit={handleSubmit} className="mx-auto max-w-3xl space-y-8">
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
                placeholder="Una breve descripción de tu canal..."
                maxLength={500}
                rows={2}
                helpText="Una descripción corta que aparecerá en las vistas previas"
              />

              <InputField
                label="Descripción"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Descripción detallada de tu canal, qué tipo de contenido creas, etc."
                maxLength={5000}
                rows={5}
                icon={<FileText className="h-4 w-4" />}
                helpText="Describe tu canal en detalle"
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
                <InputField
                  label="URL del Avatar"
                  name="avatarUrl"
                  value={formData.avatarUrl}
                  onChange={handleChange}
                  type="url"
                  placeholder="https://ejemplo.com/mi-avatar.jpg"
                  helpText="Imagen cuadrada recomendada (mínimo 200x200px)"
                />
                <ImagePreview url={formData.avatarUrl} alt="Avatar preview" type="avatar" />
              </div>

              <div>
                <InputField
                  label="URL del Banner"
                  name="bannerUrl"
                  value={formData.bannerUrl}
                  onChange={handleChange}
                  type="url"
                  placeholder="https://ejemplo.com/mi-banner.jpg"
                  helpText="Relación de aspecto 3:1 recomendada (mínimo 1200x400px)"
                />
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
                placeholder="https://youtube.com/@micanal"
                icon={<Youtube className="h-4 w-4" />}
              />

              <InputField
                label="Twitter/X"
                name="twitter"
                value={formData.twitter}
                onChange={handleChange}
                type="url"
                placeholder="https://twitter.com/micanal"
                icon={<Twitter className="h-4 w-4" />}
              />

              <InputField
                label="Instagram"
                name="instagram"
                value={formData.instagram}
                onChange={handleChange}
                type="url"
                placeholder="https://instagram.com/micanal"
                icon={<Instagram className="h-4 w-4" />}
              />

              <InputField
                label="Facebook"
                name="facebook"
                value={formData.facebook}
                onChange={handleChange}
                type="url"
                placeholder="https://facebook.com/micanal"
                icon={<Facebook className="h-4 w-4" />}
              />

              <InputField
                label="TikTok"
                name="tiktok"
                value={formData.tiktok}
                onChange={handleChange}
                type="url"
                placeholder="https://tiktok.com/@micanal"
              />

              <InputField
                label="Discord"
                name="discord"
                value={formData.discord}
                onChange={handleChange}
                type="url"
                placeholder="https://discord.gg/miservidor"
              />

              <InputField
                label="Twitch"
                name="twitch"
                value={formData.twitch}
                onChange={handleChange}
                type="url"
                placeholder="https://twitch.tv/micanal"
              />
            </div>
          </section>

          {/* Botones de acción */}
          <div className="flex items-center justify-between rounded-xl border border-gray-800 bg-gray-900 p-6">
            <Link
              href={`/canales/${canalId}`}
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

          {/* Zona de peligro */}
          <section className="rounded-xl border border-red-900/50 bg-red-950/20 p-6">
            <h2 className="mb-4 text-lg font-semibold text-red-400">Zona de Peligro</h2>
            <p className="mb-4 text-sm text-gray-400">
              Estas acciones son irreversibles. Procede con precaución.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                className="rounded-lg border border-red-700 px-4 py-2 text-red-400 transition-colors hover:bg-red-900/30"
                onClick={() => {
                  if (confirm('¿Estás seguro de que deseas desactivar tu canal? Tu contenido dejará de ser visible.')) {
                    // Implementar desactivación
                    alert('Funcionalidad pendiente de implementar');
                  }
                }}
              >
                Desactivar Canal
              </button>
              <button
                type="button"
                className="rounded-lg border border-red-700 bg-red-900/30 px-4 py-2 text-red-400 transition-colors hover:bg-red-900/50"
                onClick={() => {
                  if (confirm('¿Estás ABSOLUTAMENTE seguro? Esta acción eliminará permanentemente tu canal y todo su contenido.')) {
                    // Implementar eliminación
                    alert('Funcionalidad pendiente de implementar');
                  }
                }}
              >
                Eliminar Canal
              </button>
            </div>
          </section>
        </form>
      </main>
    </div>
  );
}
