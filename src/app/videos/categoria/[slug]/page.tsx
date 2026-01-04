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
    <main className="min-h-screen bg-black text-white px-4 py-8 pt-24">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/videos/categoria"
            className="mb-4 inline-flex items-center text-blue-500 hover:text-blue-400"
          >
            ← Volver a categorías
          </Link>
          <h1 className="mb-2 text-4xl font-bold text-white">{category.name}</h1>
          <p className="text-lg text-gray-400">{category.description}</p>
        </div>

        {/* Filtros */}
        <div className="mb-6 flex gap-4">
          <button className="rounded-full bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700">
            Más recientes
          </button>
          <button className="rounded-full bg-zinc-800 px-6 py-2 text-sm font-medium text-gray-300 hover:bg-zinc-700">
            Más vistos
          </button>
          <button className="rounded-full bg-zinc-800 px-6 py-2 text-sm font-medium text-gray-300 hover:bg-zinc-700">
            Mejor valorados
          </button>
        </div>

        {/* Grid de videos */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {mockVideos.map((video) => (
            <Link
              key={video.id}
              href={`/videos/${video.id}`}
              className="group overflow-hidden rounded-lg bg-zinc-900 transition-transform hover:scale-105"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                <span className="text-6xl">{video.thumbnail}</span>
                <div className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs font-medium text-white">
                  {video.duration}
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="mb-2 font-semibold text-white group-hover:text-blue-400">
                  {video.title}
                </h3>
                <p className="text-sm text-gray-400">{video.views} visualizaciones</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Paginación */}
        <div className="mt-12 flex justify-center gap-2">
          <button className="rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-gray-300 hover:bg-zinc-700">
            ← Anterior
          </button>
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white">
            1
          </button>
          <button className="rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-gray-300 hover:bg-zinc-700">
            2
          </button>
          <button className="rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-gray-300 hover:bg-zinc-700">
            3
          </button>
          <button className="rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-gray-300 hover:bg-zinc-700">
            Siguiente →
          </button>
        </div>
      </div>
    </main>
  );
}
