'use client';

import { 
  LayoutDashboard, 
  Video, 
  Radio, 
  Users, 
  Settings, 
  BarChart3, 
  Calendar, 
  Shield, 
  FileText,
  Play,
  List,
  Flag,
  Tv,
  Home,
  Eye,
  Globe,
  PieChart,
  TrendingUp,
  DollarSign,
  FileBarChart,
  Download,
  Filter,
  MessageSquare,
  AlertTriangle,
  Ban,
  Clock,
  Server,
  Bug,
  Activity,
  Mail,
  Palette,
  Search,
  Zap,
  Link,
  Youtube,
  CreditCard,
  Share2,
  ListMusic,
  UserCog,
  Lock,
} from 'lucide-react';
import { AdminShell, NavItemConfig } from '@/components/admin';

const navigation: NavItemConfig[] = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { 
    name: 'Contenido', 
    href: '/admin/contenido', 
    icon: Video,
    children: [
      { name: 'Videos', href: '/admin/contenido/videos', icon: Play },
      { name: 'Streams', href: '/admin/contenido/streams', icon: Radio },
      { name: 'Categorías', href: '/admin/contenido/categorias', icon: List },
      { name: 'Canales', href: '/admin/contenido/canales', icon: Tv },
      { name: 'Playlists', href: '/admin/contenido/playlists', icon: ListMusic },
    ]
  },
  { 
    name: 'Usuarios', 
    href: '/admin/usuarios', 
    icon: Users,
    children: [
      { name: 'Lista', href: '/admin/usuarios/lista', icon: Users },
      { name: 'Administradores', href: '/admin/usuarios/admins', icon: UserCog },
      { name: 'Roles', href: '/admin/usuarios/roles', icon: Shield },
      { name: 'Permisos', href: '/admin/usuarios/permisos', icon: Lock },
    ]
  },
  { 
    name: 'Analytics', 
    href: '/admin/analytics', 
    icon: BarChart3,
    children: [
      { name: 'Overview', href: '/admin/analytics/overview', icon: PieChart },
      { 
        name: 'Audiencia', 
        href: '/admin/analytics/audiencia', 
        icon: Users,
        children: [
          { name: 'General', href: '/admin/analytics/audiencia', icon: Users },
          { name: 'Demográfica', href: '/admin/analytics/audiencia/demografica', icon: PieChart },
          { name: 'Geográfica', href: '/admin/analytics/audiencia/geografica', icon: Globe },
          { name: 'Comportamiento', href: '/admin/analytics/audiencia/comportamiento', icon: Activity },
        ]
      },
      { 
        name: 'Contenido', 
        href: '/admin/analytics/contenido', 
        icon: Video,
        children: [
          { name: 'General', href: '/admin/analytics/contenido', icon: Video },
          { name: 'Videos', href: '/admin/analytics/contenido/videos', icon: Play },
          { name: 'Streams', href: '/admin/analytics/contenido/streams', icon: Radio },
        ]
      },
      { 
        name: 'Engagement', 
        href: '/admin/analytics/engagement', 
        icon: TrendingUp,
        children: [
          { name: 'General', href: '/admin/analytics/engagement', icon: TrendingUp },
          { name: 'Interacciones', href: '/admin/analytics/engagement/interacciones', icon: MessageSquare },
          { name: 'Retención', href: '/admin/analytics/engagement/retencion', icon: Clock },
        ]
      },
      { name: 'Revenue', href: '/admin/analytics/revenue', icon: DollarSign },
      { 
        name: 'Reportes', 
        href: '/admin/analytics/reportes', 
        icon: FileBarChart,
        children: [
          { name: 'General', href: '/admin/analytics/reportes', icon: FileBarChart },
          { name: 'Exportar', href: '/admin/analytics/reportes/exportar', icon: Download },
          { name: 'Personalizado', href: '/admin/analytics/reportes/personalizado', icon: Filter },
        ]
      },
    ]
  },
  { 
    name: 'Programación', 
    href: '/admin/programacion', 
    icon: Calendar,
    children: [
      { name: 'General', href: '/admin/programacion', icon: Calendar },
      { name: 'Calendario', href: '/admin/programacion/calendario', icon: Calendar },
      { name: 'Crear', href: '/admin/programacion/crear', icon: Play },
    ]
  },
  { 
    name: 'Moderación', 
    href: '/admin/moderacion', 
    icon: Flag,
    children: [
      { name: 'General', href: '/admin/moderacion', icon: Flag },
      { name: 'Comentarios', href: '/admin/moderacion/comentarios', icon: MessageSquare },
      { name: 'Pendientes', href: '/admin/moderacion/comentarios/pendientes', icon: Clock },
      { name: 'Contenido Bloqueado', href: '/admin/moderacion/contenido-bloqueado', icon: Ban },
      { name: 'Reportes', href: '/admin/moderacion/reportes', icon: AlertTriangle },
    ]
  },
  { 
    name: 'Logs', 
    href: '/admin/logs', 
    icon: FileText,
    children: [
      { name: 'General', href: '/admin/logs', icon: FileText },
      { name: 'Auditoría', href: '/admin/logs/auditoria', icon: Eye },
      { name: 'Errores', href: '/admin/logs/errores', icon: Bug },
      { name: 'Sistema', href: '/admin/logs/sistema', icon: Server },
    ]
  },
  { 
    name: 'Configuración', 
    href: '/admin/configuracion', 
    icon: Settings,
    children: [
      { name: 'General', href: '/admin/configuracion/general', icon: Settings },
      { name: 'CDN', href: '/admin/configuracion/cdn', icon: Globe },
      { name: 'Email', href: '/admin/configuracion/email', icon: Mail },
      { name: 'Feature Flags', href: '/admin/configuracion/feature-flags', icon: Zap },
      { name: 'SEO', href: '/admin/configuracion/seo', icon: Search },
      { name: 'Streaming', href: '/admin/configuracion/streaming', icon: Radio },
      { name: 'Temas', href: '/admin/configuracion/temas', icon: Palette },
      { 
        name: 'Integraciones', 
        href: '/admin/configuracion/integraciones', 
        icon: Link,
        children: [
          { name: 'General', href: '/admin/configuracion/integraciones', icon: Link },
          { name: 'Analytics', href: '/admin/configuracion/integraciones/analytics', icon: BarChart3 },
          { name: 'Pagos', href: '/admin/configuracion/integraciones/payment', icon: CreditCard },
          { name: 'Social', href: '/admin/configuracion/integraciones/social', icon: Share2 },
          { name: 'YouTube', href: '/admin/configuracion/integraciones/youtube', icon: Youtube },
        ]
      },
    ]
  },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const handleLogout = () => {
    // TODO: Implementar logout
    console.log('Logout clicked');
  };

  return (
    <AdminShell 
      navigation={navigation}
      title="Panel de Administración"
      user={{ name: 'Admin' }}
      onLogout={handleLogout}
    >
      {children}
    </AdminShell>
  );
}
