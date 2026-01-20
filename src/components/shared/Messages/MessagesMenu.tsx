'use client';

import { useState, useRef, useEffect } from 'react';

const THEME = {
  primary: '#6366f1',
  light: '#eef2ff',
  hover: '#e0e7ff',
};
import Link from 'next/link';

// ==================== ICONOS ====================
const MessagesIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
  </svg>
);

// ==================== TIPOS ====================
interface Message {
  id: string;
  from: string;
  fromInitials: string;
  subject: string;
  preview: string;
  time: string;
  read: boolean;
}

interface MessagesMenuProps {
  unreadCount?: number;
  messages?: Message[];
}

// ==================== MENSAJES DEMO ====================
const demoMessages: Message[] = [
  {
    id: '1',
    from: 'María García',
    fromInitials: 'MG',
    subject: 'Reunión de padres',
    preview: 'Le escribo para confirmar su asistencia a la reunión del próximo...',
    time: 'Hace 10 min',
    read: false,
  },
  {
    id: '2',
    from: 'Director Académico',
    fromInitials: 'DA',
    subject: 'Nuevos horarios',
    preview: 'Se han actualizado los horarios para el siguiente semestre...',
    time: 'Hace 1 hora',
    read: false,
  },
  {
    id: '3',
    from: 'Coordinación',
    fromInitials: 'CO',
    subject: 'Evento especial',
    preview: 'Queremos invitarle al evento de fin de año que se celebrará...',
    time: 'Hace 3 horas',
    read: true,
  },
];

// ==================== COMPONENTE ====================
export default function MessagesMenu({ unreadCount, messages = demoMessages }: MessagesMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const count = unreadCount ?? messages.filter(m => !m.read).length;

  // Cerrar dropdown al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Messages Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-lg transition-colors flex-shrink-0"
        style={{ 
          backgroundColor: THEME.light,
          color: THEME.primary 
        }}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = THEME.hover}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = THEME.light}
        aria-label={`Mensajes${count > 0 ? ` (${count} sin leer)` : ''}`}
      >
        <MessagesIcon className="h-5 w-5" />
        {count > 0 && (
          <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center">
            {count > 9 ? '9+' : count}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden">
          {/* Header */}
          <div className="px-4 py-3 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Mensajes</h3>
              {count > 0 && (
                <span 
                  className="text-xs font-medium px-2 py-1 rounded-full"
                  style={{ 
                    backgroundColor: THEME.light,
                    color: THEME.primary 
                  }}
                >
                  {count} nuevos
                </span>
              )}
            </div>
          </div>

          {/* Messages List */}
          <div className="max-h-80 overflow-y-auto">
            {messages.length === 0 ? (
              <div className="px-4 py-8 text-center text-gray-500">
                <MessagesIcon className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No hay mensajes</p>
              </div>
            ) : (
              messages.map((message) => (
                <Link
                  key={message.id}
                  href={`/messages/${message.id}`}
                  className={`block px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors ${
                    !message.read ? 'bg-blue-50/30' : ''
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <div className="flex gap-3">
                    {/* Avatar */}
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0"
                      style={{ backgroundColor: THEME.primary }}
                    >
                      {message.fromInitials}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className={`text-sm font-medium truncate ${!message.read ? 'text-gray-900' : 'text-gray-700'}`}>
                          {message.from}
                        </p>
                        <span className="text-xs text-gray-400 whitespace-nowrap">
                          {message.time}
                        </span>
                      </div>
                      <p className={`text-sm truncate ${!message.read ? 'font-medium text-gray-800' : 'text-gray-600'}`}>
                        {message.subject}
                      </p>
                      <p className="text-xs text-gray-500 truncate mt-0.5">
                        {message.preview}
                      </p>
                    </div>

                    {/* Unread indicator */}
                    {!message.read && (
                      <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0 mt-2" />
                    )}
                  </div>
                </Link>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-3 border-t border-gray-100 bg-gray-50 flex gap-2">
            <Link
              href="/messages"
              className="flex-1 text-sm font-medium text-center py-1.5 rounded-lg transition-colors"
              style={{ color: THEME.primary }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = THEME.light}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              onClick={() => setIsOpen(false)}
            >
              Ver todos
            </Link>
            <Link
              href="/messages/compose"
              className="flex-1 text-sm font-medium text-center py-1.5 rounded-lg text-white transition-colors"
              style={{ backgroundColor: THEME.primary }}
              onClick={() => setIsOpen(false)}
            >
              Nuevo mensaje
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
