/* Los componentes que usan hooks deben tener, este archivo se puede poner en una carpeta components */
'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

import { GiHamburgerMenu } from 'react-icons/gi';
import { IoMdClose } from 'react-icons/io';
import { FaRegBookmark } from 'react-icons/fa';
import { AiOutlineSearch } from 'react-icons/ai';
import { CgProfile } from 'react-icons/cg';

const iconos = [
  {
    id: 1,
    src: '/icons_navbar/menu.svg',
    alt: 'Menu Icon',
    height: 32,
    width: 32,
  },
  {
    id: 2,
    src: '/icons_navbar/crossIconCancel.svg',
    alt: 'Close Icon',
    height: 32,
    width: 32,
  },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <nav className="bg-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <div className="shrink-0">
                <Link href="/">Logo</Link>
              </div>
            </div>
          </div>

          <div className="hidden items-center justify-between md:flex">
            <div className="item-center ml-4 flex space-x-4">
              <Link href="/" className="rounded-lg p-2 text-white hover:bg-white hover:text-black">
                Inicio
              </Link>

              <Link href="/" className="rounded-lg p-2 text-white hover:bg-white hover:text-black">
                Películas
              </Link>

              <Link href="/" className="rounded-lg p-2 text-white hover:bg-white hover:text-black">
                Series
              </Link>

              <Link href="/" className="rounded-lg p-2 text-white hover:bg-white hover:text-black">
                Deportes
              </Link>

              <Link href="/" className="rounded-lg p-2 text-white hover:bg-white hover:text-black">
                TV en directo
              </Link>

              <div className="ml-auto flex items-center space-x-4">
                <Link
                  href="/"
                  className="rounded-lg p-2 text-white hover:bg-white hover:text-black"
                >
                  <AiOutlineSearch size={20} />
                </Link>

                <Link
                  href="/"
                  className="rounded-lg p-2 text-white hover:bg-white hover:text-black"
                >
                  <FaRegBookmark size={20} />
                </Link>

                <Link
                  href="/"
                  className="rounded-lg p-2 text-white hover:bg-white hover:text-black"
                >
                  <CgProfile size={20} />
                </Link>
              </div>
            </div>
          </div>

          <div className="flex items-center md:hidden">
            <button onClick={toggleNavbar}>
              {isOpen ? (
                <Image
                  src={iconos[1].src}
                  alt={iconos[1].alt}
                  height={iconos[1].height}
                  width={iconos[1].width}
                />
              ) : (
                <Image
                  src={iconos[0].src}
                  alt={iconos[0].alt}
                  height={iconos[0].height}
                  width={iconos[0].width}
                />
              )}
            </button>

            {/* Estructura a probar con imagenes locales SVG porque no me deja cargarlas aunque esten en public                            
                            
                                {isOpen ? (
                                    <GiHamburgerMenu size={32} color="white" />
                                ) : (
                                    <IoMdClose size={32} color="white" />
                                )}

                            */}
          </div>
        </div>

        <nav>
          {isOpen && (
            <div className="mt-2 flex flex-col space-y-2 md:hidden">
              <Link href="/" className="nav-item block">
                Inicio
              </Link>

              <Link href="/" className="nav-item block">
                Películas
              </Link>

              <Link href="/" className="nav-item block">
                Series
              </Link>

              <Link href="/" className="nav-item block">
                Deportes
              </Link>

              <Link href="/" className="nav-item block">
                TV en directo
              </Link>

              <Link href="/" className="nav-item block">
                Mi contenido - Espacio: lista, contenido comprado o alquilado, etc.
              </Link>
            </div>
          )}
        </nav>
      </nav>
    </div>
  );
};

export default Navbar;
