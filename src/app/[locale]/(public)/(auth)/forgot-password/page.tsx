'use client';

import { useState } from 'react';
import { Mail, Lock, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (email && email.includes('@')) {
        setIsSubmitted(true);
      } else {
        setError('Por favor ingresa un correo electrónico válido');
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleBackToLogin = () => {
    // Navigate to login page
    console.log('Navigate to login');
  };

  if (isSubmitted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
        <div className="w-full max-w-md">
          <div className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
            <div className="flex flex-col items-center space-y-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-semibold text-gray-900">Correo Enviado</h2>
                <p className="text-sm text-gray-600">Hemos enviado un enlace de recuperación a</p>
                <p className="text-sm font-medium text-gray-900">{email}</p>
              </div>

              <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-600">
                Revisa tu bandeja de entrada y sigue las instrucciones para restablecer tu
                contraseña.
              </p>

              <button
                onClick={handleBackToLogin}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 font-medium text-white transition-colors hover:bg-gray-800"
              >
                <ArrowLeft className="h-4 w-4" />
                Volver a Inicio de Sesión
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-gray-500">
            ¿No recibiste el correo? Revisa tu carpeta de spam.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md">
        <div className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
          {/* Header */}
          <div className="mb-8 flex flex-col items-center space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100">
              <Lock className="h-6 w-6 text-gray-700" />
            </div>
            <div className="space-y-2 text-center">
              <h1 className="text-2xl font-semibold text-gray-900">Recuperar Contraseña</h1>
              <p className="text-sm text-gray-600">
                Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu
                contraseña
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Correo electrónico
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  placeholder="tu@email.com"
                  className={`w-full rounded-lg border py-2.5 pr-4 pl-10 text-gray-900 placeholder-gray-400 transition-colors focus:ring-2 focus:ring-gray-900 focus:outline-none ${
                    error ? 'border-red-300 focus:ring-red-500' : 'border-gray-300'
                  }`}
                  required
                />
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-lg bg-gray-900 px-4 py-2.5 font-medium text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="h-5 w-5 animate-spin"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Enviando...
                </span>
              ) : (
                'Enviar Enlace de Recuperación'
              )}
            </button>
          </form>

          {/* Back to Login */}
          <div className="mt-6 border-t border-gray-200 pt-6">
            <button
              onClick={handleBackToLogin}
              className="flex w-full items-center justify-center gap-2 text-sm font-medium text-gray-700 transition-colors hover:text-gray-900"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver a Inicio de Sesión
            </button>
          </div>
        </div>

        {/* Footer Note */}
        <p className="mt-6 text-center text-sm text-gray-500">
          ¿Necesitas ayuda? Contáctanos en{' '}
          <span className="text-gray-900">support@example.com</span>
        </p>
      </div>
    </div>
  );
}
