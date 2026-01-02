'use client';
import { useRouter } from 'next/navigation';
import { FaCheckCircle } from 'react-icons/fa';

export default function VerificacionPage() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 text-white">
      <div className="w-full max-w-md space-y-6 rounded-lg bg-gray-800 p-8 text-center shadow-lg">
        <FaCheckCircle className="mx-auto text-5xl text-green-500" />
        <h2 className="text-2xl font-bold">Email Verificado</h2>
        <p className="text-sm text-gray-300">
          Tu correo electrónico ha sido verificado exitosamente.
        </p>
        <button
          onClick={() => router.push('/login')}
          className="mt-4 rounded bg-blue-600 px-6 py-2 font-semibold hover:bg-blue-700"
        >
          Ir a Inicio de Sesión
        </button>
      </div>
    </div>
  );
}
