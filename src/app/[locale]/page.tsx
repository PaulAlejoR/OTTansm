import HeroCarousel from '@/components/features/carousel';
import Image from 'next/image';
import Link from 'next/link';


export default function Home() {
  const wallImages = [
    '/Recursos_home/anesma_not_home.png',
    '/Recursos_home/anesma_not_home.png',
    '/Recursos_home/anesma_not_home.png',
    '/Recursos_home/anesma_not_home.png',
    '/Recursos_home/anesma_not_home.png',
    '/Recursos_home/anesma_not_home.png',
    '/Recursos_home/anesma_not_home.png',
    '/Recursos_home/anesma_not_home.png',
    '/Recursos_home/anesma_not_home.png',
  ];

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-zinc-950">
      {/* CONTENIDO PRINCIPAL */}
      <main className="relative flex flex-grow flex-col lg:flex-row">
        <div className="relative z-20 flex w-full flex-col justify-center px-6 py-16 md:px-16 lg:w-[50%] lg:px-24 lg:py-24">
          {/* Degradado de fondo para móvil */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-zinc-950/90 via-zinc-950 to-zinc-950 lg:hidden"></div>

          {/* Logo de Anesma */}
          <div className="mb-8 flex items-center">
            <Image
              src="/Logo-Anesma.png"
              alt="Anesma Logo"
              width={200}
              height={80}
              className="h-auto w-48 md:w-56"
              priority
            />
          </div>

          <h1 className="mb-6 text-4xl font-extrabold leading-[1.1] md:text-5xl lg:text-6xl">
            Programas y <br />
            <span className="bg-gradient-to-r from-blue-400 to-orange-500 bg-clip-text text-transparent">
              contenido en vivo.
            </span>
          </h1>

          <p className="mb-8 max-w-lg text-lg leading-relaxed text-zinc-400">
            Disfruta de la programación exclusiva de Anesma 8.4. Todo en un solo lugar. Cuando
            quieras, donde quieras.
          </p>

          {/* BOTONES */}
          <div className="flex w-full max-w-md flex-col gap-4">
            <Link
              href="/inicio"
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-8 py-4 font-bold text-white shadow-lg transition-all hover:bg-blue-700"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              Explorar Ahora
            </Link>
          </div>
        </div>

        {/* === DERECHA: MURO DE IMÁGENES === */}
        <div className="absolute inset-0 z-0 h-full w-full overflow-hidden opacity-30 lg:relative lg:z-10 lg:w-[50%] lg:opacity-100">
          <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-zinc-950 via-transparent to-zinc-950 lg:bg-gradient-to-r lg:from-zinc-950 lg:via-transparent lg:to-transparent"></div>

          {/* Grid inclinado */}
          <div className="grid scale-105 transform grid-cols-2 gap-4 p-4 opacity-60 transition-opacity duration-700 hover:opacity-100 md:grid-cols-3 lg:-rotate-2">
            {wallImages.map((src, index) => (
              <div
                key={index}
                className="relative aspect-[3/4] overflow-hidden rounded-lg border border-zinc-800/50 bg-zinc-900"
              >
                <Image
                  src={src}
                  alt="Poster"
                  fill
                  className="object-cover grayscale transition-transform duration-500 hover:scale-110 hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
