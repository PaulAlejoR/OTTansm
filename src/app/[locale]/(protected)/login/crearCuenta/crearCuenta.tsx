'use client';
import { useRouter } from 'next/navigation';
import { FaGoogle, FaFacebook } from 'react-icons/fa';

export default function CrearCuentaPage() {
  const router = useRouter();

  const handleSubmit = () => {
    // Aquí iría la lógica de Firebase para crear cuenta
    router.push('/verificacion');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 text-white">
      <div className="w-full max-w-md space-y-6 rounded-lg bg-gray-800 p-8 shadow-lg">
        <h2 className="text-center text-2xl font-bold">Crear Cuenta</h2>

        <input
          type="text"
          placeholder="Nombre"
          className="w-full rounded bg-gray-700 px-4 py-2 text-white placeholder-gray-400 focus:outline-none"
        />
        <input
          type="text"
          placeholder="Apellido"
          className="w-full rounded bg-gray-700 px-4 py-2 text-white placeholder-gray-400 focus:outline-none"
        />
        <input
          type="email"
          placeholder="Correo electrónico"
          className="w-full rounded bg-gray-700 px-4 py-2 text-white placeholder-gray-400 focus:outline-none"
        />
        <input
          type="tel"
          placeholder="Teléfono (opcional)"
          className="w-full rounded bg-gray-700 px-4 py-2 text-white placeholder-gray-400 focus:outline-none"
        />

        <button
          onClick={handleSubmit}
          className="w-full rounded bg-blue-600 py-2 font-semibold hover:bg-blue-700"
        >
          Continuar
        </button>

        <div className="flex justify-center gap-4">
          <button className="flex items-center gap-2 rounded bg-white px-4 py-2 text-black">
            <FaGoogle /> Google
          </button>
          <button className="flex items-center gap-2 rounded bg-blue-800 px-4 py-2 text-white">
            <FaFacebook /> Facebook
          </button>
        </div>

        <div className="text-center text-sm text-gray-400">
          ¿Ya tienes una cuenta?{' '}
          <span
            className="cursor-pointer text-blue-400 hover:underline"
            onClick={() => router.push('/login')}
          >
            Inicia Sesión
          </span>
        </div>
      </div>
    </div>
  );
}
