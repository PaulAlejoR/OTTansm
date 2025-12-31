'use client';

// Importamos componentes de Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
// Importamos módulos necesarios
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import Image from 'next/image';

// Importamos los estilos de Swiper
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Datos
const programas = [
  {
    id: 1,
    title: 'Anesma Noticias',
    conductor: 'Karla Pulido',
    image: '/Recursos-carousel/anesma_n_1.png',
  },
  {
    id: 2,
    title: 'Anesma Noticias',
    conductor: 'Gwendolyne Flores',
    image: '/Recursos-carousel/anesma_n_2.png',
  },
  {
    id: 3,
    title: 'Anesma Deportes',
    conductor: 'Omar Barona & Jose M. Pineda',
    image: '/Recursos-carousel/anesma_d.png',
  },
];

export default function HeroCarousel() {
  return (
    <div className="group relative w-full">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0} // Sin espacio entre slides
        slidesPerView={1} // Una imagen a la vez
        navigation // Flechas automáticas
        pagination={{ clickable: true }} // Puntitos abajo
        loop={true} // Loop infinito
        autoplay={{ delay: 5000 }} // Se mueve solo cada 5 seg
        className="h-[450px] w-full md:h-[350px] lg:h-[450px]"
      >
        {programas.map((program) => (
          <SwiperSlide key={program.id} className="relative h-full w-full">
            {/* Imagen de fondo */}
            <Image
              src={program.image}
              alt={program.title}
              fill
              priority // Carga rápida para la primera imagen
              className="object-cover" // Asegura que cubra todo sin deformarse
            />

            {/* Sombra y Texto */}
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-transparent to-transparent p-3">
              <div className="w-full p-1 md:w-3/4 md:p-12 lg:w-1/2 lg:p-20">
                {/* TÍTULO PRINCIPAL */}
                <h2 className="mb-4 text-4xl leading-tight font-extrabold text-white drop-shadow-lg md:text-6xl">
                  {program.title}
                </h2>

                {/* EPISODIO + BOTÓN */}
                <div className="flex items-center">
                  {/* Texto del episodio */}
                  <p className="truncate text-2xl font-medium text-gray-200">{program.conductor}</p>

                  {/* BOTÓN DE FAVORITOS */}
                  <button
                    className="group/btn flex items-center gap-1 rounded-full px-4 py-1 pb-4 text-white transition-all duration-300"
                    title="Agregar a favoritos"
                  >
                    {/* Ícono de estrella */}
                    <svg
                      xmlns=""
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="h-6 w-6 transition-colors group-hover/btn:fill-red-500 group-hover/btn:text-red-500"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
