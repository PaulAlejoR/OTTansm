'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MoreVertical } from 'lucide-react';

interface ContinueWatchingCardProps {
  id: string;
  title: string;
  thumbnail: string;
  progress: number;
  year?: string;
  category?: string;
  locale?: string;
}

export const ContinueWatchingCard = ({
  id,
  title,
  thumbnail,
  progress,
  year,
  category,
  locale = 'es',
}: ContinueWatchingCardProps) => {
  const safeProgress = Math.min(Math.max(progress ?? 0, 0), 100);

  const isSmall = false; // componente de pruebas usa tamaño medio

  return (
    <div style={{ position: 'relative' }} className="shrink-0">
      <Link
        href={`/${locale}/videos/${id}`}
        style={{
          position: 'relative',
          display: 'block',
          minWidth: isSmall ? '200px' : '280px',
          borderRadius: '12px',
          overflow: 'hidden',
          transition: 'transform 0.3s',
          cursor: 'pointer',
          textDecoration: 'none',
        }}
      >
        <div
          style={{
            width: '100%',
            height: isSmall ? '110px' : '160px',
            background: 'linear-gradient(135deg, #1a1f26 0%, #0f1419 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          {/* Usamos Image cuando venga ruta real, si es emoji se renderiza como texto */}
          {thumbnail && (thumbnail.startsWith('/') || thumbnail.startsWith('http')) ? (
            <Image
              src={thumbnail}
              alt={title}
              width={320}
              height={180}
              className="h-full w-full object-cover"
              sizes="(max-width: 768px) 100vw, 320px"
            />
          ) : (
            <div style={{ fontSize: isSmall ? '3rem' : '4rem' }}>{thumbnail}</div>
          )}

          {/* Live badge placeholder (solo si category === 'En Vivo' o similar) */}
          {false && (
            <div
              style={{
                position: 'absolute',
                top: '8px',
                left: '8px',
                padding: '4px 8px',
                background: '#F44336',
                color: '#FFF',
                borderRadius: '4px',
                fontSize: '0.7rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
              className="font-sans"
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  backgroundColor: '#FFF',
                  borderRadius: '50%',
                  animation: 'pulse 2s infinite',
                }}
              ></span>
              LIVE
            </div>
          )}

          {/* Botón de opciones (movido dentro de la miniatura, esquina superior derecha) */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              console.log('Opciones');
            }}
            aria-label="Opciones"
            style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
              background: 'rgba(0,0,0,0.6)',
              padding: '6px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <MoreVertical size={18} style={{ transform: 'rotate(90deg)' }} />
          </button>

          {/* Duration placeholder: si viene year mostramos como etiqueta de tiempo */}
          {year && (
            <div
              style={{
                position: 'absolute',
                bottom: '8px',
                right: '8px',
                padding: '4px 8px',
                background: 'rgba(0, 0, 0, 0.8)',
                color: '#FFF',
                borderRadius: '4px',
                fontSize: '0.7rem',
                fontWeight: 600,
              }}
              className="font-sans tabular-nums"
            >
              {year}
            </div>
          )}
        </div>

        <div
          style={{ padding: isSmall ? '12px' : '16px', backgroundColor: 'rgba(26, 31, 38, 0.95)' }}
        >
          <h3
            style={{
              fontSize: isSmall ? '0.875rem' : '1rem',
              fontWeight: 600,
              marginBottom: '6px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              color: '#FFFFFF',
            }}
          >
            {title}
          </h3>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>{category}</span>
            <span style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>👁 —</span>
          </div>

          <div style={{ marginTop: '12px' }}>
            <div
              style={{
                width: '100%',
                height: '6px',
                backgroundColor: 'rgba(0, 102, 204, 0.15)',
                borderRadius: '3px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${safeProgress}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #0066CC 0%, #00BCD4 100%)',
                  transition: 'width 0.3s',
                }}
              />
            </div>
            <p style={{ fontSize: '0.7rem', marginTop: '6px', color: '#9CA3AF' }}>
              {safeProgress}% completado
            </p>
          </div>
        </div>
      </Link>

      {/* El botón de opciones ahora está dentro de la miniatura */}
    </div>
  );
};
