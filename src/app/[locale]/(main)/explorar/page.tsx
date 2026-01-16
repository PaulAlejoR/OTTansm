'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SearchResultCard, type SearchResultCardProps } from '@/components/search';

export default function ExplorarPage() {
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [selectedType, setSelectedType] = useState('all');

  const categories = [
    { id: 'todos', name: 'Todos', icon: '🌐' },
    { id: 'accion', name: 'Acción', icon: '💥' },
    { id: 'comedia', name: 'Comedia', icon: '😂' },
    { id: 'drama', name: 'Drama', icon: '🎭' },
    { id: 'terror', name: 'Terror', icon: '👻' },
    { id: 'ciencia-ficcion', name: 'Ciencia Ficción', icon: '🚀' },
    { id: 'romance', name: 'Romance', icon: '💕' },
    { id: 'documental', name: 'Documental', icon: '📺' },
    { id: 'animacion', name: 'Animación', icon: '🎨' },
    { id: 'thriller', name: 'Thriller', icon: '🔪' },
    { id: 'aventura', name: 'Aventura', icon: '🗺️' },
    { id: 'fantasia', name: 'Fantasía', icon: '🧙' },
  ];

  const types = [
    { id: 'all', name: 'Todo', icon: '📱' },
    { id: 'movie', name: 'Películas', icon: '🎬' },
    { id: 'series', name: 'Series', icon: '📺' },
    { id: 'live', name: 'En Vivo', icon: '🔴' },
    { id: 'documentary', name: 'Documentales', icon: '🎥' },
  ];

  const featuredContent: SearchResultCardProps[] = [
    {
      id: '1',
      title: 'El Último Horizonte',
      type: 'movie',
      thumbnailUrl: '/api/placeholder/400/600',
      category: 'Ciencia Ficción',
      views: '2.5M',
      duration: '2h 15m',
      rating: 4.8,
      year: 2024,
      description: 'Una épica aventura espacial que desafía los límites de la humanidad.',
      badge: 'Nuevo',
    },
    {
      id: '2',
      title: 'Risas Sin Límite',
      type: 'series',
      thumbnailUrl: '/api/placeholder/400/600',
      category: 'Comedia',
      views: '1.8M',
      duration: '8 temporadas',
      rating: 4.5,
      year: 2023,
      description: 'Una comedia llena de risas y situaciones hilarantes para toda la familia.',
    },
    {
      id: '3',
      title: 'Misterio en la Sombra',
      type: 'series',
      thumbnailUrl: '/api/placeholder/400/600',
      category: 'Thriller',
      views: '3.2M',
      duration: '3 temporadas',
      rating: 4.9,
      year: 2024,
      description: 'Un thriller psicológico que mantiene en suspenso hasta el final.',
      badge: 'Nuevo',
    },
    {
      id: '4',
      title: 'La Naturaleza Salvaje',
      type: 'documentary',
      thumbnailUrl: '/api/placeholder/400/600',
      category: 'Documental',
      views: '950K',
      duration: '6 episodios',
      rating: 4.7,
      year: 2024,
      description: 'Descubre los secretos más fascinantes del reino animal.',
      badge: 'Nuevo',
    },
  ];

  const trendingContent: SearchResultCardProps[] = [
    {
      id: '5',
      title: 'Furia Nocturna',
      type: 'movie',
      thumbnailUrl: '/api/placeholder/400/600',
      category: 'Acción',
      views: '4.1M',
      duration: '1h 58m',
      rating: 4.6,
      year: 2024,
      description: 'Acción trepidante en una misión imposible.',
    },
    {
      id: '6',
      title: 'El Reino Olvidado',
      type: 'series',
      thumbnailUrl: '/api/placeholder/400/600',
      category: 'Fantasía',
      views: '3.8M',
      duration: '5 temporadas',
      rating: 4.8,
      year: 2023,
      description: 'Una aventura épica en un mundo de fantasía y magia.',
    },
    {
      id: '7',
      title: 'Amor en Tokio',
      type: 'movie',
      thumbnailUrl: '/api/placeholder/400/600',
      category: 'Romance',
      views: '2.9M',
      duration: '2h 5m',
      rating: 4.4,
      year: 2024,
      description: 'Una historia de amor inolvidable en el corazón de Tokio.',
    },
    {
      id: '8',
      title: 'La Casa Embrujada',
      type: 'movie',
      thumbnailUrl: '/api/placeholder/400/600',
      category: 'Terror',
      views: '3.5M',
      duration: '1h 45m',
      rating: 4.3,
      year: 2024,
      description: 'Terror psicológico en una casa con oscuros secretos.',
    },
    {
      id: '9',
      title: 'Detectives Urbanos',
      type: 'series',
      thumbnailUrl: '/api/placeholder/400/600',
      category: 'Drama',
      views: '2.7M',
      duration: '4 temporadas',
      rating: 4.7,
      year: 2023,
      description: 'Detectives resuelven crímenes en las calles de la ciudad.',
    },
    {
      id: '10',
      title: 'Aventura Espacial',
      type: 'movie',
      thumbnailUrl: '/api/placeholder/400/600',
      category: 'Aventura',
      views: '3.1M',
      duration: '2h 20m',
      rating: 4.5,
      year: 2024,
      description: 'Una emocionante exploración hacia lo desconocido del universo.',
      badge: 'Nuevo',
    },
  ];

  const recommendedContent: SearchResultCardProps[] = [
    {
      id: '11',
      title: 'Pequeños Gigantes',
      type: 'series',
      thumbnailUrl: '/api/placeholder/400/600',
      category: 'Animación',
      views: '1.5M',
      duration: '2 temporadas',
      rating: 4.9,
      year: 2024,
      description: 'Aventuras animadas para toda la familia con personajes entrañables.',
      badge: 'Nuevo',
    },
    {
      id: '12',
      title: 'Bajo Presión',
      type: 'movie',
      thumbnailUrl: '/api/placeholder/400/600',
      category: 'Thriller',
      views: '2.3M',
      duration: '1h 52m',
      rating: 4.4,
      year: 2024,
      description: 'Un thriller intenso donde cada segundo cuenta.',
    },
    {
      id: '13',
      title: 'El Cosmos Infinito',
      type: 'documentary',
      thumbnailUrl: '/api/placeholder/400/600',
      category: 'Documental',
      views: '1.2M',
      duration: '8 episodios',
      rating: 4.8,
      year: 2023,
      description: 'Explora los misterios del universo en este fascinante documental.',
    },
    {
      id: '14',
      title: 'Código Oculto',
      type: 'series',
      thumbnailUrl: '/api/placeholder/400/600',
      category: 'Ciencia Ficción',
      views: '2.8M',
      duration: '3 temporadas',
      rating: 4.6,
      year: 2024,
      description: 'Una serie de ciencia ficción con giros inesperados.',
      badge: 'Nuevo',
    },
    {
      id: '15',
      title: 'Héroes del Mañana',
      type: 'movie',
      thumbnailUrl: '/api/placeholder/400/600',
      category: 'Acción',
      views: '3.9M',
      duration: '2h 10m',
      rating: 4.7,
      year: 2024,
      description: 'Acción épica con superhéroes que salvan el mundo.',
    },
    {
      id: '16',
      title: 'Secretos de Familia',
      type: 'series',
      thumbnailUrl: '/api/placeholder/400/600',
      category: 'Drama',
      views: '2.1M',
      duration: '6 temporadas',
      rating: 4.5,
      year: 2023,
      description: 'Un drama familiar con secretos que salen a la luz.',
    },
  ];

  return (
    <div className="w-full min-h-full bg-[#0a0a0a] text-white pb-8 sm:pb-12 md:pb-16 lg:pb-20">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-pink-900/20" />
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pt-20 sm:pt-24 pb-8 sm:pb-12 md:pb-16">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-6 py-2 text-sm font-semibold">
              <span className="animate-pulse">🔍</span>
              Descubre contenido increíble
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                Explorar
              </span>
            </h1>
            
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Miles de películas, series, documentales y contenido en vivo esperándote
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-6 sm:pt-8">
              {[
                { label: 'Películas', value: '2,500+', icon: '🎬' },
                { label: 'Series', value: '800+', icon: '📺' },
                { label: 'Documentales', value: '450+', icon: '🎥' },
                { label: 'En Vivo', value: '50+', icon: '🔴' },
              ].map((stat) => (
                <div key={stat.label} className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-xl p-3 sm:p-4 hover:border-purple-500/50 transition-all duration-300">
                  <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">{stat.icon}</div>
                  <div className="text-xl sm:text-2xl font-bold text-purple-400">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Type Filter */}
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-4 sm:py-6 md:py-8">
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {types.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition-all duration-300 ${
                selectedType === type.id
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/50 scale-105'
                  : 'bg-zinc-900 text-gray-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
              }`}
            >
              <span className="text-xl">{type.icon}</span>
              {type.name}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-3 sm:py-4">
        <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 flex items-center gap-2">
          <span className="text-2xl sm:text-3xl">🎭</span>
          Categorías
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/50 scale-105'
                  : 'bg-zinc-900 text-gray-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
              }`}
            >
              <span className="text-2xl">{category.icon}</span>
              <span className="text-sm">{category.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Featured Content */}
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 md:py-10 lg:py-12">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold flex items-center gap-2 sm:gap-3">
            <span className="text-3xl sm:text-4xl">⭐</span>
            Destacados
          </h2>
          <Link
            href="/explorar/destacados"
            className="text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-2 transition-colors"
          >
            Ver todos
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
          {featuredContent.map((content) => (
            <SearchResultCard key={content.id} {...content} />
          ))}
        </div>
      </div>

      {/* Trending Now */}
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 md:py-10 lg:py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <span className="text-4xl animate-pulse">🔥</span>
            En Tendencia
          </h2>
          <Link
            href="/explorar/tendencias"
            className="text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-2 transition-colors"
          >
            Ver todos
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
          {trendingContent.map((content) => (
            <SearchResultCard key={content.id} {...content} />
          ))}
        </div>
      </div>

      {/* Recommended */}
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 md:py-10 lg:py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <span className="text-4xl">💎</span>
            Recomendado para ti
          </h2>
          <Link
            href="/explorar/recomendaciones"
            className="text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-2 transition-colors"
          >
            Ver todos
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
          {recommendedContent.map((content) => (
            <SearchResultCard key={content.id} {...content} />
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 md:py-10 lg:py-12">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-900/50 via-blue-900/50 to-pink-900/50 border border-purple-500/30">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L2c+PC9zdmc+')] opacity-20" />
          
          <div className="relative p-12 text-center space-y-6">
            <h2 className="text-4xl font-bold text-white">
              ¿No encuentras lo que buscas?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Suscríbete para acceder a contenido exclusivo y miles de títulos premium
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="/suscripciones"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-purple-500/50 transition-all duration-300 hover:scale-105"
              >
                Ver Planes
              </Link>
              <Link
                href="/canales"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105"
              >
                Explorar Canales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
