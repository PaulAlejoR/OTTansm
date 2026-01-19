'use client';

/**
 * Panel de Administración de Chat
 * Gestión de salas, mensajes y moderación
 */

import { useState, useMemo } from 'react';
import {
  useChatStats,
  useAllRooms,
  useAdminDeleteRoom,
  useAdminDeleteMessage,
  useBanUser,
  useUnbanUser,
  useParticipants,
  useMessages,
  useRoomTypeFormatter,
} from '@/hooks/useChat';
import { chatService } from '@/services/chat';
import {
  ChatRoomType,
  MessageType,
  ParticipantRole,
} from '@/types/chat.types';
import type {
  IChatRoom,
  IChatMessage,
  IChatParticipant,
  QueryRoomsDto,
} from '@/types/chat.types';

// =============================================================================
// COMPONENTES DE UI
// =============================================================================

function StatsCard({ 
  title, 
  value, 
  icon, 
  trend,
  color = 'blue' 
}: { 
  title: string; 
  value: string | number; 
  icon: string;
  trend?: { value: number; label: string };
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
}) {
  const colorClasses = {
    blue: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    green: 'bg-green-500/10 border-green-500/20 text-green-400',
    yellow: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400',
    red: 'bg-red-500/10 border-red-500/20 text-red-400',
    purple: 'bg-purple-500/10 border-purple-500/20 text-purple-400',
  };

  return (
    <div className={`rounded-xl border p-6 ${colorClasses[color]}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm opacity-80">{title}</p>
          <p className="text-3xl font-bold mt-1">{value}</p>
          {trend && (
            <p className={`text-xs mt-2 ${trend.value >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value)}% {trend.label}
            </p>
          )}
        </div>
        <span className="text-4xl">{icon}</span>
      </div>
    </div>
  );
}

function Badge({ 
  children, 
  variant = 'default' 
}: { 
  children: React.ReactNode; 
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
}) {
  const variants = {
    default: 'bg-gray-500/20 text-gray-300',
    success: 'bg-green-500/20 text-green-400',
    warning: 'bg-yellow-500/20 text-yellow-400',
    danger: 'bg-red-500/20 text-red-400',
    info: 'bg-blue-500/20 text-blue-400',
  };

  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  );
}

function Button({ 
  children, 
  onClick, 
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
}: { 
  children: React.ReactNode; 
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
}) {
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'bg-gray-700 hover:bg-gray-600 text-white',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
    ghost: 'bg-transparent hover:bg-gray-700 text-gray-300',
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}

function LoadingSpinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <div className={`${sizes[size]} border-2 border-blue-500 border-t-transparent rounded-full animate-spin`} />
  );
}

function EmptyState({ 
  icon, 
  title, 
  description 
}: { 
  icon: string; 
  title: string; 
  description: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <span className="text-6xl mb-4">{icon}</span>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}

// =============================================================================
// COMPONENTE PRINCIPAL
// =============================================================================

type Tab = 'overview' | 'rooms' | 'moderation';

export default function AdminChatPage() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [selectedRoom, setSelectedRoom] = useState<IChatRoom | null>(null);
  const [showRoomDetails, setShowRoomDetails] = useState(false);
  
  // Filtros para salas
  const [roomFilters, setRoomFilters] = useState<QueryRoomsDto>({
    page: 1,
    limit: 20,
  });

  // Queries
  const { data: stats, isLoading: loadingStats } = useChatStats();
  const { data: roomsData, isLoading: loadingRooms, refetch: refetchRooms } = useAllRooms(roomFilters);

  const tabs = [
    { id: 'overview' as Tab, label: 'Resumen', icon: '📊' },
    { id: 'rooms' as Tab, label: 'Salas', icon: '💬' },
    { id: 'moderation' as Tab, label: 'Moderación', icon: '🛡️' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="border-b border-gray-800 bg-gray-900/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Administración de Chat</h1>
              <p className="text-gray-400 text-sm mt-1">
                Gestiona salas, mensajes y moderación
              </p>
            </div>
            <Button onClick={() => refetchRooms()}>
              🔄 Actualizar
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 text-sm font-medium transition-colors relative ${
                  activeTab === tab.id
                    ? 'text-blue-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'overview' && (
          <OverviewTab stats={stats} loading={loadingStats} />
        )}
        {activeTab === 'rooms' && (
          <RoomsTab
            rooms={roomsData?.data || []}
            total={roomsData?.meta?.total || 0}
            loading={loadingRooms}
            filters={roomFilters}
            onFiltersChange={setRoomFilters}
            onSelectRoom={(room) => {
              setSelectedRoom(room);
              setShowRoomDetails(true);
            }}
          />
        )}
        {activeTab === 'moderation' && (
          <ModerationTab />
        )}
      </div>

      {/* Room Details Modal */}
      {showRoomDetails && selectedRoom && (
        <RoomDetailsModal
          room={selectedRoom}
          onClose={() => {
            setShowRoomDetails(false);
            setSelectedRoom(null);
          }}
        />
      )}
    </div>
  );
}

// =============================================================================
// OVERVIEW TAB
// =============================================================================

function OverviewTab({ 
  stats, 
  loading 
}: { 
  stats?: { 
    totalRooms: number;
    totalMessages: number;
    activeUsers: number;
    roomsByType: Record<string, number>;
    todayMessages: number;
  }; 
  loading: boolean;
}) {
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Salas"
          value={stats?.totalRooms || 0}
          icon="💬"
          color="blue"
        />
        <StatsCard
          title="Total Mensajes"
          value={stats?.totalMessages?.toLocaleString() || 0}
          icon="📨"
          color="green"
        />
        <StatsCard
          title="Usuarios Activos"
          value={stats?.activeUsers || 0}
          icon="👥"
          color="purple"
        />
        <StatsCard
          title="Mensajes (hoy)"
          value={stats?.todayMessages?.toLocaleString() || 0}
          icon="📈"
          color="yellow"
        />
      </div>

      {/* Rooms by Type */}
      <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-semibold mb-4">Salas por Tipo</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(ChatRoomType).map(([key, type]) => {
            const { label, icon } = chatService.formatRoomType(type);
            const count = stats?.roomsByType?.[type] || 0;
            return (
              <div key={key} className="bg-gray-700/50 rounded-lg p-4 text-center">
                <span className="text-3xl">{icon}</span>
                <p className="text-2xl font-bold mt-2">{count}</p>
                <p className="text-sm text-gray-400">{label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-semibold mb-4">Acciones Rápidas</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center gap-3 p-4 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors">
            <span className="text-2xl">🔍</span>
            <div className="text-left">
              <p className="font-medium">Buscar Mensajes</p>
              <p className="text-sm text-gray-400">Buscar en todas las salas</p>
            </div>
          </button>
          <button className="flex items-center gap-3 p-4 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors">
            <span className="text-2xl">🚫</span>
            <div className="text-left">
              <p className="font-medium">Usuarios Baneados</p>
              <p className="text-sm text-gray-400">Gestionar bans</p>
            </div>
          </button>
          <button className="flex items-center gap-3 p-4 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors">
            <span className="text-2xl">📋</span>
            <div className="text-left">
              <p className="font-medium">Reportes</p>
              <p className="text-sm text-gray-400">Ver mensajes reportados</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// ROOMS TAB
// =============================================================================

function RoomsTab({
  rooms,
  total,
  loading,
  filters,
  onFiltersChange,
  onSelectRoom,
}: {
  rooms: IChatRoom[];
  total: number;
  loading: boolean;
  filters: QueryRoomsDto;
  onFiltersChange: (filters: QueryRoomsDto) => void;
  onSelectRoom: (room: IChatRoom) => void;
}) {
  const { formatRoomType } = useRoomTypeFormatter();
  const deleteRoom = useAdminDeleteRoom();

  const handleTypeFilter = (type: ChatRoomType | undefined) => {
    onFiltersChange({ ...filters, type, page: 1 });
  };

  const handleDeleteRoom = async (roomId: string) => {
    if (!confirm('¿Estás seguro de eliminar esta sala? Esta acción no se puede deshacer.')) {
      return;
    }
    try {
      await deleteRoom.mutateAsync(roomId);
    } catch (error) {
      console.error('Error al eliminar sala:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex gap-2">
          <Button
            variant={!filters.type ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => handleTypeFilter(undefined)}
          >
            Todas
          </Button>
          {Object.values(ChatRoomType).map((type) => {
            const { label, icon } = formatRoomType(type);
            return (
              <Button
                key={type}
                variant={filters.type === type ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => handleTypeFilter(type)}
              >
                {icon} {label}
              </Button>
            );
          })}
        </div>
        <div className="ml-auto text-sm text-gray-400">
          {total} sala{total !== 1 ? 's' : ''} encontrada{total !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Rooms List */}
      {rooms.length === 0 ? (
        <EmptyState
          icon="💬"
          title="No hay salas"
          description="No se encontraron salas con los filtros aplicados"
        />
      ) : (
        <div className="bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700 text-left">
                <th className="px-4 py-3 text-sm font-medium text-gray-400">Sala</th>
                <th className="px-4 py-3 text-sm font-medium text-gray-400">Tipo</th>
                <th className="px-4 py-3 text-sm font-medium text-gray-400">Participantes</th>
                <th className="px-4 py-3 text-sm font-medium text-gray-400">Mensajes</th>
                <th className="px-4 py-3 text-sm font-medium text-gray-400">Creada</th>
                <th className="px-4 py-3 text-sm font-medium text-gray-400">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => {
                const { label, icon } = formatRoomType(room.type);
                return (
                  <tr key={room.id} className="border-b border-gray-700/50 hover:bg-gray-700/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {room.avatarUrl ? (
                          <img
                            src={room.avatarUrl}
                            alt={room.name || 'Sala'}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center">
                            <span className="text-lg">{icon}</span>
                          </div>
                        )}
                        <div>
                          <p className="font-medium">{room.name || `Sala ${room.id.slice(0, 8)}`}</p>
                          {room.description && (
                            <p className="text-sm text-gray-400 truncate max-w-xs">
                              {room.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="info">{label}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-gray-300">{room.participantCount || room.participants?.length || 0}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-gray-300">-</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-gray-400 text-sm">
                        {new Date(room.createdAt).toLocaleDateString('es-ES')}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onSelectRoom(room)}
                        >
                          👁️
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleDeleteRoom(room.id)}
                          disabled={deleteRoom.isPending}
                        >
                          🗑️
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {total > (filters.limit || 20) && (
        <div className="flex justify-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            disabled={(filters.page || 1) <= 1}
            onClick={() => onFiltersChange({ ...filters, page: (filters.page || 1) - 1 })}
          >
            ← Anterior
          </Button>
          <span className="px-4 py-2 text-sm text-gray-400">
            Página {filters.page || 1} de {Math.ceil(total / (filters.limit || 20))}
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={(filters.page || 1) >= Math.ceil(total / (filters.limit || 20))}
            onClick={() => onFiltersChange({ ...filters, page: (filters.page || 1) + 1 })}
          >
            Siguiente →
          </Button>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// MODERATION TAB
// =============================================================================

function ModerationTab() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAction, setSelectedAction] = useState<'ban' | 'unban' | 'mute' | null>(null);
  const [targetUser, setTargetUser] = useState<{ odot: string; roomId: string } | null>(null);

  const banUser = useBanUser();
  const unbanUser = useUnbanUser();

  const handleBan = async () => {
    if (!targetUser) return;
    try {
      await banUser.mutateAsync({
        roomId: targetUser.roomId,
        odot: targetUser.odot,
      });
      setSelectedAction(null);
      setTargetUser(null);
    } catch (error) {
      console.error('Error al banear usuario:', error);
    }
  };

  const handleUnban = async () => {
    if (!targetUser) return;
    try {
      await unbanUser.mutateAsync({
        roomId: targetUser.roomId,
        odot: targetUser.odot,
      });
      setSelectedAction(null);
      setTargetUser(null);
    } catch (error) {
      console.error('Error al desbanear usuario:', error);
    }
  };

  return (
    <div className="space-y-8">
      {/* Search */}
      <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-semibold mb-4">Buscar Usuario</h3>
        <div className="flex gap-4">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="ID de usuario o nombre..."
            className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Button>🔍 Buscar</Button>
        </div>
      </div>

      {/* Moderation Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span>🚫</span> Usuarios Baneados
          </h3>
          <p className="text-gray-400 text-sm mb-4">
            Lista de usuarios baneados globalmente o por sala
          </p>
          <Button variant="secondary" className="w-full">
            Ver Lista
          </Button>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span>🔇</span> Usuarios Silenciados
          </h3>
          <p className="text-gray-400 text-sm mb-4">
            Usuarios que no pueden enviar mensajes temporalmente
          </p>
          <Button variant="secondary" className="w-full">
            Ver Lista
          </Button>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span>⚠️</span> Mensajes Reportados
          </h3>
          <p className="text-gray-400 text-sm mb-4">
            Mensajes que han sido reportados por usuarios
          </p>
          <Button variant="secondary" className="w-full">
            Ver Reportes
          </Button>
        </div>
      </div>

      {/* Moderation Guidelines */}
      <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-semibold mb-4">Guía de Moderación</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-yellow-400 mb-2">⚠️ Advertencia</h4>
            <p className="text-sm text-gray-400">
              Para ofensas menores o primer incidente. Envía un mensaje privado al usuario.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-orange-400 mb-2">🔇 Silenciar</h4>
            <p className="text-sm text-gray-400">
              Para spam o comportamiento disruptivo. Temporalmente impide enviar mensajes.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-red-400 mb-2">🚫 Banear</h4>
            <p className="text-sm text-gray-400">
              Para ofensas graves o reincidentes. Puede ser temporal o permanente.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-red-600 mb-2">🗑️ Eliminar Contenido</h4>
            <p className="text-sm text-gray-400">
              Elimina mensajes que violen las reglas de la comunidad.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// ROOM DETAILS MODAL
// =============================================================================

function RoomDetailsModal({
  room,
  onClose,
}: {
  room: IChatRoom;
  onClose: () => void;
}) {
  const [activeTab, setActiveTab] = useState<'info' | 'participants' | 'messages'>('info');
  const { formatRoomType, formatParticipantRole } = useRoomTypeFormatter();
  const { data: participants, isLoading: loadingParticipants } = useParticipants(room.id);
  const { 
    data: messagesData, 
    isLoading: loadingMessages,
    fetchNextPage,
    hasNextPage,
  } = useMessages(room.id, { limit: 50 });

  const messages = useMemo(() => {
    return messagesData?.pages.flatMap((page) => page.data) || [];
  }, [messagesData]);

  const { label: typeLabel, icon: typeIcon } = formatRoomType(room.type);

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {room.avatarUrl ? (
              <img
                src={room.avatarUrl}
                alt={room.name || 'Sala'}
                className="w-12 h-12 rounded-full object-cover"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gray-600 flex items-center justify-center">
                <span className="text-2xl">{typeIcon}</span>
              </div>
            )}
            <div>
              <h2 className="text-xl font-bold">{room.name || `Sala ${room.id.slice(0, 8)}`}</h2>
              <p className="text-sm text-gray-400">{typeLabel} • ID: {room.id}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white p-2"
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-700 px-6">
          <nav className="flex gap-4">
            {[
              { id: 'info', label: 'Información', icon: 'ℹ️' },
              { id: 'participants', label: 'Participantes', icon: '👥' },
              { id: 'messages', label: 'Mensajes', icon: '💬' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-3 py-3 text-sm font-medium transition-colors relative ${
                  activeTab === tab.id
                    ? 'text-blue-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'info' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-gray-400">Creada</label>
                  <p className="text-white">
                    {new Date(room.createdAt).toLocaleString('es-ES')}
                  </p>
                </div>
                <div>
                  <label className="text-sm text-gray-400">Última actividad</label>
                  <p className="text-white">
                    {room.lastActivityAt
                      ? new Date(room.lastActivityAt).toLocaleString('es-ES')
                      : 'Sin actividad'}
                  </p>
                </div>
                <div>
                  <label className="text-sm text-gray-400">Participantes</label>
                  <p className="text-white">{room.participantCount || room.participants?.length || 0}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-400">Total mensajes</label>
                  <p className="text-white">-</p>
                </div>
              </div>

              {room.description && (
                <div>
                  <label className="text-sm text-gray-400">Descripción</label>
                  <p className="text-white mt-1">{room.description}</p>
                </div>
              )}

              {room.settings && (
                <div>
                  <label className="text-sm text-gray-400 block mb-2">Configuración</label>
                  <div className="bg-gray-700/50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Solo admins pueden publicar</span>
                      <span className={room.settings.onlyAdminsCanPost ? 'text-green-400' : 'text-gray-500'}>
                        {room.settings.onlyAdminsCanPost ? 'Sí' : 'No'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Máximo participantes</span>
                      <span className="text-white">{room.settings.maxParticipants}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Cámara lenta (segundos)</span>
                      <span className="text-white">{room.settings.slowModeSeconds || 'Desactivado'}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'participants' && (
            <div>
              {loadingParticipants ? (
                <div className="flex justify-center py-8">
                  <LoadingSpinner />
                </div>
              ) : participants && participants.length > 0 ? (
                <div className="space-y-2">
                  {participants.map((participant) => {
                    const { label: roleLabel, color, icon } = formatParticipantRole(participant.role);
                    return (
                      <div
                        key={participant.odot}
                        className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          {participant.user?.avatarUrl ? (
                            <img
                              src={participant.user.avatarUrl}
                              alt={participant.user.username || 'Usuario'}
                              className="w-10 h-10 rounded-full"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center">
                              👤
                            </div>
                          )}
                          <div>
                            <p className="font-medium">
                              {participant.user?.displayName || participant.user?.username || 'Usuario'}
                            </p>
                            <p className="text-sm text-gray-400">
                              <span className={color}>{icon} {roleLabel}</span>
                              {participant.isBanned && <span className="ml-2 text-red-400">🚫 Baneado</span>}
                              {participant.isMuted && <span className="ml-2 text-yellow-400">🔇 Silenciado</span>}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {!participant.isBanned ? (
                            <Button variant="danger" size="sm">
                              Banear
                            </Button>
                          ) : (
                            <Button variant="secondary" size="sm">
                              Desbanear
                            </Button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  icon="👥"
                  title="Sin participantes"
                  description="No hay participantes en esta sala"
                />
              )}
            </div>
          )}

          {activeTab === 'messages' && (
            <div>
              {loadingMessages ? (
                <div className="flex justify-center py-8">
                  <LoadingSpinner />
                </div>
              ) : messages.length > 0 ? (
                <div className="space-y-4">
                  {messages.map((message) => (
                    <MessageItem key={message.id} message={message} />
                  ))}
                  {hasNextPage && (
                    <div className="text-center">
                      <Button variant="secondary" onClick={() => fetchNextPage()}>
                        Cargar más mensajes
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <EmptyState
                  icon="💬"
                  title="Sin mensajes"
                  description="No hay mensajes en esta sala"
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// MESSAGE ITEM
// =============================================================================

function MessageItem({ message }: { message: IChatMessage }) {
  const { formatMessageType, formatMessageStatus, formatRelativeTime } = useRoomTypeFormatter();
  const deleteMessage = useAdminDeleteMessage();

  const handleDelete = async () => {
    if (!confirm('¿Eliminar este mensaje?')) return;
    try {
      await deleteMessage.mutateAsync(message.id);
    } catch (error) {
      console.error('Error al eliminar mensaje:', error);
    }
  };

  return (
    <div className="flex gap-3 p-3 bg-gray-700/30 rounded-lg group">
      {message.senderAvatar ? (
        <img
          src={message.senderAvatar}
          alt={message.senderName || 'Usuario'}
          className="w-10 h-10 rounded-full"
        />
      ) : (
        <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center flex-shrink-0">
          👤
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-medium">
            {message.senderName || 'Usuario'}
          </span>
          <span className="text-xs text-gray-500">
            {formatRelativeTime(message.createdAt)}
          </span>
          {message.isEdited && (
            <span className="text-xs text-gray-500">(editado)</span>
          )}
        </div>
        <p className="text-gray-300 break-words">{message.content}</p>
        {message.attachments && message.attachments.length > 0 && (
          <div className="flex gap-2 mt-2">
            {message.attachments.map((att, idx) => (
              <Badge key={idx} variant="info">
                {att.type === 'image' ? '🖼️' : att.type === 'video' ? '🎬' : '📎'} {att.filename || 'Adjunto'}
              </Badge>
            ))}
          </div>
        )}
        {message.reactions && message.reactions.length > 0 && (
          <div className="flex gap-1 mt-2">
            {message.reactions.map((reaction, idx) => (
              <span key={idx} className="px-2 py-0.5 bg-gray-600 rounded text-sm">
                {reaction.emoji} {reaction.count}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="danger"
          size="sm"
          onClick={handleDelete}
          disabled={deleteMessage.isPending}
        >
          🗑️
        </Button>
      </div>
    </div>
  );
}
