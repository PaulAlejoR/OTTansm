'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, Lock, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useAuthContext } from '@/contexts/AuthContext';
import { GuestGuard } from '@/components/common/AuthGuard';

function ForgotPasswordForm() {
  const { forgotPassword, isLoading, error, clearError } = useAuthContext();

  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [localError, setLocalError] = useState('');

  const displayError = localError || error;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    clearError();

    if (!email || !email.includes('@')) {
      setLocalError('Por favor ingresa un correo electrónico válido');
      return;
    }

    try {
      await forgotPassword({ email });
      setIsSubmitted(true);
    } catch (err) {
      // El error ya se maneja en el contexto
      console.error('Forgot password failed:', err);
    }
  };

  if (isSubmitted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F9FAFB] p-4 transition-colors duration-300 dark:bg-[#0F1419]">
        <div className="w-full max-w-md">
          {/* Card */}
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-10 shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_10px_10px_-5px_rgba(0,0,0,0.04)] transition-all duration-300 dark:border-[#2D3748] dark:bg-[#1A1F26] dark:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.4),0_10px_10px_-5px_rgba(0,0,0,0.2)]">
            <div className="flex flex-col items-center space-y-8 text-center">
              {/* Success Icon */}
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#4CAF50]/10 ring-8 ring-[#4CAF50]/10 transition-colors duration-300 dark:bg-[#4CAF50]/20 dark:ring-[#4CAF50]/10">
                <CheckCircle2 className="h-10 w-10 text-[#4CAF50]" strokeWidth={2.5} />
              </div>

              {/* Content */}
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-[#111827] transition-colors duration-300 dark:text-[#F9FAFB]">
                  Correo Enviado
                </h2>
                <p className="text-sm text-[#6B7280] transition-colors duration-300 dark:text-[#D1D5DB]">
                  Hemos enviado un enlace de recuperación a
                </p>
                <p className="text-base font-semibold break-all text-[#0066CC] transition-colors duration-300 dark:text-[#3385D6]">
                  {email}
                </p>
              </div>

              {/* Info Box */}
              <div className="w-full rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] p-5 transition-colors duration-300 dark:border-[#374151] dark:bg-[#252D38]">
                <p className="text-sm leading-relaxed text-[#6B7280] transition-colors duration-300 dark:text-[#D1D5DB]">
                  Revisa tu bandeja de entrada y sigue las instrucciones para restablecer tu
                  contraseña.
                </p>
              </div>

              {/* Primary Button */}
              <Link
                href="/login"
                className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#0066CC] to-[#004C99] px-5 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_25px_-5px_rgba(0,102,204,0.4)] focus:ring-4 focus:ring-[#0066CC]/30 focus:outline-none active:translate-y-0"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={2.5} />
                Volver a Inicio de Sesión
              </Link>
            </div>
          </div>

          {/* Footer */}
          <p className="mt-8 text-center text-sm text-[#9CA3AF] transition-colors duration-300">
            ¿No recibiste el correo?{' '}
            <span className="font-medium text-[#6B7280] transition-colors duration-300 dark:text-[#D1D5DB]">
              Revisa tu carpeta de spam.
            </span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F9FAFB] p-4 transition-colors duration-300 dark:bg-[#0F1419]">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-10 shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_10px_10px_-5px_rgba(0,0,0,0.04)] transition-all duration-300 dark:border-[#2D3748] dark:bg-[#1A1F26] dark:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.5),0_10px_10px_-5px_rgba(0,0,0,0.3)]">
          {/* Header */}
          <div className="mb-10 flex flex-col items-center space-y-5">
            {/* Icon */}
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0066CC] to-[#004C99] shadow-[0_10px_25px_-5px_rgba(0,102,204,0.4)]">
              <Lock className="h-7 w-7 text-white" strokeWidth={2.5} />
            </div>

            {/* Title & Description */}
            <div className="space-y-3 text-center">
              <h1 className="text-2xl font-bold tracking-tight text-[#111827] transition-colors duration-300 dark:text-[#F9FAFB]">
                Recuperar Contraseña
              </h1>
              <p className="mx-auto max-w-sm text-base leading-relaxed text-[#6B7280] transition-colors duration-300 dark:text-[#D1D5DB]">
                Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu
                contraseña
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2.5">
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-[#111827] transition-colors duration-300 dark:text-[#F9FAFB]"
              >
                Correo electrónico
              </label>
              <div className="group relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <Mail
                    className="h-5 w-5 text-[#9CA3AF] transition-colors duration-200 group-focus-within:text-[#0066CC] dark:group-focus-within:text-[#3385D6]"
                    strokeWidth={2}
                  />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setLocalError('');
                  }}
                  placeholder="tu@email.com"
                  disabled={isLoading}
                  className={`w-full rounded-xl border-2 bg-white py-3.5 pr-4 pl-12 text-base text-[#111827] placeholder-[#9CA3AF] transition-all duration-200 focus:outline-none disabled:opacity-50 dark:bg-[#252D38] dark:text-[#F9FAFB] ${
                    displayError
                      ? 'border-[#F44336] focus:border-[#F44336] focus:ring-4 focus:ring-[#F44336]/20'
                      : 'border-[#E5E7EB] hover:border-[#D1D5DB] focus:border-[#0066CC] focus:ring-4 focus:ring-[#0066CC]/20 dark:border-[#374151] dark:hover:border-[#4B5563] dark:focus:border-[#3385D6] dark:focus:ring-[#0066CC]/30'
                  }`}
                  required
                  aria-describedby={displayError ? 'email-error' : undefined}
                  aria-invalid={displayError ? 'true' : 'false'}
                />
              </div>

              {/* Error Message */}
              {displayError && (
                <p
                  id="email-error"
                  className="flex items-center gap-1.5 text-sm font-medium text-[#F44336]"
                  role="alert"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {displayError}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full rounded-xl px-5 py-3.5 text-sm font-semibold text-white transition-all duration-200 focus:outline-none ${
                isLoading
                  ? 'cursor-not-allowed bg-[#9CA3AF] dark:bg-[#4B5563]'
                  : 'bg-gradient-to-r from-[#0066CC] to-[#004C99] hover:-translate-y-0.5 hover:shadow-[0_10px_25px_-5px_rgba(0,102,204,0.4)] focus:ring-4 focus:ring-[#0066CC]/30 active:translate-y-0'
              }`}
              aria-busy={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2.5">
                  <svg
                    className="h-5 w-5 animate-spin"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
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

          {/* Divider & Back Link */}
          <div className="mt-8 border-t border-[#F3F4F6] pt-8 transition-colors duration-300 dark:border-[#374151]">
            <Link
              href="/login"
              className="flex w-full items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold text-[#0066CC] transition-all duration-200 hover:gap-3 hover:text-[#004C99] focus:ring-2 focus:ring-[#0066CC]/20 focus:outline-none dark:text-[#3385D6] dark:hover:text-[#0066CC]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2.5} />
              Volver a Inicio de Sesión
            </Link>
          </div>
        </div>

        {/* Footer Note */}
        <p className="mt-8 text-center text-sm text-[#9CA3AF] transition-colors duration-300">
          ¿Necesitas ayuda? Contáctanos en{' '}
          <a
            href="mailto:support@anesma.com"
            className="rounded px-1 font-semibold text-[#FF8800] transition-colors duration-200 hover:text-[#E67700] hover:underline focus:ring-2 focus:ring-[#FF8800]/20 focus:outline-none"
          >
            support@anesma.com
          </a>
        </p>
      </div>
    </div>
  );
}

/**
 * Forgot Password Page - Protegida con GuestGuard
 * Solo accesible para usuarios NO autenticados
 */
export default function ForgotPasswordPage() {
  return (
    <GuestGuard redirectTo="/">
      <ForgotPasswordForm />
    </GuestGuard>
  );
}
