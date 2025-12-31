'use client';

import { useState } from 'react';

interface ProgramData {
  id: string;
  title: string;
  schedule: string;
  videoSrc: string;
  status: 'En Vivo' | 'A continuación' | 'Próximamente';
}

export default function LivePlayer() {
  // --- ESTADOS ---
  const [mainProgram, setMainProgram] = useState<ProgramData>({
    id: 'main-1',
    title: 'Anesma Noticias',
    schedule: 'LUNES A VIERNES 7:00 AM',
    videoSrc: '/Recursos-Live/Videos/noticiasKP-anesma.mp4',
    status: 'En Vivo',
  });

  const [sidebarPrograms, setSidebarPrograms] = useState<ProgramData[]>([
    {
      id: 's1',
      title: 'MarkTime',
      schedule: 'LUNES A VIERNES 7:00 AM',
      videoSrc: '/Recursos-Live/Videos/balconeo.mp4',
      status: 'En Vivo',
    },
    {
      id: 's2',
      title: 'T8.4 Deportes',
      schedule: 'LUNES A VIERNES 2:00 PM',
      videoSrc: '/Recursos-Live/Videos/T8-4_2.mp4',
      status: 'En Vivo',
    },
    {
      id: 's3',
      title: 'Anesma Deportes',
      schedule: 'A CONTINUACIÓN',
      videoSrc: '#',
      status: 'A continuación',
    },
    {
      id: 's4',
      title: 'Hablemos de Tango',
      schedule: 'HOY 8:00 PM',
      videoSrc: '#',
      status: 'Próximamente',
    },
    { id: 's5', title: 'El Balconeo', schedule: 'MAÑANA', videoSrc: '#', status: 'Próximamente' },
    {
      id: 's6',
      title: 'Informativo 8.4',
      schedule: 'MAÑANA',
      videoSrc: '#',
      status: 'Próximamente',
    },
  ]);

  const channelsData = [
    {
      id: 1,
      name: 'Anesma Deportes',
      logo: '/Recursos-Live/Imagenes/anesma-deportes.png',
      programs: [
        {
          title: 'CLAUDIA SHEINBAUM CONFIRMÓ SU COMPROMISO...',
          time: 'En Directo',
          isLive: true,
          progress: 100,
        },
        { title: 'DESESTIMA LA CORTE DE EE.UU. LA DENUNCIA...', time: '8:00 AM', isLive: false },
      ],
    },
    {
      id: 2,
      name: 'MarkTime',
      logo: '/Recursos-Live/Imagenes/marktime_10.jpg',
      programs: [
        {
          title: 'EL CAMINO DEL ÉXITO CON LAS GRANDES MARCAS',
          time: 'En Directo',
          isLive: true,
          progress: 50,
        },
        { title: 'REINVENTARSE O DESAPARECER', time: '9:00 PM', isLive: false },
      ],
    },
  ];

  const handleSwap = (indexClicked: number) => {
    const selectedProgram = sidebarPrograms[indexClicked];
    if (selectedProgram.status !== 'En Vivo') return;

    const currentMain = mainProgram;
    setMainProgram(selectedProgram);

    const newSidebarList = [...sidebarPrograms];
    newSidebarList[indexClicked] = currentMain;
    setSidebarPrograms(newSidebarList);
  };

  return (
    <div
      id="live-player-root"
      className="mx-auto mt-6 w-full max-w-[1800px] px-4 pb-20 font-sans text-white md:px-6"
    >
      {/* === LAYOUT PRINCIPAL === */}
      {/* CAMBIO CLAVE: Usamos 'lg:flex-row' en vez de 'xl'. 
                Esto hace que se pongan lado a lado mucho antes (en laptops). */}
      <div className="flex flex-col items-start gap-6 lg:flex-row">
        {/* 1. COLUMNA IZQUIERDA: VIDEO + TÍTULO */}
        {/* Ancho: 100% en móvil, 68% en escritorio (para dejar espacio a la lista) */}
        <div className="flex w-full flex-col gap-4 lg:w-[68%]">
          {/* Reproductor de Video */}
          <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-gray-800 bg-black shadow-2xl">
            <video
              key={mainProgram.videoSrc}
              controls
              autoPlay
              className="h-full w-full object-contain"
            >
              <source src={mainProgram.videoSrc} type="video/mp4" />
              Tu navegador no soporta video HTML5.
            </video>
          </div>

          {/* Título debajo del video (Como en tu imagen deseada) */}
          <div>
            <h3 className="text-xl font-medium text-gray-300">Estás viendo</h3>
            <h1 className="mt-1 text-3xl font-bold text-white md:text-4xl">{mainProgram.title}</h1>
            <p className="mt-1 font-bold tracking-wide text-red-500 uppercase">
              {mainProgram.schedule}
            </p>
          </div>
        </div>

        {/* 2. COLUMNA DERECHA: LISTA DE CANALES */}
        {/* Ancho: 100% en móvil, 32% en escritorio */}
        <div className="flex w-full flex-col lg:w-[32%]">
          {/* Contenedor de la lista con altura máxima ajustada al video */}
          <div className="/* Altura dinámica aproximada al video */ scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent flex flex-col gap-3 overflow-y-auto pr-2 lg:h-[calc((100vw*0.68)*0.5625)] lg:max-h-[600px]">
            {sidebarPrograms.map((program, index) => {
              const isLive = program.status === 'En Vivo';

              return (
                <div
                  key={program.id}
                  onClick={() => handleSwap(index)}
                  className={`relative rounded-lg border p-5 transition-all duration-200 ${
                    isLive
                      ? 'cursor-pointer border-gray-700 bg-[#12141c] shadow-lg hover:border-gray-500'
                      : 'cursor-default border-gray-800 bg-transparent opacity-60'
                  } `}
                >
                  <h5 className="text-lg leading-tight font-bold text-white">{program.title}</h5>

                  <div className="mt-3 flex items-center gap-2">
                    {isLive ? (
                      <>
                        <span className="relative flex h-3 w-3">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex h-3 w-3 rounded-full bg-red-600"></span>
                        </span>
                        <span className="text-sm font-bold text-red-500">En Vivo</span>
                      </>
                    ) : (
                      <span className="text-sm font-medium text-gray-400">{program.status}</span>
                    )}
                  </div>

                  <p className="mt-1 text-xs font-semibold text-gray-500 uppercase">
                    {program.schedule}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* === SECCIÓN INFERIOR: VISTOS RECIENTEMENTE === */}
      <div className="mt-16">
        <div className="mb-6 flex items-center gap-3">
          <div className="h-8 w-1.5 bg-red-600"></div>
          <h2 className="text-3xl font-bold text-white">Vistos recientemente</h2>
        </div>

        {channelsData.map((channel) => (
          <div key={channel.id} className="mb-12 border-b border-gray-900 pb-8 last:border-0">
            <div className="flex flex-col gap-6 md:flex-row">
              {/* Logo Canal */}
              <div className="flex h-[80px] w-[140px] shrink-0 items-center justify-center rounded border border-gray-800 bg-[#0f0f0f]">
                <img
                  src={channel.logo}
                  alt={channel.name}
                  className="max-h-[80%] max-w-[80%] object-contain"
                />
              </div>

              {/* Programas */}
              <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {channel.programs.map((prog, idx) => (
                  <div
                    key={idx}
                    className="group relative rounded border border-gray-800 bg-[#12141c] p-3 transition-colors hover:bg-[#1a1d26]"
                  >
                    <div className="mb-2 flex justify-between">
                      <span className="rounded border border-gray-600 px-1 text-[10px] font-bold text-gray-400">
                        {prog.time}
                      </span>
                      {prog.isLive && (
                        <span className="rounded bg-red-600 px-1.5 text-[10px] font-bold text-white">
                          EN VIVO
                        </span>
                      )}
                    </div>
                    <h4 className="line-clamp-2 text-sm font-bold text-gray-200">{prog.title}</h4>

                    {prog.isLive && (
                      <div className="absolute right-0 bottom-0 left-0 h-1 rounded-b bg-gray-700">
                        <div className="h-full w-full bg-red-600"></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
