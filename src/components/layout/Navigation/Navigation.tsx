'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '@/contexts/AuthContext';
import { categoryService } from '@/services/category';
import type { CategorySummary } from '@/types/category.types';

const navLinks = [
  { href: '/inicio', label: 'Inicio' },
  { href: '/en-vivo', label: 'En Vivo' },
  { href: '/canales', label: 'Canales' },
  { href: '/videos/categoria', label: 'Explorar' },
];

const adminLinks = [
  {
    href: '/admin/dashboard',
    label: 'Dashboard',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    href: '/admin/contenido',
    label: 'Contenido',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
        <line x1="7" y1="2" x2="7" y2="22" />
        <line x1="17" y1="2" x2="17" y2="22" />
        <line x1="2" y1="12" x2="22" y2="12" />
      </svg>
    ),
  },
  {
    href: '/admin/programacion/calendario',
    label: 'Programación',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    href: '/admin/usuarios',
    label: 'Usuarios',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    href: '/admin/analytics',
    label: 'Analytics',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="12" y1="20" x2="12" y2="10" />
        <line x1="18" y1="20" x2="18" y2="4" />
        <line x1="6" y1="20" x2="6" y2="16" />
      </svg>
    ),
  },
  {
    href: '/admin/moderacion',
    label: 'Moderación',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    href: '/admin/logs',
    label: 'Logs',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    href: '/admin/configuracion',
    label: 'Configuración',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v6m0 6v6M3.93 3.93l4.24 4.24m8.48 8.48l4.24 4.24M1 12h6m6 0h6M3.93 20.07l4.24-4.24m8.48-8.48l4.24-4.24" />
      </svg>
    ),
  },
];

// Iconos por defecto para categorías
const getCategoryIcon = (categoryName: string): React.ReactElement => {
  const icons: Record<string, React.ReactElement> = {
    noticias: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
        <path d="M18 14h-8M15 18h-5M10 6h8v4h-8V6Z" />
      </svg>
    ),
    deportes: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
      </svg>
    ),
    entretenimiento: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="m12 8-9.04 9.06a2.82 2.82 0 1 0 3.98 3.98L16 12" />
        <circle cx="17" cy="7" r="5" />
      </svg>
    ),
    novelas: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z" />
      </svg>
    ),
    series: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="7" width="20" height="15" rx="2" ry="2" />
        <polyline points="17 2 12 7 7 2" />
      </svg>
    ),
    peliculas: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
        <line x1="7" y1="2" x2="7" y2="22" />
        <line x1="17" y1="2" x2="17" y2="22" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <line x1="2" y1="7" x2="7" y2="7" />
        <line x1="2" y1="17" x2="7" y2="17" />
        <line x1="17" y1="17" x2="22" y2="17" />
        <line x1="17" y1="7" x2="22" y2="7" />
      </svg>
    ),
    programas: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="5 3 19 12 5 21 5 3" />
      </svg>
    ),
    infantil: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="8" r="5" />
        <path d="M3 21v-2a7 7 0 0 1 7-7 7 7 0 0 1 7 7v2" />
      </svg>
    ),
    documentales: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    especiales: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    variedades: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 18V5l12-2v13M9 9l12-2" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
    cultura: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  };

  const normalizedName = categoryName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return icons[normalizedName] || (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <line x1="9" y1="9" x2="15" y2="15" />
      <line x1="15" y1="9" x2="9" y2="15" />
    </svg>
  );
};

export default function Navigation() {
  const [showCategoriesMenu, setShowCategoriesMenu] = useState(false);
  const [showAdminMenu, setShowAdminMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [categories, setCategories] = useState<CategorySummary[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const categoriesRef = useRef<HTMLDivElement>(null);
  const adminRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const router = useRouter();
  const { isAuthenticated, user, logout, isLoading } = useAuthContext();

  // Cargar categorías desde la API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        const response = await categoryService.getCategories({
          isActive: true,
          limit: 50,
        });
        setCategories(response.data);
      } catch (error) {
        console.error('Error al cargar categorías:', error);
        // Mantener array vacío si falla
        setCategories([]);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (categoriesRef.current && !categoriesRef.current.contains(event.target as Node)) {
        setShowCategoriesMenu(false);
      }
      if (adminRef.current && !adminRef.current.contains(event.target as Node)) {
        setShowAdminMenu(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    }

    if (showCategoriesMenu || showAdminMenu || showUserMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showCategoriesMenu, showAdminMenu, showUserMenu]);

  return (
    <header
      style={{
        background:
          'linear-gradient(180deg, rgba(15, 20, 25, 0.95) 0%, rgba(15, 20, 25, 0.7) 50%, rgba(15, 20, 25, 0) 100%)',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        height: '80px',
        width: '100%',
        transition: 'background 0.3s ease',
      }}
    >
      <div
        style={{
          maxWidth: '1920px',
          margin: '0 auto',
          padding: '0 40px',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '48px' }}>
          <Link
            href="/"
            className="font-display"
            style={{
              fontSize: '1.75rem',
              fontWeight: 'bold',
              background: 'linear-gradient(135deg, #0066CC 0%, #FF8800 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textDecoration: 'none',
              letterSpacing: '-0.5px',
            }}
          >
            ANESMA 8.4
          </Link>

          <nav style={{ display: 'flex', gap: '32px', alignItems: 'center' }} className="font-sans">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  color: '#B8BBBF',
                  textDecoration: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  transition: 'color 0.2s',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#0066CC')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#B8BBBF')}
              >
                {link.label}
              </Link>
            ))}

            <div ref={categoriesRef} style={{ position: 'relative' }}>
              <button
                className="font-sans"
                onClick={() => setShowCategoriesMenu(!showCategoriesMenu)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: showCategoriesMenu ? '#0066CC' : '#B8BBBF',
                  textDecoration: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  transition: 'color 0.2s',
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                  padding: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                Categorías
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  style={{
                    transform: showCategoriesMenu ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s',
                  }}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {showCategoriesMenu && (
                <div
                  className="font-sans"
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: '-20px',
                    marginTop: '20px',
                    backgroundColor: 'rgba(26, 31, 38, 0.98)',
                    borderRadius: '12px',
                    padding: '20px',
                    minWidth: '340px',
                    boxShadow: '0 12px 32px rgba(0, 102, 204, 0.4)',
                    border: '2px solid rgba(0, 102, 204, 0.2)',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: '4px',
                    zIndex: 100,
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  {loadingCategories ? (
                    <div
                      style={{
                        gridColumn: '1 / -1',
                        padding: '20px',
                        textAlign: 'center',
                        color: '#B8BBBF',
                        fontSize: '0.9rem',
                      }}
                    >
                      Cargando categorías...
                    </div>
                  ) : categories.length > 0 ? (
                    categories.map((category) => (
                      <Link
                        key={category.id}
                        href={`/videos/categoria/${category.slug}`}
                        style={{
                          color: '#B8BBBF',
                          textDecoration: 'none',
                          fontSize: '0.9rem',
                          fontWeight: 500,
                          padding: '10px 12px',
                          borderRadius: '6px',
                          transition: 'all 0.2s',
                          whiteSpace: 'nowrap',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'rgba(0, 102, 204, 0.15)';
                          e.currentTarget.style.color = '#0066CC';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                          e.currentTarget.style.color = '#B8BBBF';
                        }}
                      >
                        <span style={{ display: 'flex', opacity: 0.8 }}>
                          {getCategoryIcon(category.name)}
                        </span>
                        <span>{category.name}</span>
                      </Link>
                    ))
                  ) : (
                    <div
                      style={{
                        gridColumn: '1 / -1',
                        padding: '20px',
                        textAlign: 'center',
                        color: '#B8BBBF',
                        fontSize: '0.9rem',
                      }}
                    >
                      No hay categorías disponibles
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Admin Dropdown - Solo visible para usuarios autenticados con rol admin */}
            {isAuthenticated && user?.role === 'admin' && (
              <div ref={adminRef} style={{ position: 'relative' }}>
                <button
                  className="font-sans"
                  onClick={() => setShowAdminMenu(!showAdminMenu)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: showAdminMenu ? '#FF8800' : '#B8BBBF',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    transition: 'color 0.2s',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  Admin
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{
                      transform: showAdminMenu ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s',
                    }}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {showAdminMenu && (
                  <div
                    className="font-sans"
                    style={{
                      position: 'absolute',
                      top: '100%',
                      left: '-20px',
                      marginTop: '20px',
                      backgroundColor: 'rgba(26, 31, 38, 0.98)',
                      borderRadius: '12px',
                      padding: '20px',
                      minWidth: '320px',
                      boxShadow: '0 12px 32px rgba(255, 136, 0, 0.4)',
                      border: '2px solid rgba(255, 136, 0, 0.2)',
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, 1fr)',
                      gap: '4px',
                      zIndex: 100,
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    {adminLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        style={{
                          color: '#B8BBBF',
                          textDecoration: 'none',
                          fontSize: '0.9rem',
                          fontWeight: 500,
                          padding: '10px 12px',
                          borderRadius: '6px',
                          transition: 'all 0.2s',
                          whiteSpace: 'nowrap',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'rgba(255, 136, 0, 0.15)';
                          e.currentTarget.style.color = '#FF8800';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                          e.currentTarget.style.color = '#B8BBBF';
                        }}
                      >
                        <span style={{ display: 'flex', opacity: 0.8 }}>{link.icon}</span>
                        <span>{link.label}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </nav>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <Link
            href="/buscar"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              transition: 'color 0.2s',
              textDecoration: 'none',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#0066CC')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#FFFFFF')}
            aria-label="Buscar"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </Link>

          <Link
            href="/perfil/favoritos"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              transition: 'color 0.2s',
              textDecoration: 'none',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#0066CC')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#FFFFFF')}
            aria-label="Favoritos"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
          </Link>

          <div ref={userMenuRef} style={{ position: 'relative' }}>
            {isAuthenticated && user ? (
              <>
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                  aria-label="Perfil de usuario"
                >
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      backgroundColor: '#1E88E5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#FFFFFF',
                      fontSize: '14px',
                      fontWeight: 600,
                      transition: 'transform 0.2s',
                      transform: showUserMenu ? 'scale(1.1)' : 'scale(1)',
                    }}
                  >
                    {user.firstName?.charAt(0).toUpperCase() ||
                      user.email?.charAt(0).toUpperCase() ||
                      'U'}
                  </div>
                </button>

                {showUserMenu && (
                  <div
                    className="font-sans"
                    style={{
                      position: 'absolute',
                      top: '100%',
                      right: 0,
                      marginTop: '20px',
                      backgroundColor: 'rgba(26, 31, 38, 0.98)',
                      borderRadius: '12px',
                      padding: '16px',
                      minWidth: '280px',
                      boxShadow: '0 12px 32px rgba(0, 102, 204, 0.4)',
                      border: '2px solid rgba(0, 102, 204, 0.2)',
                      zIndex: 100,
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    {/* Profiles Section */}
                    <div
                      style={{
                        paddingBottom: '12px',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                      }}
                    >
                      <button
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '10px 12px',
                          backgroundColor: 'rgba(0, 102, 204, 0.15)',
                          border: 'none',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          marginBottom: '8px',
                          transition: 'background-color 0.2s',
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.backgroundColor = 'rgba(0, 102, 204, 0.25)')
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.backgroundColor = 'rgba(0, 102, 204, 0.15)')
                        }
                      >
                        <div
                          style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            backgroundColor: '#1E88E5',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#FFFFFF',
                            fontSize: '18px',
                            fontWeight: 600,
                            flexShrink: 0,
                          }}
                        >
                          {user?.firstName?.charAt(0).toUpperCase() ||
                            user?.email?.charAt(0).toUpperCase() ||
                            'U'}
                        </div>
                        <div style={{ textAlign: 'left', flex: 1 }}>
                          <div style={{ color: '#FFFFFF', fontSize: '15px', fontWeight: 600 }}>
                            {user?.firstName || user?.username || 'Usuario'}
                          </div>
                        </div>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>

                      {[
                        { name: 'Niños', emoji: '👶', bg: '#4CAF50' },
                        { name: 'Mamá', emoji: '👩', bg: '#FFC107' },
                        { name: 'Beto', emoji: '👨', bg: '#9C27B0' },
                      ].map((profile) => (
                        <button
                          key={profile.name}
                          style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '10px 12px',
                            backgroundColor: 'transparent',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            transition: 'background-color 0.2s',
                            marginBottom: '4px',
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)')
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.backgroundColor = 'transparent')
                          }
                        >
                          <div
                            style={{
                              width: '40px',
                              height: '40px',
                              borderRadius: '50%',
                              backgroundColor: profile.bg,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '20px',
                              flexShrink: 0,
                            }}
                          >
                            {profile.emoji}
                          </div>
                          <div style={{ textAlign: 'left', flex: 1 }}>
                            <div style={{ color: '#B8BBBF', fontSize: '15px', fontWeight: 500 }}>
                              {profile.name}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>

                    {/* Menu Options */}
                    <div
                      style={{
                        paddingTop: '12px',
                        paddingBottom: '12px',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                      }}
                    >
                      <Link
                        href="/perfiles"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '10px 12px',
                          color: '#B8BBBF',
                          textDecoration: 'none',
                          fontSize: '14px',
                          fontWeight: 500,
                          borderRadius: '8px',
                          transition: 'all 0.2s',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                          e.currentTarget.style.color = '#FFFFFF';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                          e.currentTarget.style.color = '#B8BBBF';
                        }}
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                        Administra los perfiles
                      </Link>
                    </div>

                    {/* Settings Options */}
                    <div
                      style={{
                        paddingTop: '12px',
                        paddingBottom: '12px',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                      }}
                    >
                      {[
                        {
                          href: '/ajustes',
                          label: 'Ajustes',
                          icon: (
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <circle cx="12" cy="12" r="3" />
                              <path d="M12 1v6m0 6v6M3.93 3.93l4.24 4.24m8.48 8.48l4.24 4.24M1 12h6m6 0h6M3.93 20.07l4.24-4.24m8.48-8.48l4.24-4.24" />
                            </svg>
                          ),
                        },
                        {
                          href: '/perfil',
                          label: 'Perfil',
                          icon: (
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                              <circle cx="12" cy="7" r="4" />
                            </svg>
                          ),
                        },
                        {
                          href: '/suscripciones',
                          label: 'Suscripción',
                          icon: (
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <rect x="2" y="5" width="20" height="14" rx="2" />
                              <line x1="2" y1="10" x2="22" y2="10" />
                            </svg>
                          ),
                        },
                        {
                          href: '/privacidad',
                          label: 'Privacidad y Términos',
                          icon: (
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                          ),
                        },
                        {
                          href: '/ayuda',
                          label: 'Ayuda',
                          icon: (
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <circle cx="12" cy="12" r="10" />
                              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3m.08 4h.01" />
                            </svg>
                          ),
                        },
                      ].map((option) => (
                        <Link
                          key={option.href}
                          href={option.href}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '10px 12px',
                            color: '#B8BBBF',
                            textDecoration: 'none',
                            fontSize: '14px',
                            fontWeight: 500,
                            borderRadius: '8px',
                            transition: 'all 0.2s',
                            marginBottom: '2px',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                            e.currentTarget.style.color = '#FFFFFF';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                            e.currentTarget.style.color = '#B8BBBF';
                          }}
                        >
                          <span style={{ display: 'flex' }}>{option.icon}</span>
                          {option.label}
                        </Link>
                      ))}
                    </div>

                    {/* Logout */}
                    <div style={{ paddingTop: '12px' }}>
                      <button
                        onClick={async () => {
                          try {
                            await logout();
                            setShowUserMenu(false);
                            // Forzar recarga de la página para asegurar que se limpie todo el estado
                            window.location.href = '/';
                          } catch (error) {
                            console.error('Error al cerrar sesión:', error);
                            // Redirigir de todos modos para limpiar el estado
                            window.location.href = '/';
                          }
                        }}
                        disabled={isLoading}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '10px 12px',
                          backgroundColor: 'transparent',
                          border: 'none',
                          color: '#B8BBBF',
                          fontSize: '14px',
                          fontWeight: 500,
                          borderRadius: '8px',
                          cursor: isLoading ? 'not-allowed' : 'pointer',
                          transition: 'all 0.2s',
                          opacity: isLoading ? 0.5 : 1,
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'rgba(244, 67, 54, 0.1)';
                          e.currentTarget.style.color = '#F44336';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                          e.currentTarget.style.color = '#B8BBBF';
                        }}
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                          <polyline points="16 17 21 12 16 7" />
                          <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                        {isLoading ? 'Cerrando...' : 'Cerrar sesión'}
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Link
                  href="/login"
                  style={{
                    color: '#B8BBBF',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    transition: 'color 0.2s',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#0066CC')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#B8BBBF')}
                >
                  Iniciar sesión
                </Link>
                <Link
                  href="/register"
                  style={{
                    background: 'linear-gradient(135deg, #0066CC 0%, #004C99 100%)',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    padding: '8px 16px',
                    borderRadius: '8px',
                    transition: 'all 0.2s',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 102, 204, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  Registrarse
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
