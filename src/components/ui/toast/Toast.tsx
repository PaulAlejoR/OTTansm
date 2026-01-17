/**
 * Toast Component
 * Componente de notificación temporal
 */

'use client';

import React, { useEffect } from 'react';
import { cn } from '@/lib/utils';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

export interface ToastProps {
  id?: string;
  message: string;
  variant?: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
  onClose?: () => void;
  className?: string;
}

const variantConfig = {
  success: {
    icon: CheckCircle,
    className: 'bg-green-900 border-green-700 text-green-100',
  },
  error: {
    icon: AlertCircle,
    className: 'bg-red-900 border-red-700 text-red-100',
  },
  warning: {
    icon: AlertTriangle,
    className: 'bg-yellow-900 border-yellow-700 text-yellow-100',
  },
  info: {
    icon: Info,
    className: 'bg-blue-900 border-blue-700 text-blue-100',
  },
};

export function Toast({
  message,
  variant = 'info',
  duration = 5000,
  onClose,
  className,
}: ToastProps) {
  const config = variantConfig[variant];
  const Icon = config.icon;

  useEffect(() => {
    if (duration && onClose) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  return (
    <div
      className={cn(
        'flex items-center gap-3 rounded-lg border p-4 shadow-lg animate-in slide-in-from-right',
        config.className,
        className
      )}
    >
      <Icon className="h-5 w-5 flex-shrink-0" />
      <p className="flex-1 text-sm">{message}</p>
      {onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 rounded p-1 hover:bg-black/20 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

export default Toast;