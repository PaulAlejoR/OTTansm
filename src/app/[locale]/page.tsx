'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade, EffectCoverflow } from 'swiper/modules';

export default function HomePage() {
  const videos = [
    {
      id: 1,
      title: 'Video Destacado 1',
      thumbnail: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
      description: 'Una descripción increíble del video',
    },
    {
      id: 2,
      title: 'Video Destacado 2',
      thumbnail: 'https://i.ytimg.com/vi/9bZkp7q19f0/maxresdefault.jpg',
      description: 'Contenido de alta calidad',
    },
    {
      id: 3,
      title: 'Video Destacado 3',
      thumbnail: 'https://i.ytimg.com/vi/M7lc1UVf-VE/maxresdefault.jpg',
      description: 'Disfruta de este contenido',
    },
    {
      id: 4,
      title: 'Video Destacado 4',
      thumbnail: 'https://i.ytimg.com/vi/kJQP7kiw5Fk/maxresdefault.jpg',
      description: 'El mejor entretenimiento',
    },
    {
      id: 5,
      title: 'Video Destacado 5',
      thumbnail: 'https://i.ytimg.com/vi/ZZ5LpwO-An4/maxresdefault.jpg',
      description: 'No te lo pierdas',
    },
  ];

  return (
    <div className="bg-background min-h-screen p-8">
      <h1 className="text-foreground mb-8 text-center text-4xl font-bold">Ejemplos de Swiper</h1>

      {/* Ejemplo 1: Carrusel Hero con autoplay */}
      <section className="mb-16">
        <h2 className="text-foreground mb-4 text-2xl font-semibold">Carrusel Hero con Autoplay</h2>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          loop={true}
          className="rounded-lg shadow-xl"
        >
          {videos.map((video) => (
            <SwiperSlide key={video.id}>
              <div className="relative h-[500px] w-full">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                  <div className="absolute bottom-0 left-0 p-8">
                    <h3 className="mb-2 text-3xl font-bold text-white">{video.title}</h3>
                    <p className="text-lg text-gray-200">{video.description}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Ejemplo 2: Carrusel de tarjetas múltiples */}
      <section className="mb-16">
        <h2 className="text-foreground mb-4 text-2xl font-semibold">
          Carrusel de Tarjetas (Responsive)
        </h2>
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 30,
            },
          }}
          className="rounded-lg"
        >
          {videos.map((video) => (
            <SwiperSlide key={video.id}>
              <div className="group cursor-pointer overflow-hidden rounded-lg bg-white shadow-lg transition-transform hover:scale-105 dark:bg-gray-800">
                <div className="aspect-video w-full overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="h-full w-full object-cover transition-transform group-hover:scale-110"
                  />
                </div>
                <div className="p-4">
                  <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white">
                    {video.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{video.description}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Ejemplo 3: Efecto Coverflow */}
      <section className="mb-16">
        <h2 className="text-foreground mb-4 text-2xl font-semibold">Efecto Coverflow 3D</h2>
        <Swiper
          modules={[Navigation, Pagination, EffectCoverflow]}
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          slidesPerView="auto"
          coverflowEffect={{
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          pagination={{ clickable: true }}
          navigation
          className="rounded-lg py-12"
        >
          {videos.map((video) => (
            <SwiperSlide key={video.id} style={{ width: '400px' }}>
              <div className="overflow-hidden rounded-lg shadow-2xl">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="h-[300px] w-full object-cover"
                />
                <div className="bg-white p-4 dark:bg-gray-800">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{video.title}</h3>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Ejemplo 4: Fade Effect */}
      <section className="mb-16">
        <h2 className="text-foreground mb-4 text-2xl font-semibold">Efecto Fade</h2>
        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          effect="fade"
          spaceBetween={0}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          fadeEffect={{
            crossFade: true,
          }}
          className="rounded-lg shadow-xl"
        >
          {videos.map((video) => (
            <SwiperSlide key={video.id}>
              <div className="relative h-[400px] w-full">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                  <div className="text-center">
                    <h3 className="mb-4 text-4xl font-bold text-white">{video.title}</h3>
                    <p className="text-xl text-gray-200">{video.description}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Ejemplo 5: Carrusel vertical */}
      <section className="mb-16">
        <h2 className="text-foreground mb-4 text-2xl font-semibold">Carrusel Vertical</h2>
        <div className="mx-auto max-w-md">
          <Swiper
            modules={[Navigation, Pagination]}
            direction="vertical"
            spaceBetween={20}
            slidesPerView={3}
            navigation
            pagination={{ clickable: true }}
            className="h-[600px] rounded-lg"
          >
            {videos.map((video) => (
              <SwiperSlide key={video.id}>
                <div className="flex h-full items-center overflow-hidden rounded-lg bg-white shadow-lg dark:bg-gray-800">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="h-full w-1/2 object-cover"
                  />
                  <div className="w-1/2 p-4">
                    <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white">
                      {video.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{video.description}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Estilos de Swiper sin importar CSS */}
      <style jsx global>{`
        /* Estilos base de Swiper */
        .swiper {
          margin-left: auto;
          margin-right: auto;
          position: relative;
          overflow: hidden;
          list-style: none;
          padding: 0;
          z-index: 1;
        }

        .swiper-wrapper {
          position: relative;
          width: 100%;
          height: 100%;
          z-index: 1;
          display: flex;
          transition-property: transform;
          box-sizing: content-box;
        }

        .swiper-slide {
          flex-shrink: 0;
          width: 100%;
          height: 100%;
          position: relative;
          transition-property: transform;
        }

        /* Navegación */
        .swiper-button-next,
        .swiper-button-prev {
          position: absolute;
          top: 50%;
          width: 40px;
          height: 40px;
          margin-top: -20px;
          z-index: 10;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          background: rgba(0, 0, 0, 0.5);
          border-radius: 50%;
          transition: background 0.3s;
        }

        .swiper-button-next:hover,
        .swiper-button-prev:hover {
          background: rgba(0, 0, 0, 0.8);
        }

        .swiper-button-next {
          right: 10px;
        }

        .swiper-button-prev {
          left: 10px;
        }

        .swiper-button-next:after,
        .swiper-button-prev:after {
          font-family: swiper-icons;
          font-size: 20px;
          text-transform: none !important;
          letter-spacing: 0;
          font-variant: initial;
          line-height: 1;
        }

        .swiper-button-next:after {
          content: 'next';
        }

        .swiper-button-prev:after {
          content: 'prev';
        }

        .swiper-button-disabled {
          opacity: 0.35;
          cursor: auto;
          pointer-events: none;
        }

        /* Paginación */
        .swiper-pagination {
          position: absolute;
          text-align: center;
          transition: 0.3s opacity;
          transform: translate3d(0, 0, 0);
          z-index: 10;
        }

        .swiper-pagination-bullets {
          bottom: 10px;
          left: 0;
          width: 100%;
        }

        .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          display: inline-block;
          border-radius: 50%;
          background: white;
          opacity: 0.5;
          margin: 0 4px;
          cursor: pointer;
          transition:
            opacity 0.3s,
            background 0.3s;
        }

        .swiper-pagination-bullet-active {
          opacity: 1;
          background: white;
        }

        .swiper-pagination-clickable .swiper-pagination-bullet {
          cursor: pointer;
        }

        /* Efecto Fade */
        .swiper-fade .swiper-slide {
          pointer-events: none;
          transition-property: opacity;
        }

        .swiper-fade .swiper-slide .swiper-slide {
          pointer-events: none;
        }

        .swiper-fade .swiper-slide-active,
        .swiper-fade .swiper-slide-active .swiper-slide-active {
          pointer-events: auto;
        }

        /* Efecto Coverflow */
        .swiper-coverflow .swiper-wrapper {
          perspective: 1200px;
        }

        /* Vertical */
        .swiper-vertical > .swiper-wrapper {
          flex-direction: column;
        }

        .swiper-vertical > .swiper-pagination-bullets {
          right: 10px;
          top: 50%;
          transform: translate3d(0px, -50%, 0);
        }

        .swiper-vertical > .swiper-pagination-bullets .swiper-pagination-bullet {
          margin: 6px 0;
          display: block;
        }

        /* Estilos personalizados para dark mode */
        .dark .swiper-button-next,
        .dark .swiper-button-prev {
          background: rgba(255, 255, 255, 0.2);
        }

        .dark .swiper-button-next:hover,
        .dark .swiper-button-prev:hover {
          background: rgba(255, 255, 255, 0.4);
        }
      `}</style>
    </div>
  );
}
