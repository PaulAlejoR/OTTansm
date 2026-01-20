import { SubMenuSection } from '@/components/layout/Sidebar/SecondarySidebar';
import {
  HomeIcon,
  VideoIcon,
  RadioIcon,
  TvIcon,
  ListIcon,
  PlaylistIcon,
  CalendarIcon,
  ChartIcon,
  PieChartIcon,
  UsersIcon,
  GlobeIcon,
  ActivityIcon,
  MessageIcon,
  DollarIcon,
  FileIcon,
  DownloadIcon,
  FilterIcon,
  ShieldIcon,
  LockIcon,
  FlagIcon,
  AlertIcon,
  BanIcon,
  DatabaseIcon,
  ServerIcon,
  CpuIcon,
  ClockIcon,
  MailIcon,
  PhoneIcon,
  BellIcon,
  SearchIcon,
  TrendingIcon,
  CreditCardIcon,
  LinkIcon,
  ZapIcon,
  SettingsIcon,
  CodeIcon,
  BoxIcon,
  BookIcon,
  EyeIcon,
  TagIcon,
  BugIcon,
  CloudIcon,
  SparklesIcon,
} from '@/components/shared/Icons/NavigationIcons';

// ==================== TIPOS ====================
export interface NavigationConfig {
  [categoryId: string]: SubMenuSection[];
}

// ==================== CONFIGURACIÓN DE NAVEGACIÓN ====================
export const navigationConfig: NavigationConfig = {
  // ==================== DASHBOARD ====================
  dashboard: [
    {
      title: 'Principal',
      items: [
        { name: 'Dashboard', href: '/admin/dashboard', icon: ChartIcon },
        { name: 'Vista General', href: '/admin', icon: HomeIcon },
      ],
    },
  ],

  // ==================== CONTENIDO ====================
  contenido: [
    {
      title: 'Gestión de Contenido',
      items: [
        { name: 'Todos', href: '/admin/contenido', icon: ListIcon },
        { name: 'Videos', href: '/admin/contenido/videos', icon: VideoIcon },
        { name: 'Streams', href: '/admin/contenido/streams', icon: RadioIcon },
        { name: 'Canales', href: '/admin/contenido/canales', icon: TvIcon },
        { name: 'Categorías', href: '/admin/contenido/categorias', icon: TagIcon },
        { name: 'Playlists', href: '/admin/contenido/playlists', icon: PlaylistIcon },
      ],
    },
    {
      title: 'Organización',
      items: [
        { name: 'Gestión de Playlists', href: '/admin/playlists', icon: PlaylistIcon },
        { name: 'EPG', href: '/admin/epg', icon: CalendarIcon },
      ],
    },
  ],

  // ==================== ANALYTICS ====================
  analytics: [
    {
      title: 'Visión General',
      items: [
        { name: 'Dashboard Analytics', href: '/admin/analytics', icon: ChartIcon },
        { name: 'Overview', href: '/admin/analytics/overview', icon: HomeIcon },
        { name: 'KPIs', href: '/admin/analytics/kpis', icon: PieChartIcon },
        { name: 'Tiempo Real', href: '/admin/analytics/tiempo-real', icon: ActivityIcon },
      ],
    },
    {
      title: 'Audiencia',
      items: [
        { name: 'General', href: '/admin/analytics/audiencia', icon: UsersIcon },
        { name: 'Demográfica', href: '/admin/analytics/audiencia/demografica', icon: UsersIcon },
        { name: 'Geográfica', href: '/admin/analytics/audiencia/geografica', icon: GlobeIcon },
        { name: 'Comportamiento', href: '/admin/analytics/audiencia/comportamiento', icon: ActivityIcon },
      ],
    },
    {
      title: 'Contenido',
      items: [
        { name: 'General', href: '/admin/analytics/contenido', icon: FileIcon },
        { name: 'Videos', href: '/admin/analytics/contenido/videos', icon: VideoIcon },
        { name: 'Streams', href: '/admin/analytics/contenido/streams', icon: RadioIcon },
      ],
    },
    {
      title: 'Engagement',
      items: [
        { name: 'General', href: '/admin/analytics/engagement', icon: ActivityIcon },
        { name: 'Interacciones', href: '/admin/analytics/engagement/interacciones', icon: ActivityIcon },
        { name: 'Retención', href: '/admin/analytics/engagement/retencion', icon: ChartIcon },
      ],
    },
    {
      title: 'Otros',
      items: [
        { name: 'Eventos', href: '/admin/analytics/eventos', icon: CalendarIcon },
        { name: 'Revenue', href: '/admin/analytics/revenue', icon: DollarIcon },
        { name: 'Reportes', href: '/admin/analytics/reportes', icon: FileIcon },
        { name: 'Exportar', href: '/admin/analytics/reportes/exportar', icon: DownloadIcon },
        { name: 'Personalizado', href: '/admin/analytics/reportes/personalizado', icon: FilterIcon },
      ],
    },
  ],

  // ==================== USUARIOS ====================
  usuarios: [
    {
      title: 'Gestión de Usuarios',
      items: [
        { name: 'Todos', href: '/admin/usuarios', icon: UsersIcon },
        { name: 'Lista', href: '/admin/usuarios/lista', icon: ListIcon },
        { name: 'Administradores', href: '/admin/usuarios/admins', icon: ShieldIcon },
      ],
    },
    {
      title: 'Control de Acceso',
      items: [
        { name: 'Roles', href: '/admin/usuarios/roles', icon: ShieldIcon },
        { name: 'Permisos', href: '/admin/usuarios/permisos', icon: LockIcon },
      ],
    },
  ],

  // ==================== MODERACIÓN ====================
  moderacion: [
    {
      title: 'Moderación de Contenido',
      items: [
        { name: 'Dashboard', href: '/admin/moderacion', icon: ShieldIcon },
        { name: 'Panel General', href: '/admin/moderation', icon: EyeIcon },
        { name: 'Comentarios', href: '/admin/comentarios', icon: MessageIcon },
        { name: 'Gestión de Comentarios', href: '/admin/moderacion/comentarios', icon: MessageIcon },
        { name: 'Contenido Bloqueado', href: '/admin/moderacion/contenido-bloqueado', icon: BanIcon },
        { name: 'Reportes', href: '/admin/moderacion/reportes', icon: FlagIcon },
      ],
    },
  ],

  // ==================== ALMACENAMIENTO ====================
  almacenamiento: [
    {
      title: 'Gestión de Almacenamiento',
      items: [
        { name: 'Dashboard', href: '/admin/almacenamiento', icon: DatabaseIcon },
        { name: 'Estadísticas', href: '/admin/almacenamiento/estadisticas', icon: ChartIcon },
        { name: 'Configuración', href: '/admin/almacenamiento/configuracion', icon: SettingsIcon },
      ],
      action: {
        label: 'Subir Archivo',
        href: '/admin/almacenamiento/subir',
      },
    },
  ],

  // ==================== PROCESAMIENTO ====================
  procesamiento: [
    {
      title: 'Gestión de Procesamiento',
      items: [
        { name: 'Dashboard', href: '/admin/procesamiento', icon: CpuIcon },
        { name: 'Colas', href: '/admin/procesamiento/colas', icon: ServerIcon },
        { name: 'Jobs', href: '/admin/procesamiento/jobs', icon: ServerIcon },
        { name: 'Pipelines', href: '/admin/procesamiento/pipelines', icon: ActivityIcon },
        { name: 'Workers', href: '/admin/procesamiento/workers', icon: ServerIcon },
      ],
    },
    {
      title: 'Transcodificación',
      items: [
        { name: 'Transcoding', href: '/admin/transcoding', icon: CpuIcon },
      ],
    },
  ],

  // ==================== PROGRAMACIÓN ====================
  programacion: [
    {
      title: 'Programación',
      items: [
        { name: 'Dashboard', href: '/admin/programacion', icon: CalendarIcon },
        { name: 'Calendario', href: '/admin/programacion/calendario', icon: CalendarIcon },
        { name: 'Scheduler', href: '/admin/scheduler', icon: ClockIcon },
      ],
      action: {
        label: 'Crear Programa',
        href: '/admin/programacion/crear',
      },
    },
  ],

  // ==================== COMUNICACIONES ====================
  comunicaciones: [
    {
      title: 'Canales de Comunicación',
      items: [
        { name: 'Emails', href: '/admin/emails', icon: MailIcon },
        { name: 'SMS', href: '/admin/sms', icon: PhoneIcon },
        { name: 'Notificaciones', href: '/admin/notification', icon: BellIcon },
        { name: 'Chat', href: '/admin/chat', icon: MessageIcon },
        { name: 'Social Media', href: '/admin/social', icon: GlobeIcon },
      ],
    },
  ],

  // ==================== BÚSQUEDA ====================
  busqueda: [
    {
      title: 'Motor de Búsqueda',
      items: [
        { name: 'Dashboard', href: '/admin/search', icon: SearchIcon },
        { name: 'Analytics', href: '/admin/search/analytics', icon: ChartIcon },
        { name: 'Historial', href: '/admin/search/history', icon: FileIcon },
        { name: 'Tendencias', href: '/admin/search/trending', icon: TrendingIcon },
        { name: 'Sin Resultados', href: '/admin/search/no-results', icon: SearchIcon },
      ],
    },
  ],

  // ==================== LOGS ====================
  logs: [
    {
      title: 'Registros del Sistema',
      items: [
        { name: 'Dashboard', href: '/admin/logs', icon: FileIcon },
        { name: 'Sistema', href: '/admin/logs/sistema', icon: ServerIcon },
        { name: 'Errores', href: '/admin/logs/errores', icon: BugIcon },
        { name: 'Auditoría', href: '/admin/logs/auditoria', icon: EyeIcon },
        { name: 'Seguridad', href: '/admin/logs/seguridad', icon: ShieldIcon },
      ],
    },
    {
      title: 'Privacidad y Cumplimiento',
      items: [
        { name: 'GDPR', href: '/admin/logs/gdpr', icon: ShieldIcon },
        { name: 'Compliance', href: '/admin/logs/compliance', icon: FileIcon },
        { name: 'Consentimientos', href: '/admin/logs/consentimientos', icon: LockIcon },
        { name: 'Retención', href: '/admin/logs/retencion', icon: DatabaseIcon },
      ],
    },
  ],

  // ==================== PAGOS ====================
  pagos: [
    {
      title: 'Gestión Financiera',
      items: [
        { name: 'Pagos', href: '/admin/pagos', icon: CreditCardIcon },
        { name: 'Facturación', href: '/admin/facturacion', icon: FileIcon },
        { name: 'Suscripciones', href: '/admin/subscriptions', icon: DollarIcon },
      ],
    },
  ],

  // ==================== WEBHOOKS ====================
  webhooks: [
    {
      title: 'Gestión de Webhooks',
      items: [
        { name: 'Todos', href: '/admin/webhooks', icon: ZapIcon },
        { name: 'Eventos', href: '/admin/webhooks/events', icon: CalendarIcon },
        { name: 'Estadísticas', href: '/admin/webhooks/statistics', icon: ChartIcon },
      ],
      action: {
        label: 'Nuevo Webhook',
        href: '/admin/webhooks/new',
      },
    },
    {
      title: 'Acciones',
      items: [
        { name: 'Enviar', href: '/admin/webhooks/send', icon: ZapIcon },
      ],
    },
  ],

  // ==================== CONFIGURACIÓN ====================
  configuracion: [
    {
      title: 'Configuración General',
      items: [
        { name: 'Dashboard', href: '/admin/configuracion', icon: SettingsIcon },
        { name: 'General', href: '/admin/configuracion/general', icon: SettingsIcon },
        { name: 'CDN', href: '/admin/configuracion/cdn', icon: CloudIcon },
        { name: 'Email', href: '/admin/configuracion/email', icon: MailIcon },
        { name: 'Streaming', href: '/admin/configuracion/streaming', icon: RadioIcon },
        { name: 'SEO', href: '/admin/configuracion/seo', icon: SearchIcon },
        { name: 'Temas', href: '/admin/configuracion/temas', icon: SparklesIcon },
        { name: 'Feature Flags', href: '/admin/configuracion/feature-flags', icon: FlagIcon },
      ],
    },
    {
      title: 'Integraciones',
      items: [
        { name: 'Dashboard', href: '/admin/configuracion/integraciones', icon: CodeIcon },
        { name: 'Analytics', href: '/admin/configuracion/integraciones/analytics', icon: ChartIcon },
        { name: 'Pagos', href: '/admin/configuracion/integraciones/payment', icon: CreditCardIcon },
        { name: 'Social Media', href: '/admin/configuracion/integraciones/social', icon: GlobeIcon },
        { name: 'YouTube', href: '/admin/configuracion/integraciones/youtube', icon: VideoIcon },
      ],
    },
  ],

  // ==================== OTROS ====================
  otros: [
    {
      title: 'Herramientas Adicionales',
      items: [
        { name: 'Publicidad', href: '/admin/ads', icon: DollarIcon },
        { name: 'Recomendaciones', href: '/admin/recommendation', icon: TrendingIcon },
        { name: 'Reportes', href: '/admin/reporting', icon: FileIcon },
      ],
    },
  ],

  // ==================== ACADÉMICO (LEGACY) ====================
  academic: [
    {
      title: 'Gestión Escolar',
      items: [
        { name: 'Estudiantes', href: '/students', icon: UsersIcon },
        { name: 'Familias', href: '/families', icon: UsersIcon },
        { name: 'Profesores', href: '/teachers', icon: UsersIcon },
        { name: 'Personal', href: '/staff', icon: UsersIcon },
      ],
      action: {
        label: 'Nuevo Estudiante',
        href: '/students/create',
      },
    },
    {
      title: 'Académico',
      items: [
        { name: 'Calificaciones', href: '/grades', icon: ChartIcon },
        { name: 'Asistencia', href: '/attendance', icon: CalendarIcon },
        { name: 'Horarios', href: '/schedules', icon: ClockIcon },
        { name: 'Materias', href: '/subjects', icon: BookIcon },
        { name: 'Grupos', href: '/groups', icon: UsersIcon },
      ],
    },
    {
      title: 'Control',
      items: [
        { name: 'Entradas y Salidas', href: '/entry-exit', icon: ClockIcon },
        { name: 'Permisos', href: '/permissions', icon: LockIcon },
        { name: 'Incidencias', href: '/incidents', icon: AlertIcon },
      ],
    },
  ],

  // ==================== RECURSOS ====================
  resources: [
    {
      title: 'Biblioteca',
      items: [
        { name: 'Catálogo', href: '/library/catalog', icon: BookIcon },
        { name: 'Préstamos', href: '/library/loans', icon: FileIcon },
        { name: 'Reservaciones', href: '/library/reservations', icon: CalendarIcon },
      ],
    },
    {
      title: 'Recursos Digitales',
      items: [
        { name: 'Documentos', href: '/resources/documents', icon: FileIcon },
        { name: 'Videos', href: '/resources/videos', icon: VideoIcon },
        { name: 'Material Didáctico', href: '/resources/materials', icon: BookIcon },
      ],
    },
  ],

  // ==================== MENSAJERÍA ====================
  messages: [
    {
      title: 'Comunicación',
      items: [
        { name: 'Bandeja de Entrada', href: '/messages', icon: MailIcon },
        { name: 'Enviados', href: '/messages/sent', icon: MailIcon },
        { name: 'Borradores', href: '/messages/drafts', icon: FileIcon },
        { name: 'Archivados', href: '/messages/archived', icon: DatabaseIcon },
      ],
      action: {
        label: 'Nuevo Mensaje',
        href: '/messages/compose',
      },
    },
    {
      title: 'Notificaciones',
      items: [
        { name: 'Todas', href: '/notifications', icon: BellIcon },
        { name: 'Configuración', href: '/notifications/settings', icon: SettingsIcon },
      ],
    },
    {
      title: 'Anuncios',
      items: [
        { name: 'Publicados', href: '/announcements', icon: BellIcon },
        { name: 'Programados', href: '/announcements/scheduled', icon: CalendarIcon },
      ],
      action: {
        label: 'Nuevo Anuncio',
        href: '/announcements/create',
      },
    },
  ],

  // ==================== TIENDA ====================
  store: [
    {
      title: 'Productos',
      items: [
        { name: 'Todos los Productos', href: '/store/products', icon: BoxIcon },
        { name: 'Categorías', href: '/store/categories', icon: TagIcon },
        { name: 'Inventario', href: '/store/inventory', icon: DatabaseIcon },
      ],
      action: {
        label: 'Nuevo Producto',
        href: '/store/products/create',
      },
    },
    {
      title: 'Ventas',
      items: [
        { name: 'Pedidos', href: '/store/orders', icon: FileIcon },
        { name: 'Carrito', href: '/store/cart', icon: BoxIcon },
        { name: 'Historial', href: '/store/history', icon: ClockIcon },
      ],
    },
    {
      title: 'Configuración',
      items: [
        { name: 'Métodos de Pago', href: '/store/payments', icon: CreditCardIcon },
        { name: 'Envíos', href: '/store/shipping', icon: BoxIcon },
        { name: 'Descuentos', href: '/store/discounts', icon: DollarIcon },
      ],
    },
  ],

  // ==================== DEPORTES ====================
  sports: [
    {
      title: 'Actividades',
      items: [
        { name: 'Equipos', href: '/sports/teams', icon: UsersIcon },
        { name: 'Torneos', href: '/sports/tournaments', icon: TrendingIcon },
        { name: 'Eventos', href: '/sports/events', icon: CalendarIcon },
      ],
    },
    {
      title: 'Instalaciones',
      items: [
        { name: 'Canchas', href: '/sports/facilities', icon: HomeIcon },
        { name: 'Reservaciones', href: '/sports/reservations', icon: CalendarIcon },
      ],
    },
  ],

  // ==================== PASTORAL ====================
  pastoral: [
    {
      title: 'Pastoral',
      items: [
        { name: 'Actividades', href: '/pastoral/activities', icon: CalendarIcon },
        { name: 'Sacramentos', href: '/pastoral/sacraments', icon: BookIcon },
        { name: 'Retiros', href: '/pastoral/retreats', icon: CalendarIcon },
      ],
    },
    {
      title: 'Servicios',
      items: [
        { name: 'Consejería', href: '/pastoral/counseling', icon: MessageIcon },
        { name: 'Voluntariado', href: '/pastoral/volunteering', icon: UsersIcon },
      ],
    },
  ],

  // ==================== CAMPUS ====================
  campus: [
    {
      title: 'Instalaciones',
      items: [
        { name: 'Edificios', href: '/campus/buildings', icon: HomeIcon },
        { name: 'Aulas', href: '/campus/classrooms', icon: HomeIcon },
        { name: 'Laboratorios', href: '/campus/labs', icon: CpuIcon },
        { name: 'Áreas Comunes', href: '/campus/common-areas', icon: HomeIcon },
      ],
    },
    {
      title: 'Reservaciones',
      items: [
        { name: 'Espacios', href: '/campus/reservations', icon: CalendarIcon },
        { name: 'Equipos', href: '/campus/equipment', icon: BoxIcon },
      ],
    },
  ],

  // ==================== TRANSPORTE ====================
  transport: [
    {
      title: 'Rutas',
      items: [
        { name: 'Todas las Rutas', href: '/transport/routes', icon: GlobeIcon },
        { name: 'Horarios', href: '/transport/schedules', icon: ClockIcon },
        { name: 'Paradas', href: '/transport/stops', icon: HomeIcon },
      ],
    },
    {
      title: 'Vehículos',
      items: [
        { name: 'Flota', href: '/transport/fleet', icon: BoxIcon },
        { name: 'Conductores', href: '/transport/drivers', icon: UsersIcon },
        { name: 'Mantenimiento', href: '/transport/maintenance', icon: SettingsIcon },
      ],
    },
    {
      title: 'Seguimiento',
      items: [
        { name: 'En Tiempo Real', href: '/transport/tracking', icon: ActivityIcon },
        { name: 'Historial', href: '/transport/history', icon: FileIcon },
      ],
    },
  ],

  // ==================== COMUNIDAD ====================
  community: [
    {
      title: 'Grupos',
      items: [
        { name: 'Asociación de Padres', href: '/community/parents', icon: UsersIcon },
        { name: 'Alumni', href: '/community/alumni', icon: UsersIcon },
        { name: 'Clubes', href: '/community/clubs', icon: UsersIcon },
      ],
    },
    {
      title: 'Eventos',
      items: [
        { name: 'Próximos', href: '/community/events', icon: CalendarIcon },
        { name: 'Pasados', href: '/community/events/past', icon: FileIcon },
      ],
      action: {
        label: 'Nuevo Evento',
        href: '/community/events/create',
      },
    },
  ],

  // ==================== APOYO ====================
  support: [
    {
      title: 'Psicología',
      items: [
        { name: 'Citas', href: '/support/psychology/appointments', icon: CalendarIcon },
        { name: 'Seguimientos', href: '/support/psychology/followups', icon: FileIcon },
        { name: 'Reportes', href: '/support/psychology/reports', icon: FileIcon },
      ],
    },
    {
      title: 'Necesidades Especiales',
      items: [
        { name: 'Estudiantes', href: '/support/special-needs/students', icon: UsersIcon },
        { name: 'Adecuaciones', href: '/support/special-needs/accommodations', icon: SettingsIcon },
      ],
    },
    {
      title: 'Becas',
      items: [
        { name: 'Solicitudes', href: '/support/scholarships/applications', icon: FileIcon },
        { name: 'Activas', href: '/support/scholarships/active', icon: DollarIcon },
      ],
    },
  ],

  // ==================== FINANCIERO ====================
  financial: [
    {
      title: 'Cobranza',
      items: [
        { name: 'Pagos', href: '/financial/payments', icon: CreditCardIcon },
        { name: 'Facturas', href: '/financial/invoices', icon: FileIcon },
        { name: 'Estados de Cuenta', href: '/financial/statements', icon: FileIcon },
      ],
    },
    {
      title: 'Configuración',
      items: [
        { name: 'Conceptos de Pago', href: '/financial/concepts', icon: DollarIcon },
        { name: 'Descuentos', href: '/financial/discounts', icon: DollarIcon },
        { name: 'Becas', href: '/financial/scholarships', icon: DollarIcon },
      ],
    },
    {
      title: 'Reportes',
      items: [
        { name: 'Ingresos', href: '/financial/reports/income', icon: ChartIcon },
        { name: 'Cartera Vencida', href: '/financial/reports/overdue', icon: AlertIcon },
        { name: 'Proyecciones', href: '/financial/reports/projections', icon: TrendingIcon },
      ],
    },
  ],

  // ==================== REPORTES ====================
  reports: [
    {
      title: 'Académicos',
      items: [
        { name: 'Calificaciones', href: '/reports/grades', icon: ChartIcon },
        { name: 'Asistencia', href: '/reports/attendance', icon: CalendarIcon },
        { name: 'Evaluaciones', href: '/reports/evaluations', icon: FileIcon },
      ],
    },
    {
      title: 'Administrativos',
      items: [
        { name: 'Inscripciones', href: '/reports/enrollments', icon: FileIcon },
        { name: 'Personal', href: '/reports/staff', icon: UsersIcon },
        { name: 'Financieros', href: '/reports/financial', icon: DollarIcon },
      ],
    },
    {
      title: 'Análisis',
      items: [
        { name: 'Estadísticas', href: '/reports/statistics', icon: PieChartIcon },
        { name: 'Tendencias', href: '/reports/trends', icon: TrendingIcon },
        { name: 'Comparativos', href: '/reports/comparisons', icon: ChartIcon },
      ],
    },
  ],

  // ==================== ADMINISTRACIÓN ====================
  admin: [
    {
      title: 'Usuarios',
      items: [
        { name: 'Todos los Usuarios', href: '/admin/users', icon: UsersIcon },
        { name: 'Roles', href: '/admin/roles', icon: ShieldIcon },
        { name: 'Permisos', href: '/admin/permissions', icon: LockIcon },
      ],
      action: {
        label: 'Nuevo Usuario',
        href: '/admin/users/create',
      },
    },
    {
      title: 'Sistema',
      items: [
        { name: 'Configuración General', href: '/admin/settings', icon: SettingsIcon },
        { name: 'Ciclos Escolares', href: '/admin/school-years', icon: CalendarIcon },
        { name: 'Planteles', href: '/admin/campuses', icon: HomeIcon },
      ],
    },
    {
      title: 'Integraciones',
      items: [
        { name: 'API', href: '/admin/api', icon: CodeIcon },
        { name: 'Webhooks', href: '/admin/webhooks', icon: ZapIcon },
        { name: 'Terceros', href: '/admin/integrations', icon: LinkIcon },
      ],
    },
  ],

  // ==================== CONFIGURACIÓN ====================
  settings: [
    {
      title: 'Mi Cuenta',
      items: [
        { name: 'Perfil', href: '/settings/profile', icon: UsersIcon },
        { name: 'Seguridad', href: '/settings/security', icon: LockIcon },
        { name: 'Notificaciones', href: '/settings/notifications', icon: BellIcon },
      ],
    },
    {
      title: 'Preferencias',
      items: [
        { name: 'Apariencia', href: '/settings/appearance', icon: SparklesIcon },
        { name: 'Idioma', href: '/settings/language', icon: GlobeIcon },
        { name: 'Accesibilidad', href: '/settings/accessibility', icon: EyeIcon },
      ],
    },
  ],

  // ==================== MANTENIMIENTO ====================
  maintenance: [
    {
      title: 'Solicitudes',
      items: [
        { name: 'Pendientes', href: '/maintenance/pending', icon: ClockIcon },
        { name: 'En Proceso', href: '/maintenance/in-progress', icon: ActivityIcon },
        { name: 'Completadas', href: '/maintenance/completed', icon: FileIcon },
      ],
      action: {
        label: 'Nueva Solicitud',
        href: '/maintenance/create',
      },
    },
    {
      title: 'Inventario',
      items: [
        { name: 'Equipos', href: '/maintenance/equipment', icon: BoxIcon },
        { name: 'Suministros', href: '/maintenance/supplies', icon: DatabaseIcon },
      ],
    },
    {
      title: 'Programación',
      items: [
        { name: 'Mantenimiento Preventivo', href: '/maintenance/preventive', icon: SettingsIcon },
        { name: 'Calendario', href: '/maintenance/calendar', icon: CalendarIcon },
      ],
    },
  ],
};

// ==================== HELPER PARA OBTENER NOMBRE DE CATEGORÍA ====================
export const getCategoryName = (categoryId: string): string => {
  const categoryNames: Record<string, string> = {
    dashboard: 'Dashboard',
    contenido: 'Contenido',
    analytics: 'Analytics',
    usuarios: 'Usuarios',
    moderacion: 'Moderación',
    almacenamiento: 'Almacenamiento',
    procesamiento: 'Procesamiento',
    programacion: 'Programación',
    comunicaciones: 'Comunicaciones',
    busqueda: 'Búsqueda',
    logs: 'Logs',
    pagos: 'Pagos',
    webhooks: 'Webhooks',
    configuracion: 'Configuración',
    otros: 'Otros',
  };

  return categoryNames[categoryId] || categoryId;
};

export default navigationConfig;
