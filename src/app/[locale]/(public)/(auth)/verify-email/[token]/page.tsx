'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Mail, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function VerifyEmailPage() {
  const params = useParams();
  const token = params.token as string;
  
  const [isVerifying, setIsVerifying] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const verifyEmail = async () => {
      setIsVerifying(true);
      
      // Simulate API call to verify email
      setTimeout(() => {
        if (token && token.length > 10) {
          setIsSuccess(true);
        } else {
          setError('El token de verificación es inválido o ha expirado');
        }
        setIsVerifying(false);
      }, 2000);
    };

    verifyEmail();
  }, [token]);

  if (isVerifying) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-black p-4">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-xl p-8 shadow-2xl text-center">
            <div className="mb-6 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-500/10">
                <Loader2 className="h-8 w-8 text-purple-500 animate-spin" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-white mb-3">Verificando correo...</h1>
            <p className="text-zinc-400">
              Por favor espera mientras verificamos tu dirección de correo electrónico.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!isSuccess) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-black p-4">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-xl p-8 shadow-2xl text-center">
            <div className="mb-6 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10">
                <AlertCircle className="h-8 w-8 text-red-500" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-white mb-3">Error de Verificación</h1>
            <p className="text-zinc-400 mb-6">{error}</p>
            <div className="space-y-3">
              <Link
                href="/register"
                className="block w-full rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-3 font-semibold text-white hover:from-purple-500 hover:to-blue-500 transition-all duration-300"
              >
                Registrarse nuevamente
              </Link>
              <Link
                href="/login"
                className="block w-full rounded-xl border border-zinc-700 bg-zinc-800/50 px-4 py-3 font-semibold text-white hover:bg-zinc-800 transition-all duration-300"
              >
                Ir a Iniciar Sesión
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-black p-4">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-xl p-8 shadow-2xl text-center">
          {/* Success Icon */}
          <div className="mb-6 flex justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10 ring-8 ring-green-500/10">
              <CheckCircle2 className="h-10 w-10 text-green-500" strokeWidth={2.5} />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-4 mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              ¡Email Verificado!
            </h1>
            <p className="text-zinc-400">
              Tu dirección de correo electrónico ha sido verificada exitosamente.
              Ya puedes iniciar sesión en tu cuenta.
            </p>
          </div>

          {/* Features */}
          <div className="mb-8 space-y-3 text-left">
            <div className="flex items-start gap-3 text-sm text-zinc-300">
              <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span>Acceso completo a todo el contenido</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-zinc-300">
              <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span>Perfiles personalizados</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-zinc-300">
              <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span>Recomendaciones personalizadas</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-zinc-300">
              <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span>Sincronización en todos tus dispositivos</span>
            </div>
          </div>

          {/* CTA Button */}
          <Link
            href="/login"
            className="block w-full rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-4 font-semibold text-white hover:from-purple-500 hover:to-blue-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all duration-300 shadow-lg shadow-purple-500/50"
          >
            Iniciar Sesión Ahora
          </Link>

          {/* Footer */}
          <div className="mt-6">
            <p className="text-xs text-zinc-500">
              ¿Necesitas ayuda?{' '}
              <Link href="/ayuda" className="text-zinc-400 hover:text-zinc-300 underline">
                Contáctanos
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
