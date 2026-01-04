'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, Home, RefreshCw } from 'lucide-react';

export default function OAuthErrorPage() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error') || 'unknown_error';
  const errorDescription = searchParams.get('error_description') || 'Ha ocurrido un error durante la autenticación';

  const getErrorMessage = (errorCode: string) => {
    const errorMessages: Record<string, { title: string; description: string }> = {
      access_denied: {
        title: 'Acceso Denegado',
        description: 'Has cancelado el proceso de autenticación o no has otorgado los permisos necesarios.',
      },
      invalid_request: {
        title: 'Solicitud Inválida',
        description: 'La solicitud de autenticación no es válida. Por favor intenta nuevamente.',
      },
      unauthorized_client: {
        title: 'Cliente No Autorizado',
        description: 'La aplicación no está autorizada para realizar esta operación.',
      },
      server_error: {
        title: 'Error del Servidor',
        description: 'El proveedor de autenticación está experimentando problemas. Intenta más tarde.',
      },
      temporarily_unavailable: {
        title: 'Servicio No Disponible',
        description: 'El servicio de autenticación no está disponible temporalmente. Intenta en unos minutos.',
      },
      unknown_error: {
        title: 'Error Desconocido',
        description: 'Ha ocurrido un error inesperado durante la autenticación.',
      },
    };

    return errorMessages[errorCode] || errorMessages.unknown_error;
  };

  const errorInfo = getErrorMessage(error);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-black p-4">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-xl p-8 shadow-2xl">
          {/* Error Icon */}
          <div className="mb-6 flex justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10 ring-8 ring-red-500/10">
              <AlertCircle className="h-10 w-10 text-red-500" strokeWidth={2.5} />
            </div>
          </div>

          {/* Content */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-3">
              {errorInfo.title}
            </h1>
            <p className="text-zinc-400 mb-4">
              {errorDescription || errorInfo.description}
            </p>
            {error !== 'unknown_error' && (
              <div className="inline-block bg-zinc-800/50 border border-zinc-700 rounded-lg px-4 py-2">
                <p className="text-xs text-zinc-500">Código de error: <span className="text-zinc-400 font-mono">{error}</span></p>
              </div>
            )}
          </div>

          {/* Suggestions */}
          <div className="mb-8 space-y-3 text-left bg-zinc-800/30 rounded-xl p-4 border border-zinc-800">
            <p className="text-sm font-semibold text-zinc-300 mb-2">Sugerencias:</p>
            <div className="flex items-start gap-2 text-sm text-zinc-400">
              <span className="text-purple-400">•</span>
              <span>Asegúrate de otorgar los permisos necesarios</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-zinc-400">
              <span className="text-purple-400">•</span>
              <span>Verifica tu conexión a internet</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-zinc-400">
              <span className="text-purple-400">•</span>
              <span>Intenta con un navegador diferente</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-zinc-400">
              <span className="text-purple-400">•</span>
              <span>Si el problema persiste, contacta con soporte</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Link
              href="/login"
              className="flex items-center justify-center gap-2 w-full rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-3 font-semibold text-white hover:from-purple-500 hover:to-blue-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all duration-300 shadow-lg shadow-purple-500/50"
            >
              <RefreshCw className="h-5 w-5" />
              Intentar Nuevamente
            </Link>
            
            <Link
              href="/"
              className="flex items-center justify-center gap-2 w-full rounded-xl border border-zinc-700 bg-zinc-800/50 px-4 py-3 font-semibold text-white hover:bg-zinc-800 transition-all duration-300"
            >
              <Home className="h-5 w-5" />
              Volver al Inicio
            </Link>
          </div>

          {/* Help Link */}
          <div className="mt-6 text-center">
            <p className="text-xs text-zinc-500">
              ¿Necesitas ayuda?{' '}
              <Link href="/ayuda" className="text-purple-400 hover:text-purple-300 underline">
                Contáctanos
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
