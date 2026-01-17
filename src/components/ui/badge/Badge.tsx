/**
 * Badge Component
 * Componente para mostrar etiquetas y estados
 */

'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md' | 'lg';
  rounded?: boolean;
  outline?: boolean;
  icon?: LucideIcon;
  className?: string;
  onClick?: () => void;
}

const variantClasses = {
  default: 'bg-zinc-800 text-white',
  primary: 'bg-purple-600 text-white',
  secondary: 'bg-blue-600 text-white',
  success: 'bg-green-600 text-white',
  warning: 'bg-yellow-600 text-white',
  danger: 'bg-red-600 text-white',
  info: 'bg-cyan-600 text-white',
};

const outlineClasses = {
  default: 'border-2 border-zinc-800 text-zinc-800 bg-transparent',
  primary: 'border-2 border-purple-600 text-purple-600 bg-transparent',
  secondary: 'border-2 border-blue-600 text-blue-600 bg-transparent',
  success: 'border-2 border-green-600 text-green-600 bg-transparent',
  warning: 'border-2 border-yellow-600 text-yellow-600 bg-transparent',
  danger: 'border-2 border-red-600 text-red-600 bg-transparent',
  info: 'border-2 border-cyan-600 text-cyan-600 bg-transparent',
};

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
  lg: 'px-3 py-1.5 text-base',
};

export function Badge({
  children,
  variant = 'default',
  size = 'sm',
  rounded = true,
  outline = false,
  icon: Icon,
  className,
  onClick,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-semibold',
        outline ? outlineClasses[variant] : variantClasses[variant],
        sizeClasses[size],
        rounded ? 'rounded-full' : 'rounded-md',
        onClick && 'cursor-pointer hover:opacity-80 transition-opacity',
        className
      )}
      onClick={onClick}
    >
      {Icon && <Icon className="h-3 w-3" />}
      {children}
    </span>
  );
}

export default Badge;