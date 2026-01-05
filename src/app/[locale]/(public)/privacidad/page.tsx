import Link from 'next/link';

export default function PrivacidadPage() {
  return (
    <div className="w-full min-h-full bg-[#0a0a0a] text-white pb-8 sm:pb-12 md:pb-16 lg:pb-20">
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pt-20 sm:pt-24">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
              Política de Privacidad
            </span>
          </h1>
          <p className="text-zinc-400 text-base sm:text-lg">
            Última actualización: 1 de enero de 2026
          </p>
        </div>

        {/* Content */}
        <div className="space-y-6 sm:space-y-8">
          {/* Introducción */}
          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 sm:p-6 md:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">1. Introducción</h2>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-3 sm:mb-4">
              En ANESMA 8.4, valoramos y respetamos tu privacidad. Esta Política de Privacidad describe
              cómo recopilamos, usamos, almacenamos y protegemos tu información personal cuando utilizas
              nuestra plataforma de streaming.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Al acceder o utilizar nuestros servicios, aceptas las prácticas descritas en esta política.
              Te recomendamos leerla detenidamente.
            </p>
          </section>

          {/* Información que Recopilamos */}
          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 sm:p-6 md:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">2. Información que Recopilamos</h2>
            
            <h3 className="text-lg sm:text-xl font-semibold text-purple-400 mb-2 sm:mb-3">2.1 Información de Cuenta</h3>
            <ul className="list-disc list-inside text-sm sm:text-base text-gray-300 space-y-1.5 sm:space-y-2 mb-3 sm:mb-4 ml-2 sm:ml-4">
              <li>Nombre completo y nombre de usuario</li>
              <li>Dirección de correo electrónico</li>
              <li>Contraseña (encriptada)</li>
              <li>Fecha de nacimiento</li>
              <li>Información de pago</li>
            </ul>

            <h3 className="text-xl font-semibold text-purple-400 mb-3">2.2 Información de Uso</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4 ml-4">
              <li>Historial de visualización y preferencias de contenido</li>
              <li>Búsquedas realizadas en la plataforma</li>
              <li>Listas de reproducción y favoritos</li>
              <li>Calificaciones y reseñas</li>
              <li>Tiempo de visualización y patrones de uso</li>
            </ul>

            <h3 className="text-xl font-semibold text-purple-400 mb-3">2.3 Información Técnica</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
              <li>Dirección IP y ubicación aproximada</li>
              <li>Tipo de dispositivo y navegador</li>
              <li>Sistema operativo</li>
              <li>Cookies y tecnologías similares</li>
              <li>Datos de rendimiento y errores</li>
            </ul>
          </section>

          {/* Cómo Usamos la Información */}
          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">3. Cómo Usamos tu Información</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-3 ml-4">
              <li>
                <strong className="text-white">Prestación del Servicio:</strong> Para proporcionar, mantener
                y mejorar nuestros servicios de streaming
              </li>
              <li>
                <strong className="text-white">Personalización:</strong> Para recomendar contenido basado
                en tus preferencias y hábitos de visualización
              </li>
              <li>
                <strong className="text-white">Comunicación:</strong> Para enviarte notificaciones,
                actualizaciones y ofertas especiales
              </li>
              <li>
                <strong className="text-white">Facturación:</strong> Para procesar pagos y gestionar
                suscripciones
              </li>
              <li>
                <strong className="text-white">Seguridad:</strong> Para detectar y prevenir fraudes,
                abusos y actividades ilegales
              </li>
              <li>
                <strong className="text-white">Análisis:</strong> Para entender cómo se utiliza nuestra
                plataforma y mejorar la experiencia del usuario
              </li>
            </ul>
          </section>

          {/* Compartir Información */}
          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">4. Compartir tu Información</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              No vendemos tu información personal a terceros. Solo compartimos información en los
              siguientes casos:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
              <li>Con proveedores de servicios que nos ayudan a operar la plataforma</li>
              <li>Para cumplir con obligaciones legales o proteger nuestros derechos</li>
              <li>En caso de fusión, adquisición o venta de activos</li>
              <li>Con tu consentimiento explícito</li>
            </ul>
          </section>

          {/* Cookies */}
          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">5. Cookies y Tecnologías Similares</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Utilizamos cookies y tecnologías similares para:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
              <li>Mantener tu sesión activa</li>
              <li>Recordar tus preferencias</li>
              <li>Analizar el uso de la plataforma</li>
              <li>Personalizar tu experiencia</li>
              <li>Mostrar contenido relevante</li>
            </ul>
            <p className="text-gray-300 leading-relaxed">
              Puedes controlar las cookies desde la configuración de tu navegador, aunque esto puede
              afectar algunas funcionalidades de la plataforma.
            </p>
          </section>

          {/* Seguridad */}
          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">6. Seguridad de la Información</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Implementamos medidas de seguridad técnicas, administrativas y físicas para proteger tu
              información personal:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
              <li>Encriptación de datos en tránsito y en reposo</li>
              <li>Autenticación de dos factores disponible</li>
              <li>Auditorías de seguridad regulares</li>
              <li>Acceso restringido a información personal</li>
              <li>Monitoreo continuo de actividades sospechosas</li>
            </ul>
          </section>

          {/* Tus Derechos */}
          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">7. Tus Derechos</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Tienes los siguientes derechos sobre tu información personal:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
              <li><strong className="text-white">Acceso:</strong> Solicitar una copia de tu información</li>
              <li><strong className="text-white">Rectificación:</strong> Corregir información inexacta</li>
              <li><strong className="text-white">Eliminación:</strong> Solicitar la eliminación de tus datos</li>
              <li><strong className="text-white">Portabilidad:</strong> Recibir tus datos en formato estructurado</li>
              <li><strong className="text-white">Oposición:</strong> Oponerte a ciertos procesamientos</li>
              <li><strong className="text-white">Limitación:</strong> Solicitar la limitación del procesamiento</li>
            </ul>
            <p className="text-gray-300 leading-relaxed mt-4">
              Para ejercer estos derechos, contacta con nosotros en{' '}
              <a href="mailto:privacidad@anesma.com" className="text-purple-400 hover:text-purple-300 underline">
                privacidad@anesma.com
              </a>
            </p>
          </section>

          {/* Retención de Datos */}
          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">8. Retención de Datos</h2>
            <p className="text-gray-300 leading-relaxed">
              Conservamos tu información personal durante el tiempo que sea necesario para proporcionar
              nuestros servicios y cumplir con nuestras obligaciones legales. Después de cancelar tu cuenta,
              conservaremos cierta información según lo requiera la ley o para fines legítimos de negocio.
            </p>
          </section>

          {/* Menores de Edad */}
          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">9. Protección de Menores</h2>
            <p className="text-gray-300 leading-relaxed">
              Nuestros servicios están destinados a usuarios mayores de 18 años. Los perfiles infantiles
              requieren supervisión parental. No recopilamos intencionalmente información personal de
              menores de 13 años sin el consentimiento de los padres.
            </p>
          </section>

          {/* Transferencias Internacionales */}
          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">10. Transferencias Internacionales</h2>
            <p className="text-gray-300 leading-relaxed">
              Tu información puede ser transferida y procesada en países distintos al tuyo. Aseguramos
              que estas transferencias cumplan con las leyes de protección de datos aplicables y que
              tus datos estén protegidos adecuadamente.
            </p>
          </section>

          {/* Cambios a la Política */}
          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">11. Cambios a esta Política</h2>
            <p className="text-gray-300 leading-relaxed">
              Podemos actualizar esta Política de Privacidad ocasionalmente. Te notificaremos de cambios
              significativos por correo electrónico o mediante un aviso destacado en la plataforma. La
              fecha de Última actualización al inicio del documento indica cuándo se realizó la última
              modificación.
            </p>
          </section>

          {/* Contacto */}
          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">12. Contacto</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Si tienes preguntas o inquietudes sobre esta Política de Privacidad, puedes contactarnos en:
            </p>
            <div className="bg-zinc-800/50 rounded-xl p-6 space-y-2">
              <p className="text-gray-300">
                <strong className="text-white">Email:</strong>{' '}
                <a href="mailto:privacidad@anesma.com" className="text-purple-400 hover:text-purple-300">
                  privacidad@anesma.com
                </a>
              </p>
              <p className="text-gray-300">
                <strong className="text-white">Dirección:</strong> Calle Principal 123, Madrid, España
              </p>
              <p className="text-gray-300">
                <strong className="text-white">Teléfono:</strong> +34 900 123 456
              </p>
            </div>
          </section>
        </div>

        {/* Back Button */}
        <div className="mt-8 sm:mt-10 md:mt-12 text-center">
          <Link
            href="/"
            className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-purple-500/50"
          >
            Volver al Inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
