import Link from 'next/link';
import { notFound } from 'next/navigation';

const categories = {
  noticias: { name: 'Noticias', description: 'Las últimas noticias y acontecimientos' },
  deportes: { name: 'Deportes', description: 'Lo mejor del mundo deportivo' },
  entretenimiento: { name: 'Entretenimiento', description: 'Diversión y espectáculos' },
  novelas: { name: 'Novelas', description: 'Las mejores telenovelas y series dramáticas' },
  series: { name: 'Series', description: 'Series completas y episodios' },
  peliculas: { name: 'Películas', description: 'El mejor cine en un solo lugar' },
  programas: { name: 'Programas', description: 'Programas de televisión variados' },
  infantil: { name: 'Infantil', description: 'Contenido para los más pequeños' },
  documentales: { name: 'Documentales', description: 'Documentales educativos y fascinantes' },
  especiales: { name: 'Especiales', description: 'Contenido especial y exclusivo' },
  variedades: { name: 'Variedades', description: 'Shows de variedades y entretenimiento' },
  cultura: { name: 'Cultura', description: 'Arte, cultura y conocimiento' },
  accion: { name: 'Acción', description: 'Videos llenos de adrenalina y emoción' },
  comedia: { name: 'Comedia', description: 'Los mejores videos para reír' },
  drama: { name: 'Drama', description: 'Historias profundas y emotivas' },
  'ciencia-ficcion': { name: 'Ciencia Ficción', description: 'Explora mundos futuristas' },
  terror: { name: 'Terror', description: 'Para los amantes del miedo' },
  romance: { name: 'Romance', description: 'Historias de amor inolvidables' },
  aventura: { name: 'Aventura', description: 'Descubre nuevos horizontes' },
  animacion: { name: 'Animación', description: 'Mundos animados increíbles' },
};

const mockVideos = [
  { id: 1, title: 'Video Destacado 1', duration: '12:34', views: '1.2M', thumbnail: '🎬' },
  { id: 2, title: 'Video Popular 2', duration: '8:45', views: '856K', thumbnail: '🎥' },
  { id: 3, title: 'Video Recomendado 3', duration: '15:20', views: '632K', thumbnail: '📹' },
  { id: 4, title: 'Video Trending 4', duration: '6:12', views: '524K', thumbnail: '🎞️' },
  { id: 5, title: 'Video Nuevo 5', duration: '10:55', views: '421K', thumbnail: '🎬' },
  { id: 6, title: 'Video Top 6', duration: '14:30', views: '389K', thumbnail: '🎥' },
  { id: 7, title: 'Video Especial 7', duration: '9:18', views: '267K', thumbnail: '📹' },
  { id: 8, title: 'Video Exclusivo 8', duration: '11:42', views: '198K', thumbnail: '🎞️' },
];

export default async function CategoriaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categories[slug as keyof typeof categories];

  if (!category) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/videos/categoria"
            className="mb-4 inline-flex items-center text-blue-600 hover:text-blue-700"
          >
            ← Volver a categorías
          </Link>
          <h1 className="mb-2 text-4xl font-bold text-gray-900">{category.name}</h1>
          <p className="text-lg text-gray-600">{category.description}</p>
        </div>

        {/* Filtros */}
        <div className="mb-6 flex gap-4">
          <select className="rounded-lg border border-gray-300 px-4 py-2">
            <option>Más recientes</option>
            <option>Más vistos</option>
            <option>Mejor valorados</option>
          </select>
          <select className="rounded-lg border border-gray-300 px-4 py-2">
            <option>Todas las duraciones</option>
            <option>Cortos (&lt; 5 min)</option>
            <option>Medianos (5-15 min)</option>
            <option>Largos (&gt; 15 min)</option>
          </select>
        </div>

        {/* Grid de videos */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {mockVideos.map((video) => (
            <Link
              key={video.id}
              href={`/videos/${video.id}`}
              className="group overflow-hidden rounded-lg bg-white shadow-md transition-all hover:shadow-xl"
            >
              <div className="flex h-48 items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 text-6xl transition-transform group-hover:scale-105">
                {video.thumbnail}
              </div>
              <div className="p-4">
                <h3 className="mb-2 line-clamp-2 font-semibold text-gray-900">{video.title}</h3>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{video.duration}</span>
                  <span>{video.views} vistas</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Paginación */}
        <div className="mt-8 flex justify-center gap-2">
          <button className="rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-100">
            Anterior
          </button>
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-white">1</button>
          <button className="rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-100">
            2
          </button>
          <button className="rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-100">
            3
          </button>
          <button className="rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-100">
            Siguiente
          </button>
        </div>
      </div>
    </main>
  );
}
