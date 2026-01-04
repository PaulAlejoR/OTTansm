import Link from 'next/link';
import { categoriasData } from '@/data/categoriasData';

export default function CategoriasPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-4xl font-bold text-white">Explorar categorias</h1>

      {/* Grid responsive */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categoriasData.map((categoria) => (
          <Link key={categoria.id} href={`/categorias/${categoria.slug}`} className="group">
            <div className="flex h-full flex-col overflow-hidden rounded-xl border border-zinc-700 bg-zinc-800 transition duration-300 hover:bg-zinc-700">
              {/* Se pueden poner imagenes cuando se tengan */}
              <div className="flex h-32 items-center justify-center bg-gradient-to-r from-blue-900 to-zinc-900">
                <span className="text-3xl">Imagen</span>
              </div>

              <div className="flex-1 p-6">
                <h2 className="mb-2 text-2xl font-bold text-white transition group-hover:text-blue-400">
                  {categoria.name}
                </h2>

                <p className="line-clamp-3 text-sm text-gray-400">{categoria.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
