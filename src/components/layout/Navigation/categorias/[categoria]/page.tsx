import { categoriasData } from '@/data/categoriasData';
import Link from 'next/link';

interface PageProps {
  // El nombre aquí debe coincidir con el nombre de la carpeta entre corchetes [categoria]
  params: Promise<{ categoria: string }>;
}

export default async function DetalleCategoriaPage({ params }: PageProps) {
  const { categoria: slug } = await params;

  const categoriaEncontrada = categoriasData.find((item) => item.slug === slug);

  if (!categoriaEncontrada) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <h1 className="mb-4 text-4xl font-bold text-red-500">404</h1>
        <p className="mb-6 text-xl text-white">Categoría no encontrada</p>

        <Link
          href="/categorias"
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Volver a Categorías
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Boton de volver */}
      <Link href="/categorias" className="mb-6 inline-block text-gray-400 hover:text-white">
        &larr; Volver a Categorías
      </Link>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
        <h1 className="to purple-500 mb-6 bg-gradient-to-r from-blue-400 bg-clip-text text-5xl font-bold text-transparent">
          {categoriaEncontrada.name}
        </h1>

        <p className="max-w-3xl text-xl leading-relaxed text-gray-300">
          {categoriaEncontrada.description}
        </p>

        {/* Aquí se cargarian las películas de la categoria que se de clic */}
        <div className="rounden-lg mt-10 border border-dashed border-gray-600 p-4 text-center text-gray-500">
          Aqui se mostrarán las películas/series de {categoriaEncontrada.name}
        </div>
      </div>
    </div>
  );
}
