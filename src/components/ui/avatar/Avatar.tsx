/**
 * Avatar Component
 * Componente para mostrar imagen de perfil de usuario
 */

'use client';

import React from 'react';
import Image from 'next/image';
import { User } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  fallback?: string;
  className?: string;
  rounded?: 'full' | 'lg' | 'md' | 'sm' | 'none';
  status?: 'online' | 'offline' | 'away' | 'busy';
  showStatus?: boolean;
}

const sizeClasses = {
  xs: 'h-6 w-6',
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
  xl: 'h-16 w-16',
  '2xl': 'h-24 w-24',
};

const roundedClasses = {
  full: 'rounded-full',
  lg: 'rounded-lg',
  md: 'rounded-md',
  sm: 'rounded-sm',
  none: 'rounded-none',
};

const statusColors = {
  online: 'bg-green-500',
  offline: 'bg-gray-500',
  away: 'bg-yellow-500',
  busy: 'bg-red-500',
};

export function Avatar({
  src,
  alt = 'Avatar',
  size = 'md',
  fallback,
  className,
  rounded = 'full',
  status,
  showStatus = false,
}: AvatarProps) {
  const [error, setError] = React.useState(false);

  return (
    <div className={cn('relative inline-block', className)}>
      <div
        className={cn(
          'relative overflow-hidden bg-zinc-800',
          sizeClasses[size],
          roundedClasses[rounded]
        )}
      >
        {src && !error ? (
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover"
            onError={() => setError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-purple-600 to-blue-600 text-white">
            {fallback ? (
              <span className="text-sm font-semibold uppercase">
                {fallback.slice(0, 2)}
              </span>
            ) : (
              <User className="h-1/2 w-1/2" />
            )}
          </div>
        )}
      </div>
      {showStatus && status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 block h-3 w-3 rounded-full border-2 border-white',
            statusColors[status]
          )}
        />
      )}
    </div>
  );
}

export default Avatar;