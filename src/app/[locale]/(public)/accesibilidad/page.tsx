'use client';

import Link from 'next/link';

export default function AccessibilityPage() {
  return (
    <div className="w-full min-h-full bg-white transition-colors duration-300 dark:bg-[#0F1419]">
      {/* Hero Header with Blue Gradient */}
      <header className="bg-gradient-to-r from-[#0066CC] to-[#004C99]">
        <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pt-20 sm:pt-24 pb-8 sm:pb-12 md:pb-16">
          <h1 className="text-center text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light tracking-wide text-white">
            Accesibilidad
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-8 sm:py-10 md:py-12">
        <article className="prose prose-lg max-w-none">
          {/* General Section */}
          <section className="mb-8 sm:mb-10">
            <h2 className="mb-3 sm:mb-4 text-base sm:text-lg font-bold text-[#111827] dark:text-[#F9FAFB]">General</h2>
            <p className="mb-3 sm:mb-4 text-sm sm:text-base leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
              Esta declaración de accesibilidad aplica a este sitio web y a la familia de sitios web
              informativos, educativos y de entretenimiento, aplicaciones, servicios y contenido
              proporcionados por ANESMA y sus subsidiarias y afiliados.
            </p>
            <p className="mb-4 text-base leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
              ANESMA está comprometida a facilitar y mejorar la accesibilidad y usabilidad de sus
              sitios web, aplicaciones, servicios y contenido. Nos esforzamos por mantener nuestros
              sitios web y aplicaciones en línea con las Pautas de Accesibilidad para el Contenido
              Web (WCAG), lo cual también pone nuestros sitios web y aplicaciones en conformidad con
              la Ley de Estadounidenses con Discapacidades de 1990 y estándares internacionales
              equivalentes.
            </p>
          </section>

          {/* Disclaimer Section */}
          <section className="mb-8 sm:mb-10">
            <h2 className="mb-3 sm:mb-4 text-base sm:text-lg font-bold text-[#111827] dark:text-[#F9FAFB]">
              Descargo de Responsabilidad
            </h2>
            <p className="mb-4 text-base leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
              Nuestros esfuerzos para mantener la accesibilidad y usabilidad son continuos. Aunque
              nos esforzamos por hacer que nuestros sitios web, aplicaciones, servicios y contenido
              sean accesibles para personas con discapacidades, es posible que algunas tecnologías
              de asistencia encuentren ciertos problemas.
            </p>
          </section>

          {/* Audio Descriptions Section */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold text-[#111827] dark:text-[#F9FAFB]">
              Audiodescripciones
            </h2>
            <p className="mb-4 text-base leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
              Los horarios de contenido de ANESMA que incluyen audiodescripciones están disponibles
              en las siguientes redes:{' '}
              <Link
                href="/channels/noticias"
                className="text-[#0066CC] hover:text-[#004C99] hover:underline dark:text-[#3385D6] dark:hover:text-[#0066CC]"
              >
                Noticias
              </Link>
              ,{' '}
              <Link
                href="/channels/entretenimiento"
                className="text-[#0066CC] hover:text-[#004C99] hover:underline dark:text-[#3385D6] dark:hover:text-[#0066CC]"
              >
                Entretenimiento
              </Link>
              ,{' '}
              <Link
                href="/channels/deportes"
                className="text-[#0066CC] hover:text-[#004C99] hover:underline dark:text-[#3385D6] dark:hover:text-[#0066CC]"
              >
                Deportes
              </Link>
              ,{' '}
              <Link
                href="/channels/cultura"
                className="text-[#0066CC] hover:text-[#004C99] hover:underline dark:text-[#3385D6] dark:hover:text-[#0066CC]"
              >
                Cultura
              </Link>
              ,{' '}
              <Link
                href="/channels/documentales"
                className="text-[#0066CC] hover:text-[#004C99] hover:underline dark:text-[#3385D6] dark:hover:text-[#0066CC]"
              >
                Documentales
              </Link>
              .
            </p>
          </section>

          {/* Subtitles Section */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold text-[#111827] dark:text-[#F9FAFB]">
              Subtítulos
            </h2>
            <p className="mb-4 text-base leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
              Todo nuestro contenido de video incluye subtítulos en español. Muchos de nuestros
              programas también están disponibles con subtítulos en inglés y otros idiomas. Los
              subtítulos descriptivos (CC) están disponibles para contenido seleccionado e incluyen
              descripciones de efectos de sonido y música.
            </p>
          </section>

          {/* Keyboard Navigation Section */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold text-[#111827] dark:text-[#F9FAFB]">
              Navegación por Teclado
            </h2>
            <p className="mb-4 text-base leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
              Nuestro sitio web y aplicaciones soportan navegación completa por teclado. Puedes usar
              las siguientes teclas para navegar:
            </p>
            <ul className="mb-4 list-disc pl-6 text-base leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
              <li>
                <strong>Tab:</strong> Navegar al siguiente elemento interactivo
              </li>
              <li>
                <strong>Shift + Tab:</strong> Navegar al elemento anterior
              </li>
              <li>
                <strong>Enter:</strong> Activar el elemento seleccionado
              </li>
              <li>
                <strong>Espacio:</strong> Reproducir/pausar video, activar botones
              </li>
              <li>
                <strong>Flechas:</strong> Navegar dentro de menús y controles de video
              </li>
              <li>
                <strong>Esc:</strong> Cerrar modales y salir de pantalla completa
              </li>
            </ul>
          </section>

          {/* Screen Readers Section */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold text-[#111827] dark:text-[#F9FAFB]">
              Lectores de Pantalla
            </h2>
            <p className="mb-4 text-base leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
              Nuestro sitio web es compatible con los principales lectores de pantalla, incluyendo:
            </p>
            <ul className="mb-4 list-disc pl-6 text-base leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
              <li>NVDA (Windows)</li>
              <li>JAWS (Windows)</li>
              <li>VoiceOver (macOS, iOS)</li>
              <li>TalkBack (Android)</li>
              <li>Narrator (Windows)</li>
            </ul>
          </section>

          {/* Feedback Section */}
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold text-[#111827] dark:text-[#F9FAFB]">
              Comentarios y Contacto
            </h2>
            <p className="mb-4 text-base leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
              Agradecemos tus comentarios sobre la accesibilidad de los sitios web y aplicaciones de
              ANESMA. Si encuentras barreras de accesibilidad o tienes sugerencias para mejorar, por
              favor contáctanos:
            </p>
            <ul className="mb-4 list-none pl-0 text-base leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
              <li className="mb-2">
                <strong>Correo electrónico:</strong>{' '}
                <a
                  href="mailto:accesibilidad@anesma.com"
                  className="text-[#0066CC] hover:text-[#004C99] hover:underline dark:text-[#3385D6] dark:hover:text-[#0066CC]"
                >
                  accesibilidad@anesma.com
                </a>
              </li>
              <li className="mb-2">
                <strong>Teléfono:</strong>{' '}
                <a
                  href="tel:+1800123456"
                  className="text-[#0066CC] hover:text-[#004C99] hover:underline dark:text-[#3385D6] dark:hover:text-[#0066CC]"
                >
                  1-800-123-456
                </a>{' '}
                (Línea de accesibilidad)
              </li>
              <li>
                <strong>Formulario web:</strong>{' '}
                <Link
                  href="/contact?topic=accessibility"
                  className="text-[#0066CC] hover:text-[#004C99] hover:underline dark:text-[#3385D6] dark:hover:text-[#0066CC]"
                >
                  Formulario de contacto de accesibilidad
                </Link>
              </li>
            </ul>
            <p className="text-base leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
              Nos esforzamos por responder a los comentarios sobre accesibilidad dentro de 2 días
              hábiles.
            </p>
          </section>

          {/* Last Updated */}
          <section className="border-t border-[#E5E7EB] pt-8 dark:border-[#374151]">
            <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF]">
              <strong>Última actualización:</strong> Diciembre 2025
            </p>
          </section>
        </article>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E5E7EB] bg-[#F9FAFB] transition-colors duration-300 dark:border-[#2D3748] dark:bg-[#1A1F26]">
        <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF]">
              © 2025 ANESMA. Todos los derechos reservados.
            </p>
            <nav className="flex gap-6">
              <Link
                href="/privacidad"
                className="text-sm text-[#0066CC] hover:text-[#004C99] hover:underline dark:text-[#3385D6] dark:hover:text-[#0066CC]"
              >
                Privacidad
              </Link>
              <Link
                href="/terminos"
                className="text-sm text-[#0066CC] hover:text-[#004C99] hover:underline dark:text-[#3385D6] dark:hover:text-[#0066CC]"
              >
                Términos
              </Link>
              <Link
                href="/contacto"
                className="text-sm text-[#0066CC] hover:text-[#004C99] hover:underline dark:text-[#3385D6] dark:hover:text-[#0066CC]"
              >
                Contacto
              </Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
