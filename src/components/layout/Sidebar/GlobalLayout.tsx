'use client';

import MainSidebar from '@/components/layout/Sidebar/MainSidebar';
import SecondarySidebar from '@/components/layout/Sidebar/SecondarySidebar';
import NavMenu from '@/components/layout/Sidebar/NavMenu';
import { usePathname, useRouter } from 'next/navigation';
import { useState, ReactNode, useMemo, useEffect } from 'react';
import { navigationConfig, getCategoryName } from '@/data/navigationConfig';
import { useAuthContext } from '@/contexts/AuthContext';

// Función para obtener el título de la página según la ruta
const getPageTitle = (pathname: string): string => {
  const titles: Record<string, string> = {
    // Dashboard
    '/admin': 'Dashboard',
    '/admin/overview': 'Resumen General',
    '/admin/ads': 'Anuncios',
    
    // Contenido
    '/admin/movies': 'Películas',
    '/admin/series': 'Series',
    '/admin/live': 'En Vivo',
    '/admin/channels': 'Canales',
    '/admin/programs': 'Programas',
    '/admin/shorts': 'Shorts',
    '/admin/playlists': 'Listas de Reproducción',
    
    // Analytics
    '/admin/analytics': 'Analytics General',
    '/admin/analytics/engagement': 'Engagement',
    '/admin/analytics/retention': 'Retención',
    '/admin/analytics/revenue': 'Ingresos',
    '/admin/analytics/audience': 'Audiencia',
    '/admin/analytics/content-performance': 'Rendimiento de Contenido',
    '/admin/analytics/watch-time': 'Tiempo de Visualización',
    '/admin/analytics/demographics': 'Demografía',
    '/admin/analytics/devices': 'Dispositivos',
    '/admin/analytics/geography': 'Geografía',
    '/admin/analytics/traffic-sources': 'Fuentes de Tráfico',
    '/admin/analytics/conversion': 'Conversión',
    '/admin/analytics/churn': 'Abandono',
    '/admin/analytics/subscriber-growth': 'Crecimiento de Suscriptores',
    
    // Usuarios
    '/admin/users': 'Usuarios',
    '/admin/subscriptions': 'Suscripciones',
    '/admin/roles': 'Roles',
    '/admin/permissions': 'Permisos',
    '/admin/user-activity': 'Actividad de Usuarios',
    
    // Moderación
    '/admin/moderation': 'Moderación',
    '/admin/moderation/comments': 'Comentarios',
    '/admin/moderation/reports': 'Reportes',
    '/admin/moderation/flags': 'Marcados',
    '/admin/moderation/review': 'Revisión',
    '/admin/moderation/automod': 'Auto-Moderación',
    
    // Almacenamiento
    '/admin/storage': 'Almacenamiento',
    '/admin/storage/files': 'Archivos',
    '/admin/storage/cdn': 'CDN',
    '/admin/storage/optimization': 'Optimización',
    
    // Procesamiento
    '/admin/processing': 'Procesamiento',
    '/admin/processing/encoding': 'Codificación',
    '/admin/processing/transcoding': 'Transcodificación',
    '/admin/processing/thumbnails': 'Miniaturas',
    '/admin/processing/metadata': 'Metadatos',
    '/admin/processing/quality-control': 'Control de Calidad',
    
    // Programación
    '/admin/schedule': 'Programación',
    '/admin/schedule/calendar': 'Calendario',
    '/admin/schedule/epg': 'EPG',
    '/admin/schedule/automation': 'Automatización',
    
    // Comunicaciones
    '/admin/communications': 'Comunicaciones',
    '/admin/communications/push': 'Notificaciones Push',
    '/admin/communications/email': 'Email',
    '/admin/communications/sms': 'SMS',
    '/admin/communications/in-app': 'In-App',
    
    // Búsqueda
    '/admin/search': 'Búsqueda',
    '/admin/search/indexing': 'Indexación',
    '/admin/search/suggestions': 'Sugerencias',
    '/admin/search/filters': 'Filtros',
    '/admin/search/analytics': 'Analytics de Búsqueda',
    
    // Logs
    '/admin/logs': 'Logs',
    '/admin/logs/system': 'Sistema',
    '/admin/logs/user': 'Usuarios',
    '/admin/logs/content': 'Contenido',
    '/admin/logs/streaming': 'Streaming',
    '/admin/logs/payment': 'Pagos',
    '/admin/logs/api': 'API',
    '/admin/logs/errors': 'Errores',
    '/admin/logs/security': 'Seguridad',
    
    // Pagos
    '/admin/payments': 'Pagos',
    '/admin/payments/transactions': 'Transacciones',
    '/admin/payments/invoices': 'Facturas',
    
    // Webhooks
    '/admin/webhooks': 'Webhooks',
    '/admin/webhooks/endpoints': 'Endpoints',
    '/admin/webhooks/events': 'Eventos',
    '/admin/webhooks/logs': 'Logs',
    '/admin/webhooks/testing': 'Testing',
    
    // Configuración
    '/admin/settings': 'Configuración',
    '/admin/settings/general': 'General',
    '/admin/settings/branding': 'Marca',
    '/admin/settings/player': 'Reproductor',
    '/admin/settings/drm': 'DRM',
    '/admin/settings/cdn-config': 'Configuración CDN',
    '/admin/settings/api': 'API',
    '/admin/settings/integrations': 'Integraciones',
    '/admin/settings/security': 'Seguridad',
    '/admin/settings/backup': 'Respaldo',
    '/admin/settings/maintenance': 'Mantenimiento',
    '/admin/settings/advanced': 'Avanzado',
    
    // Otros
    '/admin/cache': 'Caché',
    '/admin/audit': 'Auditoría',
    '/admin/documentation': 'Documentación',
  };

  return titles[pathname] || 'Admin Panel';
};

// Función para detectar la categoría activa según la ruta
const getActiveCategoryFromPath = (pathname: string): string | null => {
  // Dashboard
  if (pathname === '/admin' || pathname === '/admin/overview') return 'dashboard';
  if (pathname === '/admin/ads') return 'dashboard';
  
  // Contenido
  if (pathname.startsWith('/admin/movies') || 
      pathname.startsWith('/admin/series') || 
      pathname.startsWith('/admin/live') ||
      pathname.startsWith('/admin/channels') ||
      pathname.startsWith('/admin/programs') ||
      pathname.startsWith('/admin/shorts') ||
      pathname.startsWith('/admin/playlists')) return 'contenido';
  
  // Analytics
  if (pathname.startsWith('/admin/analytics')) return 'analytics';
  
  // Usuarios
  if (pathname.startsWith('/admin/users') || 
      pathname.startsWith('/admin/subscriptions') ||
      pathname.startsWith('/admin/roles') ||
      pathname.startsWith('/admin/permissions') ||
      pathname.startsWith('/admin/user-activity')) return 'usuarios';
  
  // Moderación
  if (pathname.startsWith('/admin/moderation')) return 'moderacion';
  
  // Almacenamiento
  if (pathname.startsWith('/admin/storage')) return 'almacenamiento';
  
  // Procesamiento
  if (pathname.startsWith('/admin/processing')) return 'procesamiento';
  
  // Programación
  if (pathname.startsWith('/admin/schedule')) return 'programacion';
  
  // Comunicaciones
  if (pathname.startsWith('/admin/communications')) return 'comunicaciones';
  
  // Búsqueda
  if (pathname.startsWith('/admin/search')) return 'busqueda';
  
  // Logs
  if (pathname.startsWith('/admin/logs')) return 'logs';
  
  // Pagos
  if (pathname.startsWith('/admin/payments')) return 'pagos';
  
  // Webhooks
  if (pathname.startsWith('/admin/webhooks')) return 'webhooks';
  
  // Configuración
  if (pathname.startsWith('/admin/settings')) return 'configuracion';
  
  // Otros
  if (pathname === '/admin/cache' || 
      pathname === '/admin/audit' || 
      pathname === '/admin/documentation') return 'otros';
  
  return null;
};

interface GlobalLayoutProps {
  children: ReactNode;
}

export default function GlobalLayout({ children }: GlobalLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const pageTitle = getPageTitle(pathname);
  const { isAuthenticated, isLoading } = useAuthContext();
  
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [manuallySelectedCategory, setManuallySelectedCategory] = useState<string | null>(null);
  const [closedAtPathname, setClosedAtPathname] = useState<string | null>(null);

  // Redirigir a la página de inicio cuando se cierra la sesión
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, isLoading, router]);

  // Derivar si el sidebar debe estar cerrado basándose en el pathname
  const isSidebarManuallyClosed = useMemo(() => {
    // Si no hay pathname guardado donde se cerró, no está cerrado manualmente
    if (closedAtPathname === null) return false;
    
    // Si el pathname cambió desde que se cerró, ya no está cerrado manualmente
    if (closedAtPathname !== pathname) return false;
    
    // Si estamos en el mismo pathname donde se cerró, mantener cerrado
    return true;
  }, [closedAtPathname, pathname]);

  const selectedCategory = useMemo(() => {
    // Si el usuario cerró manualmente el sidebar en esta ruta, no mostrar nada
    if (isSidebarManuallyClosed) {
      return null;
    }
    
    // Si hay una categoría seleccionada manualmente, usar esa
    if (manuallySelectedCategory !== null) {
      return manuallySelectedCategory;
    }
    
    // De lo contrario, detectar automáticamente según la ruta
    return getActiveCategoryFromPath(pathname);
  }, [manuallySelectedCategory, pathname, isSidebarManuallyClosed]);

  const handleCategorySelect = (categoryId: string) => {
    // Reset el pathname donde se cerró (permite reabrir)
    setClosedAtPathname(null);
    
    // Toggle de la categoría
    if (selectedCategory === categoryId) {
      setManuallySelectedCategory(null);
      setClosedAtPathname(pathname); // Guardar el pathname donde se cierra
    } else {
      setManuallySelectedCategory(categoryId);
    }
  };

  const handleCloseSecondarySidebar = () => {
    setManuallySelectedCategory(null);
    setClosedAtPathname(pathname); // Guardar el pathname donde se cierra
  };

  return (
    <div className="min-h-screen bg-black">
      {/* ==================== TOP NAVIGATION - FIXED FULL WIDTH ==================== */}
      <div className="fixed top-0 left-0 right-0 h-16 z-50 bg-black border-b border-gray-800">
        <NavMenu
          pageTitle={pageTitle}
          onMenuClick={() => setIsMobileSidebarOpen(true)}
        />
      </div>

      {/* ==================== MAIN CONTAINER ==================== */}
      <div className="pt-16 flex">
        {/* ==================== DESKTOP SIDEBARS ==================== */}
        <div className="hidden lg:block">
          {/* Main Sidebar - Siempre visible */}
          <div className="fixed left-0 top-16 bottom-0 w-20 z-40">
            <MainSidebar
              selectedCategory={selectedCategory}
              onCategorySelect={handleCategorySelect}
            />
          </div>

          {/* Spacer para Main Sidebar */}
          <div className="w-20" />

          {/* Secondary Sidebar - Condicional */}
          {selectedCategory && navigationConfig[selectedCategory] && (
            <>
              <div className="fixed left-20 top-16 bottom-0 w-64 z-40">
                <SecondarySidebar
                  categoryId={selectedCategory}
                  categoryName={getCategoryName(selectedCategory)}
                  sections={navigationConfig[selectedCategory]}
                  onClose={handleCloseSecondarySidebar}
                />
              </div>
              {/* Spacer para Secondary Sidebar */}
              <div className="w-64" />
            </>
          )}
        </div>

        {/* ==================== MOBILE SIDEBARS ==================== */}
        {isMobileSidebarOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-[60] lg:hidden"
              onClick={() => setIsMobileSidebarOpen(false)}
            />

            {/* Mobile Sidebars Container */}
            <div className="fixed inset-y-0 left-0 z-[70] flex lg:hidden">
              <MainSidebar
                selectedCategory={selectedCategory}
                onCategorySelect={handleCategorySelect}
                onClose={() => setIsMobileSidebarOpen(false)}
              />
              {selectedCategory && navigationConfig[selectedCategory] && (
                <SecondarySidebar
                  categoryId={selectedCategory}
                  categoryName={getCategoryName(selectedCategory)}
                  sections={navigationConfig[selectedCategory]}
                  onClose={handleCloseSecondarySidebar}
                />
              )}
            </div>
          </>
        )}

        {/* ==================== MAIN CONTENT AREA ==================== */}
        <div className="flex-1 min-w-0 bg-black">
          {/* Page Content */}
          <main className="p-4 sm:p-6 lg:p-8 bg-black">
            <div className={selectedCategory ? "max-w-7xl mx-auto" : ""}>
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}