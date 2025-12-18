import Link from 'next/link';

const categories = [
  { slug: 'accion', name: 'Acción', count: 45, color: 'bg-red-600' },
  { slug: 'comedia', name: 'Comedia', count: 32, color: 'bg-yellow-600' },
  { slug: 'drama', name: 'Drama', count: 28, color: 'bg-blue-600' },
  { slug: 'ciencia-ficcion', name: 'Ciencia Ficción', count: 19, color: 'bg-purple-600' },
  { slug: 'terror', name: 'Terror', count: 15, color: 'bg-gray-800' },
  { slug: 'romance', name: 'Romance', count: 24, color: 'bg-pink-600' },
  { slug: 'aventura', name: 'Aventura', count: 38, color: 'bg-green-600' },
  { slug: 'animacion', name: 'Animación', count: 22, color: 'bg-indigo-600' },
];

export default function CategoriasPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold text-gray-900">Categorías de Videos</h1>
          <p className="text-lg text-gray-600">
            Explora nuestro catálogo organizado por categorías
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/videos/categoria/${category.slug}`}
              className="group relative overflow-hidden rounded-lg bg-white shadow-md transition-all hover:shadow-xl"
            >
              <div
                className={`h-32 ${category.color} transition-transform group-hover:scale-105`}
              />
              <div className="p-4">
                <h2 className="mb-1 text-xl font-semibold text-gray-900">{category.name}</h2>
                <p className="text-sm text-gray-500">{category.count} videos disponibles</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
