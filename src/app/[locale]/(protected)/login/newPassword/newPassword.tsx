'use client';
import { FaKey } from 'react-icons/fa';

export default function ResetPasswordPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 text-white">
      <div className="w-full max-w-md space-y-6 rounded-lg bg-gray-800 p-8 shadow-lg">
        {/* Icono */}
        <div className="flex justify-center">
          <FaKey className="text-5xl text-yellow-400" />
        </div>

        {/* Título */}
        <h2 className="text-center text-2xl font-bold">Nueva Contraseña</h2>
        <p className="text-center text-sm text-gray-400">Ingresa tu nueva contraseña</p>

        {/* Inputs */}
        <div className="space-y-4">
          <input
            type="password"
            placeholder="Nueva contraseña"
            className="w-full rounded bg-gray-700 px-4 py-2 text-white placeholder-gray-400 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
          />
          <input
            type="password"
            placeholder="Confirmar contraseña"
            className="w-full rounded bg-gray-700 px-4 py-2 text-white placeholder-gray-400 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
          />
        </div>

        {/* Botón */}
        <button className="w-full rounded bg-blue-600 py-2 font-semibold hover:bg-blue-700">
          Cambiar Contraseña
        </button>
      </div>
    </div>
  );
}
