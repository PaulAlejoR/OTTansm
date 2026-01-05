import Link from 'next/link';

const categories = [
  { 
    slug: 'noticias', 
    name: 'Noticias', 
    description: 'Las últimas noticias y acontecimientos',
    icon: '📰'
  },
  { 
    slug: 'deportes', 
    name: 'Deportes', 
    description: 'Lo mejor del mundo deportivo',
    icon: '⚽'
  },
  { 
    slug: 'entretenimiento', 
    name: 'Entretenimiento', 
    description: 'Diversión y espectáculos',
    icon: '🎭'
  },
  { 
    slug: 'novelas', 
    name: 'Novelas', 
    description: 'Las mejores telenovelas y series dramáticas',
    icon: '💕'
  },
  { 
    slug: 'series', 
    name: 'Series', 
    description: 'Series completas y episodios',
    icon: '📺'
  },
  { 
    slug: 'peliculas', 
    name: 'Películas', 
    description: 'El mejor cine en un solo lugar',
    icon: '🎬'
  },
  { 
    slug: 'programas', 
    name: 'Programas', 
    description: 'Programas de televisión variados',
    icon: '▶️'
  },
  { 
    slug: 'infantil', 
    name: 'Infantil', 
    description: 'Contenido para los más pequeños',
    icon: '👶'
  },
  { 
    slug: 'documentales', 
    name: 'Documentales', 
    description: 'Documentales educativos y fascinantes',
    icon: '📚'
  },
  { 
    slug: 'especiales', 
    name: 'Especiales', 
    description: 'Contenido especial y exclusivo',
    icon: '⭐'
  },
  { 
    slug: 'variedades', 
    name: 'Variedades', 
    description: 'Shows de variedades y entretenimiento',
    icon: '🎪'
  },
  { 
    slug: 'cultura', 
    name: 'Cultura', 
    description: 'Arte, cultura y conocimiento',
    icon: '🏛️'
  },
];

export default function CategoriasPage() {
  return (
    <main className="min-h-screen bg-black text-white px-4 py-8 pt-24">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-4xl font-bold text-white">Explora por Categoría</h1>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/videos/categoria/${category.slug}`}
              className="group overflow-hidden rounded-lg bg-zinc-900 transition-all hover:scale-105 hover:bg-zinc-800"
            >
              <div className="relative aspect-video bg-gradient-to-br from-blue-900 to-zinc-900 flex items-center justify-center">
                <span className="text-6xl">{category.icon}</span>
              </div>

              <div className="p-4">
                <h3 className="mb-2 text-xl font-semibold text-white group-hover:text-blue-400">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-400">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
