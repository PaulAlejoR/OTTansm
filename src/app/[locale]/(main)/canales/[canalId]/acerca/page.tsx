import Link from 'next/link';

const channelInfo = {
  description: 'Canal oficial dedicado a ofrecer el mejor contenido de entretenimiento, noticias y programas especiales. Con más de 5 años de experiencia en la industria, nos hemos consolidado como una de las plataformas líderes en contenido de calidad.',
  joined: 'Febrero 2020',
  location: 'Ciudad de México, México',
  totalViews: '458M',
  subscribers: '2.5M',
  videos: 1243,
  email: 'contacto@canal.com',
  social: {
    website: 'https://canal.com',
    twitter: '@canal',
    instagram: '@canal',
    facebook: '/canal',
  },
  stats: [
    { label: 'Videos subidos', value: '1,243' },
    { label: 'Vistas totales', value: '458M' },
    { label: 'Suscriptores', value: '2.5M' },
    { label: 'País', value: 'México' },
    { label: 'Promedio de vistas', value: '125K' },
    { label: 'Tasa de participación', value: '8.5%' },
  ],
  team: [
    { name: 'Juan Pérez', role: 'Director de Contenido', avatar: '👨' },
    { name: 'María García', role: 'Productora Ejecutiva', avatar: '👩' },
    { name: 'Carlos López', role: 'Editor en Jefe', avatar: '👨' },
  ],
  achievements: [
    { icon: '🏆', title: '1M de Suscriptores', date: '2023' },
    { icon: '⭐', title: 'Canal Verificado', date: '2022' },
    { icon: '🎖️', title: 'Mejor Contenido Original', date: '2024' },
    { icon: '📈', title: '100M de Vistas', date: '2021' },
  ],
};

export default async function AcercaPage({ params }: { params: Promise<{ canalId: string }> }) {
  const { canalId } = await params;

  return (
    <main className="min-h-screen bg-black text-white pt-20">
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Navigation back */}
        <Link
          href={`/canales/${canalId}`}
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition mb-6"
        >
          ← Volver al canal
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <section className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">
              <h2 className="text-2xl font-bold text-white mb-4">Descripción</h2>
              <p className="text-gray-300 leading-relaxed">{channelInfo.description}</p>
            </section>

            {/* Stats */}
            <section className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">
              <h2 className="text-2xl font-bold text-white mb-6">Estadísticas</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {channelInfo.stats.map((stat, idx) => (
                  <div key={idx} className="rounded-xl bg-zinc-800/50 p-4 border border-zinc-700">
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Team */}
            <section className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">
              <h2 className="text-2xl font-bold text-white mb-6">Equipo</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {channelInfo.team.map((member, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-zinc-800/50 border border-zinc-700">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-3xl">
                      {member.avatar}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{member.name}</h3>
                      <p className="text-sm text-gray-400">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Achievements */}
            <section className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">
              <h2 className="text-2xl font-bold text-white mb-6">Logros</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {channelInfo.achievements.map((achievement, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br from-yellow-900/20 to-transparent border border-yellow-600/20">
                    <div className="text-4xl">{achievement.icon}</div>
                    <div>
                      <h3 className="font-semibold text-white">{achievement.title}</h3>
                      <p className="text-sm text-gray-400">{achievement.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Details */}
            <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">Detalles</h3>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <div className="text-sm text-gray-400">Se unió</div>
                    <div className="text-white font-medium">{channelInfo.joined}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <div className="text-sm text-gray-400">Ubicación</div>
                    <div className="text-white font-medium">{channelInfo.location}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <div>
                    <div className="text-sm text-gray-400">Email</div>
                    <div className="text-white font-medium">{channelInfo.email}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">
              <h3 className="text-xl font-bold text-white mb-4">Redes Sociales</h3>
              <div className="space-y-3">
                <a href={channelInfo.social.website} className="flex items-center gap-3 p-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition">
                  <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16 8 8 0 000-16zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z" clipRule="evenodd" />
                  </svg>
                  <span className="text-white">Sitio web</span>
                </a>
                <a href={`https://twitter.com/${channelInfo.social.twitter}`} className="flex items-center gap-3 p-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition">
                  <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                  <span className="text-white">{channelInfo.social.twitter}</span>
                </a>
                <a href={`https://instagram.com/${channelInfo.social.instagram}`} className="flex items-center gap-3 p-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition">
                  <svg className="w-5 h-5 text-pink-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  <span className="text-white">{channelInfo.social.instagram}</span>
                </a>
              </div>
            </div>

            {/* Contact CTA */}
            <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 p-6 text-center">
              <h3 className="text-xl font-bold text-white mb-3">¿Tienes una propuesta?</h3>
              <p className="text-blue-100 mb-4 text-sm">Contáctanos para colaboraciones y oportunidades</p>
              <button className="w-full py-2.5 rounded-xl bg-white text-blue-600 font-semibold hover:bg-gray-100 transition">
                Enviar mensaje
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
