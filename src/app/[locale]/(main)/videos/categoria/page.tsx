'use client';

import { useMemo } from 'react';
import { Loader2, Play, Plus, ChevronLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { useCategories } from '@/hooks/useCategory';
import { useVideos } from '@/hooks/useVideo';
import { CategoryInfiniteCarousel } from '@/components/features/carousel/CategoryInfiniteCarousel';
import type { Video } from '@/types/video.types';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const FALLBACK_IMAGE = '/image/thelastofuspart2.avif';
const FEATURED_VIDEOS_LIMIT = 5;
const VIDEOS_FETCH_LIMIT = 100;

interface FeaturedContent {
  id: string;
  title: string;
  description: string;
  genre: string;
  year: string;
  rating: string;
  image: string;
  slug: string;
}

const defaultFeaturedContent: FeaturedContent[] = [
  {
    id: 'default-1',
    title: 'Bienvenido a Gremlins OTT',
    description: 'Explora nuestro catálogo de videos y contenido exclusivo. Muy pronto agregaremos más contenido.',
    genre: 'Plataforma',
    year: '2026',
    rating: 'TP',
    image: FALLBACK_IMAGE,
    slug: '',
  },
];

/**
 * Transforma un video del backend al formato de contenido destacado
 */
function transformVideoToFeatured(video: Video): FeaturedContent {
  return {
    id: video.id,
    title: video.title,
    description: video.shortDescription || video.description || '',
    genre: video.tags?.[0] || 'Video',
    year: new Date(video.publishedAt || video.createdAt).getFullYear().toString(),
    rating: video.ageRestriction > 0 ? `${video.ageRestriction}+` : 'TP',
    image: video.thumbnailUrl || video.posterUrl || FALLBACK_IMAGE,
    slug: video.slug,
  };
}

export default function CategoriasPage() {
  const {
    data: categoriesResponse,
    isLoading: categoriesLoading,
    error: categoriesError,
  } = useCategories({
    isActive: true,
  });

  const {
    data: videosResponse,
    isLoading: videosLoading,
    error: videosError,
  } = useVideos({
    limit: VIDEOS_FETCH_LIMIT,
    sortBy: 'publishedAt',
    sortOrder: 'desc',
  });

  const categories = categoriesResponse?.data || [];
  const allVideos = videosResponse?.data || [];

  // Agrupar videos por categoría usando useMemo para optimización
  const videosByCategory = useMemo(() => {
    return allVideos.reduce((acc, video) => {
      if (!video.categoryId) return acc;
      if (!acc[video.categoryId]) {
        acc[video.categoryId] = [];
      }
      acc[video.categoryId].push(video);
      return acc;
    }, {} as Record<string, Video[]>);
  }, [allVideos]);

  // Videos destacados para hero carousel
  const featuredVideos = useMemo(() => {
    if (allVideos.length === 0) {
      return defaultFeaturedContent;
    }

    return allVideos
      .filter((v) => v.thumbnailUrl || v.posterUrl)
      .slice(0, FEATURED_VIDEOS_LIMIT)
      .map(transformVideoToFeatured);
  }, [allVideos]);

  const isLoading = categoriesLoading || videosLoading;
  const error = categoriesError || videosError;

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <Loader2 className="h-12 w-12 animate-spin text-primary-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <div className="text-center">
          <p className="mb-4 text-lg text-red-400">Error al cargar el contenido</p>
          <button
            onClick={() => window.location.reload()}
            className="rounded-lg bg-primary-600 px-6 py-3 text-white transition-colors hover:bg-primary-700"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Carousel */}
      <section className="relative h-screen overflow-hidden">
        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          spaceBetween={0}
          slidesPerView={1}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={1000}
          navigation={{
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
          }}
          pagination={{ 
            clickable: true,
            bulletClass: 'swiper-pagination-bullet !bg-white/50 hover:!bg-white',
            bulletActiveClass: 'swiper-pagination-bullet-active !bg-white !w-8',
          }}
          loop={featuredVideos.length > 1}
          autoplay={{
            delay: 6000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          className="h-full w-full [&_.swiper-pagination]:!bottom-8 [&_.swiper-pagination-bullet]:!w-2 [&_.swiper-pagination-bullet]:!h-2 [&_.swiper-pagination-bullet]:!mx-1 [&_.swiper-pagination-bullet]:!rounded-full [&_.swiper-pagination-bullet]:!transition-all [&_.swiper-pagination-bullet-active]:!h-2"
        >
          {featuredVideos.map((content) => (
            <SwiperSlide key={content.id}>
              <div className="group relative h-full w-full">
                {/* Background Image with scale effect */}
                <div className="absolute inset-0 overflow-hidden">
                  <Image
                    src={content.image}
                    alt={content.title}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover transition-transform duration-[8000ms] ease-out group-hover:scale-105"
                  />
                </div>

                {/* Enhanced Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent" />

                {/* Content with animations */}
                <div className="absolute inset-0 flex items-end px-4 pb-20 md:items-center md:px-12 lg:px-16">
                  <div className="max-w-3xl space-y-4 md:space-y-6 animate-fade-in">
                    {/* Badge with animations */}
                    <div className="flex items-center gap-3 text-sm text-gray-300 animate-fade-in-up animation-delay-100">
                      <span className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-bold uppercase shadow-lg shadow-red-600/50 backdrop-blur-sm">
                        {content.rating}
                      </span>
                      <span className="font-semibold">{content.year}</span>
                      <span className="text-gray-400">•</span>
                      <span className="font-semibold">{content.genre}</span>
                    </div>

                    {/* Title with shadow */}
                    <h1 className="text-3xl font-bold text-white drop-shadow-2xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl animate-fade-in-up animation-delay-200">
                      {content.title}
                    </h1>

                    {/* Description with shadow */}
                    {content.description && (
                      <p className="max-w-2xl text-base text-gray-200 drop-shadow-lg line-clamp-3 md:text-lg lg:text-xl animate-fade-in-up animation-delay-300">
                        {content.description}
                      </p>
                    )}

                    {/* Actions with enhanced animations */}
                    {content.slug && (
                      <div className="flex flex-col gap-3 sm:flex-row sm:gap-4 animate-fade-in-up animation-delay-400">
                        <Link
                          href={`/videos/${content.slug}`}
                          className="group/btn flex items-center justify-center gap-2 rounded-lg bg-white px-8 py-3.5 font-bold text-black shadow-xl transition-all hover:scale-105 hover:bg-gray-100 hover:shadow-2xl md:px-10"
                        >
                          <Play className="h-5 w-5 fill-black transition-transform group-hover/btn:scale-110 md:h-6 md:w-6" />
                          Ver ahora
                        </Link>
                        <button className="group/btn flex items-center justify-center gap-2 rounded-lg border-2 border-white/30 bg-white/10 px-8 py-3.5 font-bold text-white backdrop-blur-md transition-all hover:scale-105 hover:border-white/50 hover:bg-white/20 md:px-10">
                          <Plus className="h-5 w-5 transition-transform group-hover/btn:rotate-90 md:h-6 md:w-6" />
                          Mi Lista
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        
        {/* Custom Navigation Buttons */}
        <button className="swiper-button-prev-custom group absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/30 p-3 backdrop-blur-sm transition-all hover:bg-black/60 hover:scale-110 md:left-8 md:p-4">
          <ChevronLeft className="h-6 w-6 text-white transition-transform group-hover:-translate-x-1 md:h-8 md:w-8" />
        </button>
        <button className="swiper-button-next-custom group absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/30 p-3 backdrop-blur-sm transition-all hover:bg-black/60 hover:scale-110 md:right-8 md:p-4">
          <ChevronLeft className="h-6 w-6 rotate-180 text-white transition-transform group-hover:translate-x-1 md:h-8 md:w-8" />
        </button>
      </section>

      {/* Categorías con videos */}
      <div className="space-y-2 pb-12 pt-6">
        {categories.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-xl text-gray-400">No hay categorías disponibles</p>
          </div>
        ) : (
          <>
            {categories.map((category) => {
              const categoryVideos = videosByCategory[category.id];

              // Omitir categorías sin videos
              if (!categoryVideos || categoryVideos.length === 0) {
                return null;
              }

              const items = categoryVideos.map((video) => ({
                id: video.id,
                title: video.title,
                posterUrl: video.thumbnailUrl || video.posterUrl || FALLBACK_IMAGE,
                thumbnailUrl: video.thumbnailUrl || video.posterUrl || FALLBACK_IMAGE,
                slug: video.slug,
                type: 'video' as const,
                category: category.name,
                rating: video.likes > 0 ? Math.min(5, Math.round(video.likes / 100)) : undefined,
                views: video.views,
                duration: video.duration ? `${Math.floor(video.duration / 60)}:${String(video.duration % 60).padStart(2, '0')}` : undefined,
                year: new Date(video.publishedAt || video.createdAt).getFullYear(),
              }));

              return (
                <CategoryInfiniteCarousel
                  key={category.id}
                  title={category.name}
                  items={items}
                  categorySlug={category.slug}
                />
              );
            })}

            {/* Empty State - Sin videos */}
            {allVideos.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-xl text-gray-400">No hay videos disponibles</p>
                <p className="mt-2 text-gray-500">Pronto agregaremos contenido nuevo</p>
              </div>
            )}

            {/* Estado cuando hay videos pero ninguno tiene categoría */}
            {allVideos.length > 0 && Object.keys(videosByCategory).length === 0 && (
              <div className="py-12 text-center">
                <p className="text-gray-400">Los videos aún no están categorizados</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
