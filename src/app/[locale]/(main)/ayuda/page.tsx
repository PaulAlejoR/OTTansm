'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  HelpCircle,
  BookOpen,
  MessageCircle,
  Phone,
  Mail,
  FileText,
  PlayCircle,
  Smartphone,
  CreditCard,
  User,
  Shield,
  Settings,
} from 'lucide-react';

interface FAQItem {
  id: number;
  pregunta: string;
  respuesta: string;
  categoria: 'cuenta' | 'reproduccion' | 'pagos' | 'tecnico' | 'contenido';
}

interface GuiaRapida {
  id: number;
  titulo: string;
  descripcion: string;
  icono: any;
  enlace: string;
}

export default function AyudaPage() {
  const [categoriaActiva, setCategoriaActiva] = useState<string>('todas');
  const [busqueda, setBusqueda] = useState('');
  const [preguntaAbierta, setPreguntaAbierta] = useState<number | null>(null);

  const categorias = [
    { id: 'todas', nombre: 'Todas', icono: HelpCircle },
    { id: 'cuenta', nombre: 'Cuenta', icono: User },
    { id: 'reproduccion', nombre: 'Reproducción', icono: PlayCircle },
    { id: 'pagos', nombre: 'Pagos', icono: CreditCard },
    { id: 'tecnico', nombre: 'Técnico', icono: Settings },
    { id: 'contenido', nombre: 'Contenido', icono: BookOpen },
  ];

  const faqItems: FAQItem[] = [
    {
      id: 1,
      categoria: 'cuenta',
      pregunta: '¿Cómo puedo crear una cuenta?',
      respuesta:
        'Para crear una cuenta, haz clic en "Registrarse" en la página principal. Necesitarás proporcionar tu correo electrónico, crear una contraseña segura y aceptar nuestros términos de servicio. Recibirás un correo de confirmación para verificar tu cuenta.',
    },
    {
      id: 2,
      categoria: 'cuenta',
      pregunta: '¿Cómo restablezco mi contraseña?',
      respuesta:
        'En la página de inicio de sesión, haz clic en "¿Olvidaste tu contraseña?". Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña. El enlace es válido por 24 horas por seguridad.',
    },
    {
      id: 3,
      categoria: 'cuenta',
      pregunta: '¿Puedo cambiar mi dirección de correo electrónico?',
      respuesta:
        'Sí, ve a Perfil > Configuración > Cuenta. Allí podrás actualizar tu correo electrónico. Por seguridad, te pediremos que confirmes tu contraseña actual y verificaremos el nuevo correo.',
    },
    {
      id: 4,
      categoria: 'reproduccion',
      pregunta: '¿Por qué el video no se reproduce?',
      respuesta:
        'Si tienes problemas de reproducción, verifica: 1) Tu conexión a internet (recomendamos mínimo 5 Mbps), 2) Actualiza tu navegador, 3) Limpia la caché y cookies, 4) Desactiva extensiones del navegador, 5) Prueba en modo incógnito. Si el problema persiste, contacta con soporte.',
    },
    {
      id: 5,
      categoria: 'reproduccion',
      pregunta: '¿Cómo cambio la calidad del video?',
      respuesta:
        'Durante la reproducción, haz clic en el ícono de configuración (engranaje) en el reproductor. Selecciona "Calidad" y elige entre Auto, 4K, 1080p, 720p o 480p. La calidad automática ajusta según tu conexión.',
    },
    {
      id: 6,
      categoria: 'reproduccion',
      pregunta: '¿Puedo descargar contenido para ver sin conexión?',
      respuesta:
        'Sí, con la suscripción Premium puedes descargar contenido en la app móvil. Busca el ícono de descarga junto al título. El contenido descargado estará disponible por 30 días y 48 horas después de iniciar la reproducción.',
    },
    {
      id: 7,
      categoria: 'pagos',
      pregunta: '¿Qué métodos de pago aceptan?',
      respuesta:
        'Aceptamos tarjetas de crédito y débito (Visa, Mastercard, American Express), PayPal, transferencias bancarias y algunas tarjetas regalo. Los métodos disponibles pueden variar según tu región.',
    },
    {
      id: 8,
      categoria: 'pagos',
      pregunta: '¿Cuándo se cobra mi suscripción?',
      respuesta:
        'Tu suscripción se cobra el mismo día de cada mes en que te suscribiste. Por ejemplo, si te suscribiste el 15 de enero, se cobrará el 15 de cada mes. Recibirás un correo 3 días antes de cada cargo.',
    },
    {
      id: 9,
      categoria: 'pagos',
      pregunta: '¿Cómo cancelo mi suscripción?',
      respuesta:
        'Ve a Perfil > Configuración > Suscripción y haz clic en "Cancelar suscripción". Tendrás acceso hasta el final de tu período de facturación actual. No hay cargos por cancelación y puedes reactivarla cuando quieras.',
    },
    {
      id: 10,
      categoria: 'pagos',
      pregunta: '¿Ofrecen reembolsos?',
      respuesta:
        'Ofrecemos reembolso completo si cancelas dentro de los primeros 7 días de tu primera suscripción. Para otros casos, contacta con soporte y evaluaremos tu situación individualmente.',
    },
    {
      id: 11,
      categoria: 'tecnico',
      pregunta: '¿Qué dispositivos son compatibles?',
      respuesta:
        'Somos compatibles con: navegadores web (Chrome, Firefox, Safari, Edge), Smart TVs (Samsung, LG, Sony), dispositivos de streaming (Roku, Fire TV, Chromecast, Apple TV), consolas (PlayStation, Xbox), iOS (iPhone/iPad) y Android (teléfonos/tablets).',
    },
    {
      id: 12,
      categoria: 'tecnico',
      pregunta: '¿Cuántos dispositivos puedo usar simultáneamente?',
      respuesta:
        'Depende de tu plan: Plan Básico (1 dispositivo), Plan Estándar (2 dispositivos), Plan Premium (4 dispositivos), Plan Familiar (6 dispositivos). Puedes conectar todos los dispositivos que quieras, pero solo reproducir en el número permitido.',
    },
    {
      id: 13,
      categoria: 'tecnico',
      pregunta: '¿Cómo mejoro la calidad de streaming?',
      respuesta:
        'Recomendaciones: 1) Usa conexión por cable ethernet en lugar de WiFi, 2) Cierra otras aplicaciones que usen internet, 3) Acerca tu router o mejora tu plan de internet, 4) Reinicia tu router, 5) Actualiza la app o navegador, 6) Verifica que no haya descargas activas.',
    },
    {
      id: 14,
      categoria: 'contenido',
      pregunta: '¿Con qué frecuencia agregan contenido nuevo?',
      respuesta:
        'Agregamos contenido nuevo cada semana. Los estrenos originales se lanzan generalmente los viernes. Puedes ver próximos estrenos en la sección "Próximamente" y activar notificaciones para tus títulos favoritos.',
    },
    {
      id: 15,
      categoria: 'contenido',
      pregunta: '¿Por qué desapareció un título que estaba viendo?',
      respuesta:
        'Algunos títulos tienen licencias temporales. Cuando una licencia expira, el contenido se retira de la plataforma. Te notificamos con 30 días de anticipación sobre títulos que dejarán de estar disponibles en la sección "Último mes".',
    },
    {
      id: 16,
      categoria: 'contenido',
      pregunta: '¿Cómo solicito contenido específico?',
      respuesta:
        'Puedes solicitar contenido en Ayuda > Contacto > "Sugerir contenido". Evaluamos todas las solicitudes, aunque no podemos garantizar que todo el contenido solicitado se agregue debido a limitaciones de licencias.',
    },
  ];

  const guiasRapidas: GuiaRapida[] = [
    {
      id: 1,
      titulo: 'Primeros Pasos',
      descripcion: 'Configura tu cuenta y personaliza tu experiencia',
      icono: User,
      enlace: '/ayuda/guias/primeros-pasos',
    },
    {
      id: 2,
      titulo: 'Guía de Reproducción',
      descripcion: 'Aprende a usar el reproductor y sus funciones',
      icono: PlayCircle,
      enlace: '/ayuda/guias/reproduccion',
    },
    {
      id: 3,
      titulo: 'Dispositivos Móviles',
      descripcion: 'Instala y usa la app en tu teléfono o tablet',
      icono: Smartphone,
      enlace: '/ayuda/guias/dispositivos-moviles',
    },
    {
      id: 4,
      titulo: 'Gestión de Pagos',
      descripcion: 'Administra tu suscripción y métodos de pago',
      icono: CreditCard,
      enlace: '/ayuda/guias/pagos',
    },
    {
      id: 5,
      titulo: 'Seguridad',
      descripcion: 'Protege tu cuenta y datos personales',
      icono: Shield,
      enlace: '/ayuda/guias/seguridad',
    },
    {
      id: 6,
      titulo: 'Documentación API',
      descripcion: 'Para desarrolladores que integran con nuestra plataforma',
      icono: FileText,
      enlace: '/ayuda/api',
    },
  ];

  const faqsFiltradas = faqItems.filter((faq) => {
    const coincideCategoria =
      categoriaActiva === 'todas' || faq.categoria === categoriaActiva;
    const coincideBusqueda =
      busqueda === '' ||
      faq.pregunta.toLowerCase().includes(busqueda.toLowerCase()) ||
      faq.respuesta.toLowerCase().includes(busqueda.toLowerCase());
    return coincideCategoria && coincideBusqueda;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-900/20 via-blue-900/20 to-purple-900/20">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <HelpCircle className="h-16 w-16 mx-auto text-purple-500 mb-4" />
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Centro de Ayuda
            </h1>
            <p className="text-xl text-zinc-400 mb-8 max-w-2xl mx-auto">
              Encuentra respuestas rápidas a tus preguntas o contacta con
              nuestro equipo de soporte
            </p>

            {/* Barra de búsqueda */}
            <div className="max-w-2xl mx-auto">
              <input
                type="text"
                placeholder="Buscar en ayuda..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="w-full px-6 py-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Guías Rápidas */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8">Guías Rápidas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guiasRapidas.map((guia) => (
              <Link
                key={guia.id}
                href={guia.enlace}
                className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:bg-zinc-900 hover:border-purple-500/50 transition-all duration-300"
              >
                <guia.icono className="h-10 w-10 text-purple-500 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {guia.titulo}
                </h3>
                <p className="text-zinc-400">{guia.descripcion}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Preguntas Frecuentes */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8">
            Preguntas Frecuentes
          </h2>

          {/* Filtros por categoría */}
          <div className="flex flex-wrap gap-3 mb-8">
            {categorias.map((categoria) => (
              <button
                key={categoria.id}
                onClick={() => setCategoriaActiva(categoria.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                  categoriaActiva === categoria.id
                    ? 'bg-purple-600 text-white'
                    : 'bg-zinc-900/50 text-zinc-400 hover:bg-zinc-800 hover:text-white'
                }`}
              >
                <categoria.icono className="h-5 w-5" />
                {categoria.nombre}
              </button>
            ))}
          </div>

          {/* Lista de FAQs */}
          <div className="space-y-4">
            {faqsFiltradas.length === 0 ? (
              <div className="text-center py-12 bg-zinc-900/30 rounded-2xl border border-zinc-800">
                <HelpCircle className="h-12 w-12 mx-auto text-zinc-600 mb-4" />
                <p className="text-zinc-400">
                  No se encontraron preguntas que coincidan con tu búsqueda
                </p>
              </div>
            ) : (
              faqsFiltradas.map((faq) => (
                <div
                  key={faq.id}
                  className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-colors"
                >
                  <button
                    onClick={() =>
                      setPreguntaAbierta(
                        preguntaAbierta === faq.id ? null : faq.id
                      )
                    }
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-zinc-900/80 transition-colors"
                  >
                    <span className="text-white font-medium pr-4">
                      {faq.pregunta}
                    </span>
                    <svg
                      className={`h-5 w-5 text-zinc-400 transition-transform flex-shrink-0 ${
                        preguntaAbierta === faq.id ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {preguntaAbierta === faq.id && (
                    <div className="px-6 py-4 bg-zinc-950/50 border-t border-zinc-800">
                      <p className="text-zinc-300 leading-relaxed">
                        {faq.respuesta}
                      </p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </section>

        {/* Contacto */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8">
            ¿Necesitas más ayuda?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Chat en vivo */}
            <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 border border-purple-500/30 rounded-2xl p-8">
              <MessageCircle className="h-12 w-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-3">
                Chat en Vivo
              </h3>
              <p className="text-zinc-300 mb-6">
                Disponible 24/7 para ayudarte con cualquier pregunta
              </p>
              <button className="w-full px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-medium transition-colors">
                Iniciar Chat
              </button>
            </div>

            {/* Correo electrónico */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-colors">
              <Mail className="h-12 w-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-3">
                Correo Electrónico
              </h3>
              <p className="text-zinc-300 mb-6">
                Respuesta en menos de 24 horas laborables
              </p>
              <a
                href="mailto:soporte@anesma.com"
                className="block w-full px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl font-medium text-center transition-colors"
              >
                soporte@anesma.com
              </a>
            </div>

            {/* Teléfono */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 hover:border-zinc-700 transition-colors">
              <Phone className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-3">
                Teléfono
              </h3>
              <p className="text-zinc-300 mb-6">
                Lunes a Viernes: 9:00 - 21:00
                <br />
                Sábados y Domingos: 10:00 - 18:00
              </p>
              <a
                href="tel:+34900123456"
                className="block w-full px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl font-medium text-center transition-colors"
              >
                +34 900 123 456
              </a>
            </div>
          </div>
        </section>

        {/* Enlaces útiles */}
        <section>
          <h2 className="text-3xl font-bold text-white mb-8">
            Enlaces Útiles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/terminos"
              className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl hover:bg-zinc-900 hover:border-zinc-700 transition-colors text-zinc-300 hover:text-white"
            >
              Términos de Servicio
            </Link>
            <Link
              href="/privacidad"
              className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl hover:bg-zinc-900 hover:border-zinc-700 transition-colors text-zinc-300 hover:text-white"
            >
              Política de Privacidad
            </Link>
            <Link
              href="/cookies"
              className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl hover:bg-zinc-900 hover:border-zinc-700 transition-colors text-zinc-300 hover:text-white"
            >
              Política de Cookies
            </Link>
            <Link
              href="/accesibilidad"
              className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl hover:bg-zinc-900 hover:border-zinc-700 transition-colors text-zinc-300 hover:text-white"
            >
              Accesibilidad
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
