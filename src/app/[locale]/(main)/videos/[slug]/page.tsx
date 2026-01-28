'use client';

import { use, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Play,
  Clock,
  Eye,
  ThumbsUp,
  Share2,
  Plus,
  Loader2,
  Info,
  Star,
  Bookmark,
} from 'lucide-react';
import { useVideo, useVideoBySlug, useVideos } from '@/hooks/useVideo';
import { CategoryInfiniteCarousel } from '@/components/features/carousel/CategoryInfiniteCarousel';

// 1. IMPORTAR LA NUEVA FUENTE (INTER)
import { Inter } from 'next/font/google';

// 2. CONFIGURAR LA FUENTE
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

// ==========================================
// CONFIGURACIÓN DE DISEÑO
// ==========================================
const DESIGN_VARIANT: 'editorial' | 'soft' | 'dynamic' = 'editorial';

// --- Helpers ---
const isUUID = (str: string): boolean => {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(str);
};

export default function VideoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);

  // Logic
  const isInvalidSlug = !slug || slug === 'null' || slug === 'undefined' || slug.trim() === '';
  const isId = !isInvalidSlug && isUUID(slug);
  const videoByIdQuery = useVideo(isInvalidSlug ? '' : slug);
  const videoBySlugQuery = useVideoBySlug(isInvalidSlug ? '' : slug);
  const { data: video, isLoading, error } = isId ? videoByIdQuery : videoBySlugQuery;

  // Obtener videos para recomendaciones
  const { data: videosResponse, isLoading: videosLoading } = useVideos({
    limit: 50,
    sortBy: 'publishedAt',
    sortOrder: 'desc',
  });

  const allVideos = videosResponse?.data || [];

  // Filtrar videos recomendados de la misma categoría
  const recommendedVideos = useMemo(() => {
    if (!video || allVideos.length === 0) return [];

    return allVideos
      .filter(
        (v) =>
          v.id !== video.id && // Excluir el video actual
          v.categoryId === video.categoryId && // Misma categoría
          (v.thumbnailUrl || v.posterUrl) // Debe tener imagen
      )
      .slice(0, 20) // Limitar a 20 videos
      .map((v) => ({
        id: v.id,
        title: v.title,
        posterUrl: v.thumbnailUrl || v.posterUrl || '',
        thumbnailUrl: v.thumbnailUrl || v.posterUrl || '',
        slug: v.slug,
        type: 'video' as const,
        category: video.category?.name,
        rating: v.likes > 0 ? Math.min(5, Math.round(v.likes / 100)) : undefined,
        views: v.views,
        duration: v.duration
          ? `${Math.floor(v.duration / 60)}:${String(v.duration % 60).padStart(2, '0')}`
          : undefined,
        year: new Date(v.publishedAt || v.createdAt).getFullYear(),
      }));
  }, [video, allVideos]);

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hours > 0)
      return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    return `${minutes}:${String(secs).padStart(2, '0')}`;
  };

  if (isLoading)
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
      </div>
    );
  if (isInvalidSlug || error || !video)
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
        <h1>404 Video no encontrado</h1>
      </div>
    );

  // --- ESTILOS DINÁMICOS ---

  const styles = {
    editorial: {
      bg: 'bg-[#050505]',
      // CAMBIO: Menos grosor (font-bold en vez de extrablack)
      fontTitle: 'font-bold tracking-tight',

      playBtnHero:
        'bg-white text-black rounded-full hover:scale-105 shadow-[0_0_40px_rgba(37,99,235,0.5)] transition-transform',
      card: 'bg-[#0a0a0a] border border-white/10 rounded-xl p-5', // Menos padding

      // CAMBIO: Texto más fino en botones (font-semibold) y tamaño (text-sm)
      btnPrimary:
        'bg-white text-black font-semibold text-sm tracking-wide uppercase rounded-lg hover:bg-gray-200 transition-colors',
      btnSecondary:
        'bg-transparent border border-white/20 text-white font-semibold text-sm tracking-wide uppercase rounded-lg hover:bg-white/10 transition-colors',

      accentColor: 'text-blue-600',
      // CAMBIO: Tag más pequeño (text-[10px])
      tag: 'border-l-4 border-blue-600 pl-2 text-gray-300 font-medium tracking-wider text-[10px] uppercase',
    },
    soft: {
      bg: 'bg-zinc-950',
      fontTitle: '',
      playBtnHero: '',
      card: '',
      btnPrimary: '',
      btnSecondary: '',
      accentColor: '',
      tag: '',
    },
    dynamic: {
      bg: 'bg-black',
      fontTitle: '',
      playBtnHero: '',
      card: '',
      btnPrimary: '',
      btnSecondary: '',
      accentColor: '',
      tag: '',
    },
  }[DESIGN_VARIANT];

  return (
    // 3. APLICAMOS LA FUENTE "inter.className" AL CONTENEDOR PRINCIPAL
    <div
      className={`min-h-screen ${styles.bg} ${inter.className} overflow-x-hidden pb-20 text-white transition-colors duration-500`}
    >
      {/* 1. HERO SECTION */}
      <div className="group relative h-[65vh] w-full md:h-[80vh]">
        <div className="absolute inset-0 h-full w-full">
          <Image
            src={video.thumbnailUrl || video.posterUrl || '/image/default-placeholder.jpg'}
            alt={video.title}
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent"></div>
        </div>

        {/* Play Central */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4">
          <button
            className={`flex h-20 w-20 cursor-pointer items-center justify-center ${styles.playBtnHero}`}
          >
            <Play className="ml-1 h-8 w-8 fill-current" />
          </button>
        </div>
      </div>

      {/* 2. CONTENIDO PRINCIPAL */}
      <div className="relative z-20 mx-auto -mt-32 w-[95%] max-w-[1800px] px-4 md:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* COLUMNA IZQUIERDA */}
          <div className="space-y-6 lg:col-span-8">
            {/* Header Info */}
            <div>
              {/* Tags / Categoría */}
              <div className="mb-3 flex items-center gap-3">
                {DESIGN_VARIANT === 'editorial' && (
                  <>
                    <span className="h-[3px] w-6 bg-blue-600"></span>
                    {/* Texto reducido a 10px y menos bold */}
                    <span className="text-[10px] font-bold tracking-[0.2em] text-blue-500 uppercase">
                      Anesma Originals
                    </span>
                  </>
                )}
              </div>

              {/* Título: Reducido de 7xl a 5xl y menos pesado */}
              <h1
                className={`mb-4 text-3xl leading-tight drop-shadow-2xl md:text-5xl ${styles.fontTitle}`}
              >
                {video.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-gray-300">
                <span className={`flex items-center gap-2 ${styles.tag}`}>
                  {video.views.toLocaleString()} vistas
                </span>
                <span className={`flex items-center gap-2 ${styles.tag}`}>
                  {formatDuration(video.duration)}
                </span>
                {DESIGN_VARIANT === 'editorial' && (
                  <span className="text-sm font-bold text-blue-500">★★★★★</span>
                )}
              </div>
            </div>

            {/* Botones */}
            <div className="flex flex-wrap gap-3">
              <button className={`flex items-center gap-2 px-8 py-3 ${styles.btnPrimary}`}>
                <Play className="h-4 w-4 fill-current" />
                {DESIGN_VARIANT === 'editorial' ? 'Reproducir' : 'Reproducir'}
              </button>

              <button className={`flex items-center gap-2 px-6 py-3 ${styles.btnSecondary}`}>
                <Plus className="h-4 w-4" /> Mi Lista
              </button>

              <button className={`flex items-center gap-2 px-6 py-3 ${styles.btnSecondary}`}>
                <ThumbsUp className="h-4 w-4" /> {video.likes || 'Like'}
              </button>

              <button
                className={`flex items-center justify-center px-4 py-3 ${styles.btnSecondary}`}
              >
                <Share2 className="h-4 w-4" />
              </button>
            </div>

            {/* Descripción: Reducido a text-sm */}
            <div
              className={`max-w-4xl pt-6 ${DESIGN_VARIANT === 'editorial' ? 'border-t border-white/10' : ''}`}
            >
              <h3
                className={`mb-2 text-base ${DESIGN_VARIANT === 'dynamic' ? 'font-bold text-indigo-400 uppercase' : 'font-bold tracking-wide text-white uppercase'}`}
              >
                {DESIGN_VARIANT === 'editorial' ? 'Sinopsis' : 'Descripción'}
              </h3>
              <p className={`text-sm leading-relaxed font-normal text-gray-300 md:text-base`}>
                {video.description || 'Contenido exclusivo disponible en la plataforma.'}
              </p>
            </div>
          </div>

          {/* COLUMNA DERECHA (Sidebar) */}
          <div className="mt-4 flex flex-col gap-5 lg:col-span-4 lg:mt-0">
            {/* Stats Card */}
            <div className={styles.card}>
              <h3
                className={`mb-4 pb-2 text-sm ${styles.accentColor} ${DESIGN_VARIANT === 'editorial' ? 'border-b border-white/10 font-bold tracking-wide uppercase' : 'font-bold'}`}
              >
                Estadísticas
              </h3>

              {/* Lista reducida a text-xs */}
              <ul className="space-y-3 text-xs">
                <li className="group flex items-center justify-between">
                  <span className="font-medium text-gray-500 transition group-hover:text-gray-300">
                    Vistas Totales
                  </span>
                  <span className="text-sm font-bold text-white">
                    {video.views.toLocaleString()}
                  </span>
                </li>
                <li className="group flex items-center justify-between">
                  <span className="font-medium text-gray-500 transition group-hover:text-gray-300">
                    Me gusta
                  </span>
                  <span className="text-sm font-bold text-white">
                    {video.likes.toLocaleString()}
                  </span>
                </li>
                <li className="group flex items-center justify-between">
                  <span className="font-medium text-gray-500 transition group-hover:text-gray-300">
                    Comentarios
                  </span>
                  <span className="text-sm font-bold text-white">
                    {video.commentsCount.toLocaleString()}
                  </span>
                </li>
              </ul>
            </div>

            {/* Details Card */}
            <div className={styles.card}>
              <h3
                className={`mb-4 pb-2 text-sm ${styles.accentColor} ${DESIGN_VARIANT === 'editorial' ? 'border-b border-white/10 font-bold tracking-wide uppercase' : 'font-bold'}`}
              >
                Detalles
              </h3>
              <ul className="space-y-3 text-xs">
                <li className="flex items-center justify-between">
                  <span className="font-medium text-gray-500">Idioma</span>
                  <span className="font-bold text-white">
                    {video.language?.toUpperCase() || 'EN'}
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="font-medium text-gray-500">Categoría</span>
                  <span className={`${styles.accentColor} font-bold`}>
                    {video.category?.name || 'General'}
                  </span>
                </li>
                {video.ageRestriction > 0 && (
                  <li className="flex items-center justify-between">
                    <span className="font-medium text-gray-500">Edad</span>
                    <span className="rounded-[4px] border border-white/20 px-2 py-0.5 text-[10px] font-bold text-white">
                      +{video.ageRestriction}
                    </span>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Sección de Recomendaciones */}
      {recommendedVideos.length > 0 && (
        <div className="mx-auto mt-16 w-full max-w-[1800px] px-4 md:px-8">
          <CategoryInfiniteCarousel title="Recomendaciones" items={recommendedVideos} />
        </div>
      )}

      {/* Separador inferior */}
      <div className="mt-20 h-32 w-full bg-gradient-to-t from-transparent to-black opacity-20"></div>
    </div>
  );
}
