/**
 * Admin Create Channel Page - Crear nuevo canal desde admin
 * Route: /admin/contenido/canales/crear
 */

'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCreateChannel } from '@/hooks/useChannel';
import type { CreateChannelDto, SocialLinksDto } from '@/types/channel.types';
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
  Sparkles,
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
  const [error, setError] = useState(false);

  if (!url || error) return null;

  return (
    <div className={`mt-2 overflow-hidden rounded-lg border border-gray-700 ${type === 'banner' ? 'aspect-[3/1]' : 'h-20 w-20'}`}>
      <img
        src={url}
        alt={alt}
        className="h-full w-full object-cover"
        onError={() => setError(true)}
      />
    </div>
  );
}

// =============================================================================
// GENERADOR DE SLUG
// =============================================================================

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remover acentos
    .replace(/[^a-z0-9\s-]/g, '') // Solo alfanuméricos, espacios y guiones
    .replace(/\s+/g, '-') // Espacios a guiones
    .replace(/-+/g, '-') // Múltiples guiones a uno
    .replace(/^-|-$/g, ''); // Remover guiones al inicio/final
}

// =============================================================================
// PÁGINA PRINCIPAL
// =============================================================================

export default function AdminCreateChannelPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<ChannelFormData>(initialFormData);
  const [autoSlug, setAutoSlug] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);

  // Mutation
  const createMutation = useCreateChannel();

  // Handler de cambios
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    setFormData((prev) => {
      const newData = { ...prev, [name]: value };
      
      // Auto-generar slug cuando cambia el nombre
      if (name === 'name' && autoSlug) {
        newData.slug = generateSlug(value);
      }
      
      // Si el usuario edita el slug manualmente, desactivar auto-slug
      if (name === 'slug') {
        setAutoSlug(false);
      }
      
      return newData;
    });
    
    setFormError(null);
  };

  // Validación
  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      setFormError('El nombre del canal es obligatorio');
      return false;
    }
    if (formData.name.length < 2) {
      setFormError('El nombre debe tener al menos 2 caracteres');
      return false;
    }
    if (!formData.slug.trim()) {
      setFormError('El slug es obligatorio');
      return false;
    }
    if (!/^[a-z0-9-]+$/.test(formData.slug)) {
      setFormError('El slug solo puede contener letras minúsculas, números y guiones');
      return false;
    }
    return true;
  };

  // Handler de submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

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

      const createData: CreateChannelDto = {
        name: formData.name.trim(),
        slug: formData.slug.trim(),
        description: formData.description.trim() || undefined,
        bio: formData.bio.trim() || undefined,
        avatarUrl: formData.avatarUrl.trim() || undefined,
        bannerUrl: formData.bannerUrl.trim() || undefined,
        socialLinks: Object.keys(socialLinks).length > 0 ? socialLinks : undefined,
      };

      const newChannel = await createMutation.mutateAsync(createData);
      
      // Redirigir a la página de edición del nuevo canal
      router.push(`/admin/contenido/canales/${newChannel.id}/editar`);
    } catch (error: unknown) {
      console.error('Error creating channel:', error);
      const errorMessage = error instanceof Error ? error.message : 'Error al crear el canal';
      setFormError(errorMessage);
    }
  };

  // Reset form
  const handleReset = () => {
    setFormData(initialFormData);
    setAutoSlug(true);
    setFormError(null);
  };

  return (
    <div className="min-h-screen px-4 py-8 lg:px-8">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/contenido/canales"
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-800 hover:text-white"
          >
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-bold text-white">
              <Sparkles className="h-7 w-7 text-primary-500" />
              Crear Nuevo Canal
            </h1>
            <p className="text-gray-400">Completa la información para crear un nuevo canal</p>
          </div>
        </div>
      </header>

      {/* Error global */}
      {formError && (
        <div className="mb-6 flex items-center gap-3 rounded-lg border border-red-800 bg-red-900/30 p-4 text-red-400">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <p>{formError}</p>
        </div>
      )}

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

            <div>
              <InputField
                label="Slug (URL)"
                name="slug"
                value={formData.slug}
                onChange={handleChange}
                placeholder="mi-canal-increible"
                required
                helpText={`Se usará en la URL: /canales/${formData.slug || 'tu-slug'}`}
              />
              {autoSlug && formData.name && (
                <p className="mt-1 text-xs text-primary-400">
                  ✨ Generado automáticamente desde el nombre
                </p>
              )}
            </div>

            <InputField
              label="Bio"
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              placeholder="Una breve descripción del canal que aparecerá en las tarjetas..."
              maxLength={500}
              rows={2}
              helpText="Descripción corta para vistas previas (máx. 500 caracteres)"
            />

            <InputField
              label="Descripción Completa"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Descripción detallada del canal, qué tipo de contenido ofrece, para quién es, etc."
              maxLength={5000}
              rows={5}
              icon={<FileText className="h-4 w-4" />}
              helpText="Descripción completa que se muestra en la página del canal"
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
                placeholder="https://ejemplo.com/avatar.jpg"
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
                placeholder="https://ejemplo.com/banner.jpg"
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
            <span className="text-sm font-normal text-gray-500">(Opcional)</span>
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

        {/* Botones de acción */}
        <div className="flex items-center justify-between rounded-xl border border-gray-800 bg-gray-900 p-6">
          <div className="flex gap-3">
            <Link
              href="/admin/contenido/canales"
              className="rounded-lg border border-gray-700 px-6 py-3 text-gray-300 transition-colors hover:bg-gray-800"
            >
              Cancelar
            </Link>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-gray-700 px-6 py-3 text-gray-300 transition-colors hover:bg-gray-800"
            >
              Limpiar
            </button>
          </div>

          <button
            type="submit"
            disabled={createMutation.isPending}
            className="flex items-center gap-2 rounded-lg bg-primary-600 px-8 py-3 font-medium text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {createMutation.isPending ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Creando...
              </>
            ) : (
              <>
                <Save className="h-5 w-5" />
                Crear Canal
              </>
            )}
          </button>
        </div>
        </form>

        {/* Panel Lateral */}
        <aside className="space-y-6">
          {/* Preview del Canal */}
          <section className="rounded-xl border border-gray-800 bg-gray-900 p-6">
            <h3 className="mb-4 font-semibold text-white">Vista Previa</h3>
            
            {/* Banner Preview */}
            <div className="mb-4 aspect-[3/1] overflow-hidden rounded-lg bg-gradient-to-r from-primary-600 to-purple-600">
              {formData.bannerUrl && (
                <img
                  src={formData.bannerUrl}
                  alt="Banner preview"
                  className="h-full w-full object-cover"
                  onError={(e) => (e.currentTarget.style.display = 'none')}
                />
              )}
            </div>

            {/* Avatar y Nombre */}
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-gray-700">
                {formData.avatarUrl ? (
                  <img
                    src={formData.avatarUrl}
                    alt="Avatar preview"
                    className="h-full w-full object-cover"
                    onError={(e) => (e.currentTarget.style.display = 'none')}
                  />
                ) : (
                  <span className="text-xl">📺</span>
                )}
              </div>
              <div>
                <p className="font-medium text-white">
                  {formData.name || 'Nombre del Canal'}
                </p>
                <p className="text-sm text-gray-400">
                  @{formData.slug || 'slug'}
                </p>
              </div>
            </div>

            {/* Bio Preview */}
            {formData.bio && (
              <p className="mt-4 text-sm text-gray-300">{formData.bio}</p>
            )}
          </section>

          {/* Tips */}
          <section className="rounded-xl border border-gray-800 bg-gray-900/50 p-6">
            <h3 className="mb-3 text-sm font-semibold text-gray-400">💡 Tips para un buen canal</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>• Usa un nombre descriptivo y fácil de recordar</li>
              <li>• El slug debe ser único y sin espacios (usa guiones)</li>
              <li>• Una buena bio ayuda a los usuarios a entender de qué trata tu canal</li>
              <li>• Las imágenes de avatar y banner mejoran la identidad visual</li>
              <li>• Conecta tus redes sociales para aumentar el engagement</li>
            </ul>
          </section>

          {/* Información del Proceso */}
          <section className="rounded-xl border border-dashed border-gray-700 bg-gray-900/30 p-6">
            <h3 className="mb-3 text-sm font-semibold text-gray-400">ℹ️ ¿Qué pasa después?</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>1. El canal se creará con estado <span className="text-green-400">activo</span></li>
              <li>2. Serás redirigido a la página de edición</li>
              <li>3. Podrás verificar y monetizar el canal desde ahí</li>
              <li>4. El canal aparecerá en la lista pública</li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
