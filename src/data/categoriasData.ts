export interface Categoria {
  id: number;
  slug: string;
  name: string;
  description: string;
}

export const categoriasData: Categoria[] = [
  {
    id: 1,
    slug: 'accion',
    name: 'Acción',
    description:
      'Películas y series llenas de adrenalina, persecuciones emocionantes y escenas de combate espectaculares.',
  },
  {
    id: 2,
    slug: 'comedia',
    name: 'Comedia',
    description:
      'Contenido divertido y entretenido que te hará reír con situaciones cómicas y personajes carismáticos.',
  },
  {
    id: 3,
    slug: 'drama',
    name: 'Drama',
    description:
      'Historias profundas y emotivas que exploran la condición humana y las relaciones interpersonales.',
  },
  {
    id: 4,
    slug: 'terror',
    name: 'Terror',
    description:
      'Experiencias escalofriantes y suspenso que te mantendrán al borde de tu asiento.',
  },
  {
    id: 5,
    slug: 'ciencia-ficcion',
    name: 'Ciencia Ficción',
    description:
      'Mundos futuristas, tecnología avanzada y exploraciones de posibilidades científicas.',
  },
  {
    id: 6,
    slug: 'romance',
    name: 'Romance',
    description:
      'Historias de amor apasionadas que exploran las relaciones románticas y los sentimientos profundos.',
  },
  {
    id: 7,
    slug: 'documental',
    name: 'Documental',
    description:
      'Contenido educativo y real que explora temas fascinantes del mundo actual e histórico.',
  },
  {
    id: 8,
    slug: 'animacion',
    name: 'Animación',
    description:
      'Películas y series animadas para todas las edades, desde clásicos hasta producciones modernas.',
  },
  {
    id: 9,
    slug: 'thriller',
    name: 'Thriller',
    description:
      'Suspenso psicológico y giros inesperados que mantienen la tensión en cada escena.',
  },
  {
    id: 10,
    slug: 'aventura',
    name: 'Aventura',
    description:
      'Viajes épicos y exploraciones emocionantes en mundos fantásticos y exóticos.',
  },
  {
    id: 11,
    slug: 'fantasia',
    name: 'Fantasía',
    description:
      'Mundos mágicos, criaturas míticas y aventuras en reinos imaginarios llenos de maravillas.',
  },
  {
    id: 12,
    slug: 'crimen',
    name: 'Crimen',
    description:
      'Misterios policiales, investigaciones criminales y historias sobre el mundo del delito.',
  },
];
