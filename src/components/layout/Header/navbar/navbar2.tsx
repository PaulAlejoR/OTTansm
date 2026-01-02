'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { GiHamburgerMenu } from 'react-icons/gi';
import { IoMdClose } from 'react-icons/io';
import { FaRegBookmark } from 'react-icons/fa';
import { AiOutlineSearch } from 'react-icons/ai';
import { CgProfile } from 'react-icons/cg';
import { FaChevronDown } from 'react-icons/fa';

const categorias = [
  'noticias',
  'deportes',
  'entretenimiento',
  'novelas',
  'series',
  'peliculas',
  'programas',
  'infantil',
  'documentales',
  'especiales',
  'variedades',
  'cultura',
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="relative z-50 bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Contenedor Principal: Usa justify-between para empujar cosas a los extremos */}
        <div className="flex h-16 items-center justify-between">
          {/* --- IZQUIERDA: Botón Menú (Móvil) y Logo --- */}
          <div className="flex items-center gap-4">
            {/* Botón Hamburguesa: Visible solo en móvil (md:hidden) */}
            <div className="md:hidden">
              <button onClick={toggleNavbar} className="text-white focus:outline-none">
                {isOpen ? <IoMdClose size={28} /> : <GiHamburgerMenu size={28} />}
              </button>
            </div>

            {/* Logo: Siempre visible */}
            <div className="shrink-0 text-xl font-bold">
              <Link href="/">
                <Image src="/icons_navbar/anesma-logo.jpg" alt="Logo" width={65} height={65} />
              </Link>
            </div>

            {/* --- CENTRO: Enlaces de Navegación (Desktop) --- */}
            {/* Hidden en móvil, Flex en desktop (md:flex) */}
            <div className="ml-8 hidden space-x-4 md:flex">
              <Link href="/" className="rounded-lg p-2 transition hover:bg-white hover:text-black">
                Inicio
              </Link>
              <Link href="/" className="rounded-lg p-2 transition hover:bg-white hover:text-black">
                Películas
              </Link>
              <Link href="/" className="rounded-lg p-2 transition hover:bg-white hover:text-black">
                Series
              </Link>
              <Link href="/" className="rounded-lg p-2 transition hover:bg-white hover:text-black">
                Deportes
              </Link>
              <Link href="/" className="rounded-lg p-2 transition hover:bg-white hover:text-black">
                En vivo
              </Link>

              {/* Dropdown Categorías */}
              <div className="relative">
                <button
                  className="rounded-lg p-2 transition hover:bg-white hover:text-black"
                  onClick={() => setIsOpen(!isOpen)}
                >
                  Categorias <FaChevronDown className="ml-1 inline-block" />
                </button>

                {isOpen && (
                  <div className="absolute mt-2 w-48 rounded bg-gray-800 shadow-lg">
                    {categorias.map((cat) => (
                      <Link
                        key={cat}
                        href={`/categorias/${cat}`}
                        className="block px-4 py-2 hover:bg-gray-700"
                        onClick={() => setIsOpen(false)}
                      >
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* --- DERECHA: Iconos --- */}
          {/* Este div SIEMPRE es visible (flex), no tiene 'hidden' */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* 1. Lupa: Siempre visible */}
            <Link href="/" className="rounded-full p-2 transition hover:bg-white hover:text-black">
              <AiOutlineSearch size={24} />
            </Link>

            {/* 2. Lista/Bookmark: EL TRUCO ESTÁ AQUÍ */}
            {/* 'hidden': Oculto en móviles extra pequeños */}
            {/* 'sm:block' o 'md:block': Aparece cuando la pantalla crece */}
            <Link
              href="/"
              className="hidden rounded-full p-2 transition hover:bg-white hover:text-black sm:block"
            >
              <FaRegBookmark size={20} />
            </Link>

            {/* 3. Perfil: Siempre visible */}
            <Link
              href="/login"
              className="rounded-full p-2 transition hover:bg-white hover:text-black"
            >
              <CgProfile size={24} />
            </Link>
          </div>
        </div>
      </div>

      {/* --- MENÚ DESPLEGABLE MÓVIL --- */}
      {/* Solo se muestra si isOpen es true */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full space-y-1 border-t border-zinc-700 bg-zinc-900 px-2 pt-2 pb-3 sm:px-3 md:hidden">
          <Link
            href="/"
            className="block rounded-md px-3 py-2 text-base font-medium hover:bg-zinc-700"
          >
            Inicio
          </Link>
          <Link
            href="/"
            className="block rounded-md px-3 py-2 text-base font-medium hover:bg-zinc-700"
          >
            Películas
          </Link>
          <Link
            href="/"
            className="block rounded-md px-3 py-2 text-base font-medium hover:bg-zinc-700"
          >
            Series
          </Link>
          <Link
            href="/"
            className="block rounded-md px-3 py-2 text-base font-medium hover:bg-zinc-700"
          >
            Deportes
          </Link>
          <Link
            href="/"
            className="block rounded-md px-3 py-2 text-base font-medium hover:bg-zinc-700"
          >
            En vivo
          </Link>

          {/* Menu de acordeon para las categorías */}
          <div className="relative">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex w-full items-center justify-between rounded-md px-3 py-2 text-base font-medium hover:bg-zinc-700"
            >
              Categorias{' '}
              <FaChevronDown
                className={`transform transition-transform ${isMobileMenuOpen ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          {isMobileMenuOpen && (
            <div className="space-y-1 pl-6">
              {categorias.map((cat) => (
                <Link
                  key={cat}
                  href={`/categorias/${cat}`}
                  className="block px-3 py-2 text-sm text-gray-300 hover:text-white"
                  onClick={() => setIsOpen(false)}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </Link>
              ))}
            </div>
          )}

          {/* Agregamos la opción de 'Mi Lista' aquí dentro porque arriba la ocultamos en móvil */}
          <Link
            href="/"
            className="block rounded-md px-3 py-2 text-base font-medium text-blue-400 hover:bg-zinc-700"
          >
            Mi Lista (Ver todo)
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
