'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function UsuariosPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirigir automáticamente a la lista de usuarios
    router.push('/admin/usuarios/lista');
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-purple-500 border-t-transparent mx-auto"></div>
        <p className="text-zinc-400">Redirigiendo...</p>
      </div>
    </div>
  );
}
