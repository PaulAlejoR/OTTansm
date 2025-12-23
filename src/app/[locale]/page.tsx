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
        <div className="flex items-center gap-2">
          {/* CAMBIO 2: Logo con los colores de la marca (Azul + Naranja) */}
          <h1 className="text-3xl font-black tracking-tighter text-blue-500 drop-shadow-md select-none">
            ANESMA<span className="text-orange-500">8.4</span>
          </h1>
        </div>
      </nav>

      {/* CONTENIDO PRINCIPAL */}
      <main className="relative flex flex-grow flex-col lg:flex-row">
        {/* === IZQUIERDA: TEXTOS Y CTA === */}
        <div className="relative z-20 flex w-full flex-col justify-center px-6 py-32 md:px-16 lg:w-[50%] lg:px-24 lg:py-0">
          {/* Degradado de fondo para móvil */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0f111a]/90 via-[#0f111a] to-[#0f111a] lg:hidden"></div>

          <h1 className="mb-6 text-4xl leading-[1.1] font-extrabold md:text-5xl lg:text-6xl">
            Películas, series y <br />
            <span className="bg-gradient-to-r from-blue-400 to-orange-500 bg-clip-text text-transparent">
              contenido en vivo.
            </span>
          </h1>

          <p className="mb-8 max-w-lg text-lg leading-relaxed text-gray-400">
            Disfruta de la programación exclusiva de Anesma 8.4. Todo en un solo lugar. Cancela
            cuando quieras.
          </p>

          {/* BOTONES */}
          <div className="flex w-full max-w-md flex-col gap-4">
            {/* CAMBIO 3: Botón Principal ahora es Azul (como 'Explorar Ahora') */}
            <Link
              href="/home"
              className="flex items-center justify-center gap-2 rounded bg-blue-600 px-8 py-4 font-bold text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all hover:bg-blue-700"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              Explorar Ahora
            </Link>

            <div className="my-1 flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-800"></div>
              <span className="text-xs tracking-widest text-gray-500 uppercase">O</span>
              <div className="h-px flex-1 bg-gray-800"></div>
            </div>

            {/* CAMBIO 4: Botón Secundario con borde sutil */}
            <button className="rounded border border-gray-700 bg-[#1a1f2e] px-8 py-4 font-bold text-white transition-colors hover:bg-[#252a3a]">
              Empieza tu prueba gratis*
            </button>
          </div>

          <p className="mt-6 max-w-sm text-[10px] text-gray-500">
            *Solo se aplica para nuevos registros. Sujeto a términos y condiciones.
          </p>
        </div>

        {/* === DERECHA: MURO DE IMÁGENES === */}
        <div className="absolute inset-0 z-0 h-full w-full overflow-hidden opacity-30 lg:relative lg:z-10 lg:w-[50%] lg:opacity-100">
          {/* CAMBIO 5: Degradado ajustado al nuevo color de fondo (#0f111a) */}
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
      <HeroCarousel></HeroCarousel>
      <Footer />
    </div>
  );
}
