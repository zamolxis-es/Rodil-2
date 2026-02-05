import { Metadata } from 'next';
import { MapPinIcon, PhoneIcon, ClockIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Contacto - Puertas y Armarios Rodil',
  description: 'Contacta con Puertas y Armarios Rodil en Alcalá de Henares. Solicita presupuesto gratuito, visítanos en Pso. Val 21 o llámanos al 641 609 822.',
  keywords: ['contacto', 'presupuesto', 'teléfono', 'dirección', 'Alcalá de Henares', 'formulario'],
};

export default function ContactoPage() {
  const contactInfo = [
    {
      title: 'Dirección',
      icon: MapPinIcon,
      content: 'Pso. Val 21, 28804\nAlcalá de Henares, Madrid',
      link: 'https://maps.google.com/?q=Pso.+Val+21+28804+Alcal%C3%A1+de+Henares',
      linkText: 'Ver en Google Maps',
    },
    {
      title: 'Teléfonos',
      icon: PhoneIcon,
      content: null,
      phones: [
        { number: '641 609 822', href: 'tel:641609822' },
        { number: '918 899 903', href: 'tel:918899903' },
      ],
    },
    {
      title: 'Horario',
      icon: ClockIcon,
      content: 'Lunes a Viernes\n10:00 - 14:00\n17:00 - 20:00\n\nSábado y Domingo\nCerrado',
      link: null,
      linkText: null,
    },
  ];

  const schedule = [
    { day: 'Lunes', hours: '10:00 - 14:00 | 17:00 - 20:00' },
    { day: 'Martes', hours: '10:00 - 14:00 | 17:00 - 20:00' },
    { day: 'Miércoles', hours: '10:00 - 14:00 | 17:00 - 20:00' },
    { day: 'Jueves', hours: '10:00 - 14:00 | 17:00 - 20:00' },
    { day: 'Viernes', hours: '10:00 - 14:00 | 17:00 - 20:00' },
    { day: 'Sábado', hours: 'Cerrado' },
    { day: 'Domingo', hours: 'Cerrado' },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-accent-50 py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
              Contacta{' '}
              <span className="text-primary-600">Con Nosotros</span>
            </h1>
            <p className="text-xl text-neutral-700 leading-relaxed">
              Estamos aquí para ayudarte con tu proyecto. Contacta con nosotros para solicitar
              un presupuesto gratuito o resolver cualquier duda.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-gradient-to-br from-primary-50 to-white rounded-xl p-8 text-center border border-primary-100">
                <div className="mb-4 flex justify-center">
                  <info.icon className="w-16 h-16 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-4">{info.title}</h3>

                {info.content && (
                  <p className="text-neutral-700 whitespace-pre-line mb-4">{info.content}</p>
                )}

                {info.phones && (
                  <div className="space-y-2">
                    {info.phones.map((phone, phoneIndex) => (
                      <a
                        key={phoneIndex}
                        href={phone.href}
                        className="block text-accent-600 hover:text-accent-700 font-semibold text-lg"
                      >
                        {phone.number}
                      </a>
                    ))}
                  </div>
                )}

                {info.link && (
                  <a
                    href={info.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium mt-2"
                  >
                    {info.linkText}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                Solicita tu Presupuesto Gratis
              </h2>
              <p className="text-neutral-600 mb-6">
                Completa el formulario y nos pondremos en contacto contigo lo antes posible.
              </p>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="nombre" className="block text-sm font-medium text-neutral-700 mb-2">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      required
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label htmlFor="telefono" className="block text-sm font-medium text-neutral-700 mb-2">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      id="telefono"
                      name="telefono"
                      required
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                      placeholder="Tu teléfono"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="servicio" className="block text-sm font-medium text-neutral-700 mb-2">
                    Servicio de Interés
                  </label>
                  <select
                    id="servicio"
                    name="servicio"
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-white"
                  >
                    <option value="">Selecciona un servicio</option>
                    <option value="puertas-interior">Puertas de Interior</option>
                    <option value="puertas-exterior">Puertas de Entrada</option>
                    <option value="armarios">Armarios a Medida</option>
                    <option value="vestidores">Vestidores</option>
                    <option value="tarimas-interior">Tarimas de Interior</option>
                    <option value="tarimas-exterior">Tarimas de Exterior</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="mensaje" className="block text-sm font-medium text-neutral-700 mb-2">
                    Mensaje *
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all resize-none"
                    placeholder="Describe tu proyecto o consulta..."
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="privacidad"
                    name="privacidad"
                    required
                    className="mt-1 w-4 h-4 text-primary-600 border-neutral-300 rounded focus:ring-primary-500"
                  />
                  <label htmlFor="privacidad" className="text-sm text-neutral-600">
                    Acepto la{' '}
                    <a href="/privacidad" className="text-primary-600 hover:text-primary-700 font-medium">
                      política de privacidad
                    </a>{' '}
                    y el tratamiento de mis datos personales *
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-full font-semibold transition-all hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <span>Enviar Mensaje</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </form>
            </div>

            {/* Map and Schedule */}
            <div className="space-y-8">
              {/* Google Map */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
                <div className="p-4 border-b border-neutral-200">
                  <h3 className="text-lg font-bold text-neutral-900">Nuestra Ubicación</h3>
                </div>
                <div className="aspect-[4/3]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3034.5!2d-3.3635!3d40.4825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd4227c3e2e4f8f5%3A0x1a5b5c5d5e5f5f5!2sPaseo%20de%20la%20Victoria%2C%20Alcal%C3%A1%20de%20Henares!5e0!3m2!1s0xd4227c3e2e4f8f5%3A0x1a5b5c5d5e5f5f5!2sPaseo%20de%20la%20Victoria%2C%20Alcal%C3%A1%20de%20Henares!5e0!3m2!1ses!2ses!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                  />
                </div>
              </div>

              {/* Schedule Card */}
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h3 className="text-xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
                  <ClockIcon className="w-6 h-6 text-primary-600" />
                  Horario de Atención
                </h3>
                <div className="space-y-3">
                  {schedule.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-neutral-100 last:border-0">
                      <span className="font-medium text-neutral-900">{item.day}</span>
                      <span
                        className={`text-sm ${
                          item.hours === 'Cerrado'
                            ? 'text-red-500 font-medium'
                            : 'text-neutral-600'
                        }`}
                      >
                        {item.hours}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-primary-50 rounded-lg">
                  <p className="text-sm text-primary-800">
                    <strong>Nota:</strong> Recomendamos solicitar cita previa para recibir
                    la mejor atención personalizada.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alternative Contact Methods */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-neutral-900 mb-8">
              ¿Prefieres Contactarnos Directamente?
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <a
                href="tel:641609822"
                className="flex items-center justify-center gap-4 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white p-8 rounded-xl transition-all hover:shadow-xl"
              >
                <PhoneIcon className="w-12 h-12" />
                <div className="text-left">
                  <div className="font-bold text-xl">Llámanos</div>
                  <div className="text-primary-100">641 609 822</div>
                </div>
              </a>

              <a
                href="mailto:info@puertasrodil.es"
                className="flex items-center justify-center gap-4 bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white p-8 rounded-xl transition-all hover:shadow-xl"
              >
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <div className="text-left">
                  <div className="font-bold text-xl">Escríbenos</div>
                  <div className="text-accent-100">info@puertasrodil.es</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews CTA */}
      <section className="py-12 bg-gradient-to-r from-primary-50 to-accent-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-lg text-center">
              <div className="flex justify-center mb-4">
                <svg className="w-16 h-16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-3">
                ¿Has Trabajado con Nosotros?
              </h3>
              <p className="text-neutral-600 mb-4 text-lg">
                Tu opinión es muy importante para nosotros y ayuda a otros clientes.
              </p>
              <div className="flex items-center justify-center gap-1 mb-6">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-6 h-6 text-accent-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <span className="font-bold text-neutral-900">4.7 de 5</span>
                <span className="text-neutral-500">(30 opiniones)</span>
              </div>
              <a
                href="https://search.google.com/local/writereview?placeid=ChIJ2WvUGD9JQg0Rp1uFqeiEUmA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-accent-500 hover:bg-accent-600 text-white px-10 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-xl hover:-translate-y-1"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 18.18 3L12 17.77 7.14 22 2 14.14l5-4.87L8.91 8.26 12 2z" />
                </svg>
                Deja tu Reseña en Google
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Zone Info */}
      <section className="py-16 bg-neutral-900 text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">
              Zona de Actuación
            </h3>
            <p className="text-xl text-neutral-300 mb-6">
              Trabajamos en toda la zona del Corredor del Henares
            </p>
            <p className="text-neutral-400">
              Alcalá de Henares, Torres de la Alameda, Coslada, San Fernando, Mejorada
              y localidades colindantes. Consúltanos si estás en otra zona cercana.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
