'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { Heart, Tv, Clock, Tags, Search, Play, Trash2, Filter, X } from 'lucide-react';
import styles from './Favorites.module.css';

// --- TIPOS ---
interface FavoriteItem {
  id: string;
  title: string;
  category: string; // Ej: Noticias, Deportes, etc.
  duration: string;
  cover: string;
  rating: number;
}

// --- DATOS DE EJEMPLO (Simulando TV/Streaming) ---
const INITIAL_FAVORITES: FavoriteItem[] = [
  {
    id: 'anesma-1',
    title: 'Noticias ANESMA',
    category: 'Noticias',
    duration: '1h 00m',
    cover: '/imagenes-anesma/noticias-anesma.png',
    rating: 9.2,
  },
  {
    id: 'anesma-2',
    title: 'Deportes ANESMA',
    category: 'Deportes',
    duration: '1h 30m',
    cover: '/imagenes-anesma/Deportes-Anesma.png',
    rating: 8.8,
  },
  {
    id: 'anesma-3',
    title: 'Balconeo',
    category: 'Entretenimiento',
    duration: '50m',
    cover: '/imagenes-anesma/Balconeo-anesma.png',
    rating: 9.0,
  },
  {
    id: 'anesma-4',
    title: 'Ciencia y Cultura',
    category: 'Cultura',
    duration: '45m',
    cover: '/imagenes-anesma/ciencia-cultura1-anesma.jpg',
    rating: 8.6,
  },
  {
    id: 'anesma-5',
    title: 'Espectáculos Hoy',
    category: 'Espectaculos',
    duration: '1h 10m',
    cover: '/imagenes-anesma/Espectaculos1-anesma.png',
    rating: 9.1,
  },
  {
    id: 'anesma-6',
    title: 'Salud en Casa',
    category: 'Salud',
    duration: '40m',
    cover: '/imagenes-anesma/salud1-anesma.png',
    rating: 8.9,
  },
  {
    id: 'anesma-7',
    title: 'Negocios al Día',
    category: 'Negocios',
    duration: '55m',
    cover: '/imagenes-anesma/negocios1-anesma.jpg',
    rating: 8.7,
  },
  {
    id: 'anesma-8',
    title: 'Música en Vivo',
    category: 'Musicales',
    duration: '1h 20m',
    cover: '/imagenes-anesma/Musicales1-anesma.jpg',
    rating: 9.3,
  },
];

const CATEGORIES = [
  'Todas',
  'Noticias',
  'Deportes',
  'Entretenimiento',
  'Cultura',
  'Espectaculos',
  'Salud',
  'Negocios',
  'Musicales',
];

export default function Favorites() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>(INITIAL_FAVORITES);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  // --- FILTRADO INTELIGENTE ---
  const filteredFavorites = useMemo(() => {
    return favorites.filter((item) => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'Todas' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [favorites, searchQuery, selectedCategory]);

  // --- ESTADÍSTICAS AUTOMÁTICAS ---
  const stats = useMemo(() => {
    return {
      totalVideos: favorites.length,
      totalPrograms: favorites.filter((f) => f.category !== 'Cine').length,
      totalCategories: new Set(favorites.map((f) => f.category)).size,
      totalHours: Math.round(favorites.length * 1.5), // Cálculo ficticio
    };
  }, [favorites]);

  // --- HANDLER ELIMINAR ---
  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Evita que se abra el video al borrar
    if (confirm('¿Quieres eliminar este contenido de tus favoritos?')) {
      setFavorites(favorites.filter((item) => item.id !== id));
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleContainer}>
          <h1>
            <Heart className="fill-red-500 text-red-500" /> Mis Favoritos
          </h1>
          <p>Gestiona tus programas, noticieros y eventos guardados.</p>
        </div>

        <div className={styles.counterBadge}>{filteredFavorites.length} Resultados</div>
      </div>

      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} ${styles.blueCard}`}>
          <div className={styles.iconBox}>
            <Heart />
          </div>
          <div className={styles.statInfo}>
            <div className={styles.number}>{stats.totalVideos}</div>
            <div className={styles.label}>Videos</div>
          </div>
        </div>

        <div className={`${styles.statCard} ${styles.purpleCard}`}>
          <div className={styles.iconBox}>
            <Tv />
          </div>
          <div className={styles.statInfo}>
            <div className={styles.number}>{stats.totalPrograms}</div>
            <div className={styles.label}>Programas</div>
          </div>
        </div>

        <div className={`${styles.statCard} ${styles.orangeCard}`}>
          <div className={styles.iconBox}>
            <Tags />
          </div>
          <div className={styles.statInfo}>
            <div className={styles.number}>{stats.totalCategories}</div>
            <div className={styles.label}>Categorías</div>
          </div>
        </div>

        <div className={`${styles.statCard} ${styles.greenCard}`}>
          <div className={styles.iconBox}>
            <Clock />
          </div>
          <div className={styles.statInfo}>
            <div className={styles.number}>{stats.totalHours}h</div>
            <div className={styles.label}>Horas</div>
          </div>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchContainer}>
          <Search className={styles.searchIcon} size={18} />
          <input
            type="text"
            placeholder="Buscar en favoritos..."
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className={styles.clearButton}>
              <X size={16} />
            </button>
          )}
        </div>

        <div className={styles.filtersContainer}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`${styles.filterBtn} ${
                selectedCategory === cat ? styles.filterBtnActive : ''
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredFavorites.length > 0 ? (
        <div className={styles.contentGrid}>
          {filteredFavorites.map((item) => (
            <div key={item.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image
                  src={item.cover}
                  alt={item.title}
                  fill
                  className={styles.coverImage}
                  sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 20vw"
                />

                <div className={styles.categoryBadge}>{item.category}</div>

                <button
                  onClick={(e) => handleDelete(item.id, e)}
                  className={styles.deleteButton}
                  title="Eliminar de favoritos"
                >
                  <Trash2 size={14} />
                </button>

                <div className={styles.overlay}>
                  <div className={styles.playIcon}>
                    <Play size={20} fill="black" />
                  </div>
                </div>
              </div>

              <div className={styles.cardInfo}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <div className={styles.cardMeta}>
                  <span>
                    <Clock size={12} /> {item.duration}
                  </span>
                  <span className={styles.rating}>★ {item.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <Filter size={64} className="opacity-20" />
          <h2>Sin resultados</h2>
          <p>No encontramos contenido en &quot;{selectedCategory}&quot; con ese nombre.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('Todas');
            }}
            className={styles.resetLink}
          >
            Limpiar filtros
          </button>
        </div>
      )}
    </div>
  );
}
