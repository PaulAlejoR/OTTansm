import HeroCarousel from '@/components/features/carousel';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/layout/Footer';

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
    // CAMBIO 1: Fondo alineado al color del Dashboard (Dark Blue/Gray)
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-[#0f111a] font-sans text-white">
      {/* NAVBAR LANDING */}
      <nav className="absolute top-0 z-50 flex w-full items-center justify-between px-6 py-6 md:px-12">
        <div className="flex w-70 items-center gap-2">
          <img src="./Logo-Anesma.png" />
        </div>
      </nav>

      {/* CONTENIDO PRINCIPAL */}
      <main className="relative flex flex-grow flex-col lg:flex-row">
        <div className="relative z-20 flex w-full flex-col justify-center px-6 py-32 md:px-16 lg:w-[50%] lg:px-24 lg:py-0">
          {/* Degradado de fondo para móvil */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0f111a]/90 via-[#0f111a] to-[#0f111a] lg:hidden"></div>

          <h1 className="mb-6 text-4xl leading-[1.1] font-extrabold md:text-5xl lg:text-6xl">
            Programas y <br />
            <span className="bg-gradient-to-r from-blue-400 to-orange-500 bg-clip-text text-transparent">
              contenido en vivo.
            </span>
          </h1>

          <p className="mb-8 max-w-lg text-lg leading-relaxed text-gray-400">
            Disfruta de la programación exclusiva de Anesma 8.4. Todo en un solo lugar. Cuando
            quieras, donde quieras.
          </p>

          {/* BOTONES */}
          <div className="flex w-full max-w-md flex-col gap-4">
            <Link
              href="/home"
              className="flex items-center justify-center gap-2 rounded bg-blue-600 px-8 py-4 font-bold text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all hover:bg-blue-700"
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
          <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-[#0f111a] via-transparent to-[#0f111a] lg:bg-gradient-to-r lg:from-[#0f111a] lg:via-transparent lg:to-transparent"></div>

          {/* Grid inclinado */}
          <div className="grid scale-105 transform grid-cols-2 gap-4 p-4 opacity-60 transition-opacity duration-700 hover:opacity-100 md:grid-cols-3 lg:-rotate-2">
            {wallImages.map((src, index) => (
              <div
                key={index}
                className="relative aspect-[3/4] overflow-hidden rounded-lg border border-gray-800/50 bg-[#1a1f2e]"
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
      <Footer />
    </div>
  );
}
