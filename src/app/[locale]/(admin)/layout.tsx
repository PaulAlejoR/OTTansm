'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
  Menu,
  X,
  ChevronDown,
  Home,
  Play,
  List,
  Flag,
  LogOut
} from 'lucide-react';
import { useState } from 'react';

interface NavItem {
  name: string;
  href: string;
  icon: any;
  children?: NavItem[];
}

const navigation: NavItem[] = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { 
    name: 'Contenido', 
    href: '/admin/contenido', 
    icon: Video,
    children: [
      { name: 'Videos', href: '/admin/contenido/videos', icon: Play },
      { name: 'Streams', href: '/admin/contenido/streams', icon: Radio },
      { name: 'Categorías', href: '/admin/contenido/categorias', icon: List },
      { name: 'Playlists', href: '/admin/contenido/playlists', icon: List },
    ]
  },
  { 
    name: 'Usuarios', 
    href: '/admin/usuarios', 
    icon: Users,
    children: [
      { name: 'Lista', href: '/admin/usuarios/lista', icon: Users },
      { name: 'Roles', href: '/admin/usuarios/roles', icon: Shield },
      { name: 'Permisos', href: '/admin/usuarios/permisos', icon: Shield },
    ]
  },
  { 
    name: 'Analytics', 
    href: '/admin/analytics', 
    icon: BarChart3,
    children: [
      { name: 'Overview', href: '/admin/analytics/overview', icon: BarChart3 },
      { name: 'Audiencia', href: '/admin/analytics/audiencia', icon: Users },
      { name: 'Contenido', href: '/admin/analytics/contenido', icon: Video },
      { name: 'Revenue', href: '/admin/analytics/revenue', icon: BarChart3 },
    ]
  },
  { name: 'Programación', href: '/admin/programacion', icon: Calendar },
  { name: 'Moderación', href: '/admin/moderacion', icon: Flag },
  { name: 'Logs', href: '/admin/logs', icon: FileText },
  { name: 'Configuración', href: '/admin/configuracion', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpanded = (name: string) => {
    setExpandedItems(prev => 
      prev.includes(name) 
        ? prev.filter(item => item !== name)
        : [...prev, name]
    );
  };

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-zinc-900 border-r border-zinc-800 transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-zinc-800">
            <Link href="/admin/dashboard" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                <Home className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">Admin</span>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-zinc-400 hover:text-white"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4 px-3">
            <div className="space-y-1">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.children ? (
                    <div>
                      <button
                        onClick={() => toggleExpanded(item.name)}
                        className={`
                          w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors
                          ${isActive(item.href)
                            ? 'bg-purple-600 text-white'
                            : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                          }
                        `}
                      >
                        <div className="flex items-center gap-3">
                          <item.icon className="h-5 w-5" />
                          <span>{item.name}</span>
                        </div>
                        <ChevronDown className={`h-4 w-4 transition-transform ${expandedItems.includes(item.name) ? 'rotate-180' : ''}`} />
                      </button>
                      {expandedItems.includes(item.name) && (
                        <div className="mt-1 ml-4 space-y-1">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={`
                                flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                                ${isActive(child.href)
                                  ? 'bg-purple-600/20 text-purple-400'
                                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                                }
                              `}
                            >
                              <child.icon className="h-4 w-4" />
                              <span>{child.name}</span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className={`
                        flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                        ${isActive(item.href)
                          ? 'bg-purple-600 text-white'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                        }
                      `}
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item.name}</span>
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </nav>

          {/* Footer */}
          <div className="border-t border-zinc-800 p-4">
            <Link
              href="/"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              <Home className="h-5 w-5" />
              <span>Ir al sitio</span>
            </Link>
            <button
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-zinc-800 transition-colors mt-1"
            >
              <LogOut className="h-5 w-5" />
              <span>Cerrar sesión</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <div className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-zinc-800 bg-zinc-900/95 backdrop-blur-sm px-4 lg:px-8">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-zinc-400 hover:text-white"
          >
            <Menu className="h-6 w-6" />
          </button>
          
          <div className="flex-1 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">
              Panel de Administración
            </h2>
            <div className="flex items-center gap-3">
              <div className="text-sm text-zinc-400">
                Admin User
              </div>
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-600 to-blue-600" />
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
