'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import { ContentCard } from '@/components/ui/ContentCard';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { useTrendingVideos } from '@/hooks/useVideo';
import { usePopularChannels } from '@/hooks/useChannel';

interface CarouselItem {
  id: string;
  title: string;
  type: 'movie' | 'series' | 'live' | 'video' | 'documentary';
  thumbnailUrl: string;
  category: string;
  rating?: number;
  views?: string;
  duration?: string;
  year?: number;
  isLive?: boolean;
  isNew?: boolean;
}

export function InfiniteCarousel() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [displayItems, setDisplayItems] = useState<CarouselItem[]>([]);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const autoScrollIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Fetch data from backend
  const { data: trendingVideos, isLoading: trendingLoading } = useTrendingVideos({ limit: 8, period: 'week' });
  const { data: popularChannels, isLoading: channelsLoading } = usePopularChannels({ limit: 4 });

  const isLoading = trendingLoading && channelsLoading;

  // Format views
  const formatViews = (views: number): string => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views.toString();
  };

  // Combine trending videos and channels into carousel items
  const initialItems: CarouselItem[] = useMemo(() => {
    const items: CarouselItem[] = [];

    // Add trending videos
    if (trendingVideos) {
      trendingVideos.forEach((video, index) => {
        items.push({
          id: video.id,
          title: video.title,
          type: 'video',
          thumbnailUrl: video.thumbnailUrl || video.posterUrl || '',
          category: video.category?.name || 'Video',
          rating: video.likeCount ? Math.min(5, 3 + (video.likeCount / 1000)) : undefined,
          views: video.views ? formatViews(video.views) : undefined,
          duration: video.duration
            ? video.duration >= 3600
              ? `${Math.floor(video.duration / 3600)}h ${Math.floor((video.duration % 3600) / 60)}m`
              : `${Math.floor(video.duration / 60)}m`
            : undefined,
          year: video.createdAt ? new Date(video.createdAt).getFullYear() : undefined,
          isNew: index < 3,
        });
      });
    }

    // Intersperse channels as "live" items
    if (popularChannels) {
      popularChannels.forEach((channel, index) => {
        // Insert channels at various positions
        const insertPosition = Math.min((index + 1) * 2, items.length);
        items.splice(insertPosition, 0, {
          id: `channel-${channel.id}`,
          title: channel.name,
          type: 'live',
          thumbnailUrl: channel.avatarUrl || '',
          category: channel.isVerified ? 'Canal Verificado' : 'En Vivo',
          views: channel.subscribersCount ? formatViews(channel.subscribersCount) : undefined,
          isLive: true,
        });
      });
    }

    return items;
  }, [trendingVideos, popularChannels]);

  // Duplicate items for infinite scroll effect
  useEffect(() => {
    if (initialItems.length > 0) {
      setDisplayItems([...initialItems, ...initialItems, ...initialItems]);
    }
  }, [initialItems]);

  // Auto-scroll
  useEffect(() => {
    if (!isAutoScrolling || !scrollContainerRef.current || displayItems.length === 0) return;

    autoScrollIntervalRef.current = setInterval(() => {
      if (scrollContainerRef.current) {
        const container = scrollContainerRef.current;
        const itemWidth = container.children[0]?.clientWidth || 0;
        const gap = 16;
        const scrollAmount = itemWidth + gap;

        container.scrollBy({
          left: scrollAmount,
          behavior: 'smooth',
        });

        // Reset when reaching end of first set
        if (container.scrollLeft >= (itemWidth + gap) * initialItems.length) {
          setTimeout(() => {
            container.scrollTo({
              left: 0,
              behavior: 'auto',
            });
          }, 300);
        }
      }
    }, 3000);

    return () => {
      if (autoScrollIntervalRef.current) {
        clearInterval(autoScrollIntervalRef.current);
      }
    };
  }, [isAutoScrolling, displayItems.length, initialItems.length]);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;

    const container = scrollContainerRef.current;
    const itemWidth = container.children[0]?.clientWidth || 0;
    const gap = 16;
    const scrollAmount = (itemWidth + gap) * 3;

    setIsAutoScrolling(false);

    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });

    setTimeout(() => setIsAutoScrolling(true), 5000);
  };

  const handleMouseEnter = () => {
    setIsAutoScrolling(false);
  };

  const handleMouseLeave = () => {
    setIsAutoScrolling(true);
  };

  if (isLoading) {
    return (
      <section className="relative mb-8 sm:mb-10 md:mb-12">
        <div className="mb-4 flex items-center justify-between sm:mb-6">
          <h2 className="flex items-center gap-2 text-xl font-bold text-white sm:text-2xl">
            <span className="text-2xl">🔥</span>
            Destacados y En Vivo
          </h2>
        </div>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-red-500" />
        </div>
      </section>
    );
  }

  if (displayItems.length === 0) {
    return null;
  }

  return (
    <section className="relative mb-8 sm:mb-10 md:mb-12">
      <div className="mb-4 flex items-center justify-between sm:mb-6">
        <h2 className="flex items-center gap-2 text-xl font-bold text-white sm:text-2xl">
          <span className="text-2xl">🔥</span>
          Destacados y En Vivo
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => scroll('left')}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800 text-white transition-colors hover:bg-zinc-700 sm:h-10 sm:w-10"
            aria-label="Anterior"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800 text-white transition-colors hover:bg-zinc-700 sm:h-10 sm:w-10"
            aria-label="Siguiente"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="scrollbar-hide flex gap-4 overflow-x-auto scroll-smooth"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {displayItems.map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            className="flex-shrink-0"
            style={{ width: 'clamp(200px, 25vw, 280px)' }}
          >
            <ContentCard
              id={item.id.startsWith('channel-') ? item.id.replace('channel-', '') : item.id}
              title={item.title}
              type={item.type}
              thumbnailUrl={item.thumbnailUrl}
              category={item.category}
              rating={item.rating}
              views={item.views}
              duration={item.duration}
              year={item.year}
              isLive={item.isLive}
              isNew={item.isNew}
              aspectRatio="poster"
              showHoverInfo={true}
              href={item.type === 'live' ? `/canales/${item.id.replace('channel-', '')}` : `/video/${item.id}`}
            />
          </div>
        ))}
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}

export default InfiniteCarousel;
