'use client';

import Link from 'next/link';
import Image from 'next/image';
import { use, useMemo } from 'react';
import { Loader2 } from 'lucide-react';
import { useChannel, useChannelSubscribers } from '@/hooks/useChannel';
import { useChannelVideos } from '@/hooks/useVideo';

interface PageProps {
  params: Promise<{ canalId: string }>;
}

export default function AcercaPage({ params }: PageProps) {
  const { canalId } = use(params);

  const { data: channel, isLoading: channelLoading, error: channelError } = useChannel(canalId);
  const { data: videosData } = useChannelVideos(canalId, { limit: 1 });
  const { data: subscribersData } = useChannelSubscribers(canalId, { limit: 1 });

  const isLoading = channelLoading;

  // Format numbers for display
  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  // Format date for display
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
  };

  // Build channel info from backend data
  const channelInfo = useMemo(() => {
    if (!channel) return null;

    const totalViews = channel.totalViews || 0;
    const subscriberCount = channel.subscriberCount || 0;
    const videoCount = videosData?.meta?.total || channel.videoCount || 0;

    return {
      description: channel.description || 'Sin descripción disponible',
      joined: formatDate(channel.createdAt),
      location: channel.location || 'No especificada',
      totalViews: formatNumber(totalViews),
      subscribers: formatNumber(subscriberCount),
      videos: videoCount,
      email: channel.contactEmail || `contacto@${channel.slug || 'canal'}.com`,
      social: {
        website: channel.websiteUrl || '',
        twitter: channel.socialLinks?.twitter || '',
        instagram: channel.socialLinks?.instagram || '',
        facebook: channel.socialLinks?.facebook || '',
      },
      stats: [
        { label: 'Videos subidos', value: formatNumber(videoCount) },
        { label: 'Vistas totales', value: formatNumber(totalViews) },
        { label: 'Suscriptores', value: formatNumber(subscriberCount) },
        { label: 'País', value: channel.country || 'No especificado' },
        {
          label: 'Promedio de vistas',
          value: videoCount > 0 ? formatNumber(Math.round(totalViews / videoCount)) : '0',
        },
        { label: 'Idioma', value: channel.language || 'Español' },
      ],
      team: channel.team || [],
      achievements: channel.achievements || [],
      verified: channel.isVerified || false,
      monetized: channel.isMonetized || false,
      avatar: channel.avatarUrl,
      banner: channel.bannerUrl,
    };
  }, [channel, videosData]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-black pt-20 text-white">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        </div>
      </main>
    );
  }

  if (channelError || !channelInfo) {
    return (
      <main className="min-h-screen bg-black pt-20 text-white">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <Link
            href={`/canales/${canalId}`}
            className="mb-6 inline-flex items-center gap-2 text-gray-400 transition hover:text-white"
          >
            ← Volver al canal
          </Link>
          <div className="py-20 text-center">
            <h2 className="text-xl font-semibold">Error al cargar información del canal</h2>
            <p className="mt-2 text-zinc-400">Por favor, inténtalo de nuevo más tarde.</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black pt-20 text-white">
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Navigation back */}
        <Link
          href={`/canales/${canalId}`}
          className="mb-6 inline-flex items-center gap-2 text-gray-400 transition hover:text-white"
        >
          ← Volver al canal
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-8 lg:col-span-2">
            {/* Description */}
            <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
              <h2 className="mb-4 text-2xl font-bold text-white">Descripción</h2>
              <p className="leading-relaxed text-gray-300">{channelInfo.description}</p>
            </section>

            {/* Stats */}
            <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
              <h2 className="mb-6 text-2xl font-bold text-white">Estadísticas</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {channelInfo.stats.map((stat, idx) => (
                  <div key={idx} className="rounded-xl border border-zinc-700 bg-zinc-800/50 p-4">
                    <div className="mb-1 text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Team */}
            {channelInfo.team && channelInfo.team.length > 0 && (
              <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
                <h2 className="mb-6 text-2xl font-bold text-white">Equipo</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {(channelInfo.team as { name: string; role: string; avatar?: string }[]).map(
                    (member, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-4 rounded-xl border border-zinc-700 bg-zinc-800/50 p-4"
                      >
                        <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-3xl">
                          {member.avatar ? (
                            <Image
                              src={member.avatar}
                              alt={member.name}
                              width={64}
                              height={64}
                              className="object-cover"
                            />
                          ) : (
                            member.name.substring(0, 1).toUpperCase()
                          )}
                        </div>
                        <div>
                          <h3 className="font-semibold text-white">{member.name}</h3>
                          <p className="text-sm text-gray-400">{member.role}</p>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </section>
            )}

            {/* Achievements */}
            {channelInfo.achievements && channelInfo.achievements.length > 0 && (
              <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
                <h2 className="mb-6 text-2xl font-bold text-white">Logros</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {(
                    channelInfo.achievements as { icon?: string; title: string; date: string }[]
                  ).map((achievement, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-4 rounded-xl border border-yellow-600/20 bg-gradient-to-br from-yellow-900/20 to-transparent p-4"
                    >
                      <div className="text-4xl">{achievement.icon || '🏆'}</div>
                      <div>
                        <h3 className="font-semibold text-white">{achievement.title}</h3>
                        <p className="text-sm text-gray-400">{achievement.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Badges Section */}
            {(channelInfo.verified || channelInfo.monetized) && (
              <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
                <h2 className="mb-6 text-2xl font-bold text-white">Insignias</h2>
                <div className="flex flex-wrap gap-4">
                  {channelInfo.verified && (
                    <div className="flex items-center gap-3 rounded-xl border border-blue-600/20 bg-blue-900/20 p-4">
                      <div className="text-3xl">✓</div>
                      <div>
                        <h3 className="font-semibold text-white">Canal Verificado</h3>
                        <p className="text-sm text-gray-400">Identidad confirmada</p>
                      </div>
                    </div>
                  )}
                  {channelInfo.monetized && (
                    <div className="flex items-center gap-3 rounded-xl border border-green-600/20 bg-green-900/20 p-4">
                      <div className="text-3xl">💰</div>
                      <div>
                        <h3 className="font-semibold text-white">Canal Monetizado</h3>
                        <p className="text-sm text-gray-400">Programa de partners</p>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Details */}
            <div className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
              <h3 className="mb-4 text-xl font-bold text-white">Detalles</h3>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <svg
                    className="mt-0.5 h-5 w-5 flex-shrink-0 text-gray-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <div className="text-sm text-gray-400">Se unió</div>
                    <div className="font-medium text-white capitalize">{channelInfo.joined}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <svg
                    className="mt-0.5 h-5 w-5 flex-shrink-0 text-gray-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <div className="text-sm text-gray-400">Ubicación</div>
                    <div className="font-medium text-white">{channelInfo.location}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <svg
                    className="mt-0.5 h-5 w-5 flex-shrink-0 text-gray-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <div>
                    <div className="text-sm text-gray-400">Email</div>
                    <div className="font-medium text-white">{channelInfo.email}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            {(channelInfo.social.website ||
              channelInfo.social.twitter ||
              channelInfo.social.instagram) && (
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
                <h3 className="mb-4 text-xl font-bold text-white">Redes Sociales</h3>
                <div className="space-y-3">
                  {channelInfo.social.website && (
                    <a
                      href={channelInfo.social.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl bg-zinc-800 p-3 transition hover:bg-zinc-700"
                    >
                      <svg
                        className="h-5 w-5 text-blue-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16 8 8 0 000-16zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-white">Sitio web</span>
                    </a>
                  )}
                  {channelInfo.social.twitter && (
                    <a
                      href={`https://twitter.com/${channelInfo.social.twitter.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl bg-zinc-800 p-3 transition hover:bg-zinc-700"
                    >
                      <svg
                        className="h-5 w-5 text-blue-400"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                      </svg>
                      <span className="text-white">{channelInfo.social.twitter}</span>
                    </a>
                  )}
                  {channelInfo.social.instagram && (
                    <a
                      href={`https://instagram.com/${channelInfo.social.instagram.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl bg-zinc-800 p-3 transition hover:bg-zinc-700"
                    >
                      <svg
                        className="h-5 w-5 text-pink-400"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                      <span className="text-white">{channelInfo.social.instagram}</span>
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Contact CTA */}
            <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 p-6 text-center">
              <h3 className="mb-3 text-xl font-bold text-white">¿Tienes una propuesta?</h3>
              <p className="mb-4 text-sm text-blue-100">
                Contáctanos para colaboraciones y oportunidades
              </p>
              <button className="w-full rounded-xl bg-white py-2.5 font-semibold text-blue-600 transition hover:bg-gray-100">
                Enviar mensaje
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
