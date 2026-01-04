'use client';

import Link from 'next/link';

export default function BuscarError({
  _error,
  reset,
}: {
  _error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <div className="text-center space-y-6 max-w-md">
        {/* Animated Error Icon */}
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-red-500/30 rounded-full blur-3xl animate-pulse" />
          <div className="relative text-8xl animate-bounce">
            🔍
          </div>
          <div className="absolute -bottom-2 -right-2 text-4xl animate-pulse">
            ❌
          </div>
        </div>

        {/* Error Message */}
        <div className="space-y-3">
          <h2 className="text-3xl font-bold text-white">
            Error en la búsqueda
          </h2>
          <p className="text-gray-400 text-lg">
            No pudimos procesar tu búsqueda en este momento
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <button
            onClick={() => reset()}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105 shadow-lg shadow-purple-500/50 flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Intentar de nuevo
          </button>
          
          <Link
            href="/explorar"
            className="bg-zinc-800 hover:bg-zinc-700 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105 border border-zinc-700 flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Ir al inicio
          </Link>
        </div>

        {/* Help Text */}
        <div className="pt-6 border-t border-zinc-800">
          <p className="text-sm text-gray-500">
            Si el problema persiste, intenta explorar nuestro contenido o contacta con soporte
          </p>
        </div>
      </div>
    </div>
  );
}
