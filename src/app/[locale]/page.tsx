import Link from 'next/link';

export default function LocalePage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="mb-4 text-5xl font-bold text-gray-900">Bienvenido a Streaming Platform</h1>
        <p className="mb-8 text-xl text-gray-600">Tu plataforma de streaming de videos</p>
        <div className="flex justify-center gap-4">
          <Link
            href="/videos"
            className="rounded-lg bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-700"
          >
            Ver Videos
          </Link>
          <Link
            href="/en-vivo"
            className="rounded-lg bg-orange-600 px-6 py-3 text-white transition-colors hover:bg-orange-700"
          >
            En Vivo
          </Link>
        </div>
      </main>
    </div>
  );
}
