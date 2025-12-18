import { Metadata } from 'next';

const categories = {
  accion: {
    name: 'Acción',
    description:
      'Videos llenos de adrenalina y emoción. Descubre contenido de acción espectacular.',
  },
  comedia: {
    name: 'Comedia',
    description: 'Los mejores videos para reír y pasar un buen momento.',
  },
  drama: {
    name: 'Drama',
    description: 'Historias profundas y emotivas que te harán reflexionar.',
  },
  'ciencia-ficcion': {
    name: 'Ciencia Ficción',
    description: 'Explora mundos futuristas y tecnologías avanzadas.',
  },
  terror: {
    name: 'Terror',
    description: 'Para los amantes del miedo y las historias escalofriantes.',
  },
  romance: {
    name: 'Romance',
    description: 'Historias de amor inolvidables que tocarán tu corazón.',
  },
  aventura: {
    name: 'Aventura',
    description: 'Descubre nuevos horizontes y vive grandes aventuras.',
  },
  animacion: {
    name: 'Animación',
    description: 'Mundos animados increíbles para toda la familia.',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = categories[slug as keyof typeof categories];

  if (!category) {
    return {
      title: 'Categoría no encontrada',
      description: 'La categoría solicitada no existe.',
    };
  }

  return {
    title: `${category.name} - Categoría de Videos`,
    description: category.description,
    openGraph: {
      title: `${category.name} - Videos`,
      description: category.description,
      type: 'website',
    },
  };
}
