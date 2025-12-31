'use client';
import Link from 'next/link';
import { FiExternalLink, FiChevronRight } from 'react-icons/fi';

export default function TermsCondition() {
  const items = [
    {
      title: 'Política de Privacidad',
      href: '/',
      external: true,
    },
    {
      title: 'Términos de Uso',
      href: '/',
      external: true,
    },
    {
      title: 'Gestionar cookies',
      href: '/',
      chevron: true,
    },
    {
      title: 'Accesibilidad',
      href: '/',
      external: true,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col items-center bg-[#0f0f0f] px-4 pt-20 text-white">
      <h1 className="mb-10 text-center text-4xl font-bold">Privacidad y Términos</h1>

      <div className="w-full max-w-3xl divide-y divide-gray-700 overflow-hidden rounded-xl bg-[#1a1a1a] shadow-lg">
        {items.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className="flex items-center justify-between px-6 py-6 transition-colors hover:bg-[#222]"
          >
            <span className="text-lg font-medium">{item.title}</span>

            {item.external && <FiExternalLink size={22} />}
            {item.chevron && <FiChevronRight size={22} />}
          </Link>
        ))}
      </div>

      <p className="mt-6 text-sm text-gray-400">Device ID: 9761a1ee-f6b0-46a3-85a2-2d1d05536c14</p>
    </div>
  );
}
