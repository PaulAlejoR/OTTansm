'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import authService from '@/services/auth/auth.service';

export default function OAuthCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const processCallback = async () => {
      const accessToken = searchParams.get('accessToken');
      const refreshToken = searchParams.get('refreshToken');
      const expiresIn = searchParams.get('expiresIn');
      const error = searchParams.get('error');

      if (error) {
        setStatus('error');
        setMessage(`Error de autenticación: ${error}`);
        return;
      }

      if (!accessToken || !refreshToken) {
        setStatus('error');
        setMessage('No se recibieron los tokens de autenticación');
        return;
      }

      try {
        // Store tokens using auth service
        // Import tokenStorage to save tokens
        const { tokenStorage } = await import('@/services/auth/auth.service');
        tokenStorage.saveTokens(
          accessToken,
          refreshToken,
          expiresIn ? parseInt(expiresIn, 10) : undefined
        );

        // Initialize auth service with new token
        authService.initialize();

        // Get current user to validate tokens
        await authService.getCurrentUser();

        setStatus('success');
        setMessage('Autenticación exitosa');

        // Redirect to dashboard after 1.5 seconds
        setTimeout(() => {
          router.push('/inicio');
        }, 1500);
      } catch (err) {
        console.error('Error processing OAuth callback:', err);
        setStatus('error');
        setMessage('Error al procesar la autenticación');
      }
    };

    processCallback();
  }, [searchParams, router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-black p-4">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-xl p-8 shadow-2xl text-center">
          {status === 'loading' && (
            <>
              <div className="mb-6 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-500/10">
                  <Loader2 className="h-8 w-8 text-purple-500 animate-spin" />
                </div>
              </div>
              <h1 className="text-2xl font-bold text-white mb-3">Procesando autenticación...</h1>
              <p className="text-zinc-400">
                Por favor espera mientras completamos tu inicio de sesión.
              </p>
            </>
          )}

          {status === 'success' && (
            <>
              <div className="mb-6 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 ring-8 ring-green-500/10">
                  <CheckCircle2 className="h-8 w-8 text-green-500" />
                </div>
              </div>
              <h1 className="text-2xl font-bold text-white mb-3">¡Autenticación Exitosa!</h1>
              <p className="text-zinc-400 mb-4">{message}</p>
              <p className="text-sm text-zinc-500">Redirigiendo al inicio...</p>
            </>
          )}

          {status === 'error' && (
            <>
              <div className="mb-6 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10">
                  <AlertCircle className="h-8 w-8 text-red-500" />
                </div>
              </div>
              <h1 className="text-2xl font-bold text-white mb-3">Error de Autenticación</h1>
              <p className="text-zinc-400 mb-6">{message}</p>
              <div className="space-y-3">
                <Link
                  href="/login"
                  className="block w-full rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-3 font-semibold text-white hover:from-purple-500 hover:to-blue-500 transition-all duration-300"
                >
                  Volver a Iniciar Sesión
                </Link>
                <Link
                  href="/ayuda"
                  className="block w-full rounded-xl border border-zinc-700 bg-zinc-800/50 px-4 py-3 font-semibold text-white hover:bg-zinc-800 transition-all duration-300"
                >
                  Contactar Soporte
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
