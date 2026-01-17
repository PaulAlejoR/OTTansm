/**
 * Placeholder Image Utility
 * Genera URLs de imágenes placeholder válidas
 */

/**
 * Genera una URL de imagen placeholder
 * @param width - Ancho de la imagen
 * @param height - Alto de la imagen
 * @param text - Texto opcional para mostrar en la imagen
 * @returns URL de la imagen placeholder
 */
export function getPlaceholderImage(
  width: number,
  height: number,
  text?: string
): string {
  // Usar placehold.co (más confiable que via.placeholder.com)
  const baseUrl = 'https://placehold.co';
  const textParam = text ? `?text=${encodeURIComponent(text)}` : '';
  return `${baseUrl}/${width}x${height}/1a1f26/ffffff${textParam}`;
}

/**
 * Obtiene una imagen placeholder para videos
 */
export function getVideoPlaceholder(width = 300, height = 450): string {
  return getPlaceholderImage(width, height, 'Video');
}

/**
 * Obtiene una imagen placeholder para canales
 */
export function getChannelPlaceholder(width = 400, height = 600): string {
  return getPlaceholderImage(width, height, 'Canal');
}

/**
 * Obtiene una imagen placeholder para avatares
 */
export function getAvatarPlaceholder(size = 100): string {
  return getPlaceholderImage(size, size, 'Avatar');
}

/**
 * Obtiene una imagen placeholder para thumbnails
 */
export function getThumbnailPlaceholder(width = 1280, height = 720): string {
  return getPlaceholderImage(width, height, 'Thumbnail');
}

/**
 * Valida y retorna una URL de imagen o un placeholder
 */
export function getImageOrPlaceholder(
  imageUrl: string | null | undefined,
  width: number,
  height: number,
  fallbackText?: string
): string {
  if (!imageUrl || imageUrl === '/api/placeholder/') {
    return getPlaceholderImage(width, height, fallbackText);
  }
  return imageUrl;
}
