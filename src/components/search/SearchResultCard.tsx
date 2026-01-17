/**
 * SearchResultCard - Tarjeta de resultado de búsqueda
 * Wrapper del ContentCard universal para mantener compatibilidad
 */

'use client';

import { ContentCard, type ContentCardProps, type ContentType } from '@/components/ui';

// Re-exportar tipos para compatibilidad
export type SearchResultType = ContentType;
export interface SearchResultCardProps extends Omit<ContentCardProps, 'aspectRatio'> {
  // Mantener compatibilidad con la interfaz anterior
  aspectRatio?: ContentCardProps['aspectRatio'];
}

/**
 * SearchResultCard - Componente de búsqueda que usa ContentCard universal
 * @deprecated Usar ContentCard directamente para nuevos componentes
 */
export function SearchResultCard(props: SearchResultCardProps) {
  // Valores por defecto para búsqueda
  const defaultProps: Partial<ContentCardProps> = {
    aspectRatio: 'poster',
    showHoverInfo: true,
    showTypeIcon: true,
  };

  return <ContentCard {...defaultProps} {...props} />;
}

export default SearchResultCard;
