import React from 'react';
import { Baby } from 'lucide-react';
import { UserProfile } from '../../types';

interface ProfileAvatarProps {
  user: UserProfile;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ProfileAvatar({ user, size = 'md', className = '' }: ProfileAvatarProps) {
  // Tamaños de avatar para reutilizar en header y cards
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-[35px] h-[35px]',
    lg: 'w-[60px] h-[60px]',
  };

  if (user.isKids) {
    return (
      <div
        // Variante kids con ícono y fondo amarillo
        className={`${sizeClasses[size]} flex items-center justify-center rounded-full border border-white bg-yellow-500 text-black ${className}`}
      >
        <Baby size={size === 'sm' ? 16 : size === 'md' ? 20 : 30} />
      </div>
    );
  }

  return (
    // Avatar estándar con imagen personalizada
    <img
      src={user.avatar}
      alt={user.name}
      className={`${sizeClasses[size]} rounded-full border border-gray-500 object-cover ${className}`}
    />
  );
}
