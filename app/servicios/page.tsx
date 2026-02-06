import { Metadata } from 'next';
import Link from 'next/link';
import { PuertasIcon, ArmariosIcon, TarimasIcon, CheckIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Servicios - Puertas y Armarios Rodil',
  description: 'Descubre nuestros servicios: puertas de interior y exterior, armarios a medida y tarimas. Carpintería personalizada en Alcalá de Henares con materiales de primera calidad.',
  keywords: ['servicios', 'puertas', 'armarios', 'tarimas', 'carpintería', 'interiores', 'instalación'],
};

export default function ServiciosPage() {
  const services = [
    {
      id: 'puertas',
      title: 'Puertas',
      subtitle: 'Puertas de Interior y Exterior',
      description: 'Fabricamos e instalamos todo tipo de puertas con acabados de primera calidad y diseños que se adaptan a cualquier estilo.',
      features: [
        {
          title: 'Puertas de Interior',
          items: [
            'Puertas lacadas en diferentes colores',
            'Puertas barnizadas que resaltan la belleza natural de la madera',
            'Puertas en madera natural con vetas únicas',
            'Modelos rústicos para ambientes tradicionales',
            'Diseños modernos y minimalistas',
          ],
        },
        {
          title: 'Puertas de Entrada',
          items: [
            'Puertas de seguridad con alta resistencia',
            'Diseños decorativos que aportan personalidad',
            'Materiales resistentes a la intemperie',
            'Sistemas de cierre de alta gama',
            'Aislamiento térmico y acústico',
          ],
        },
      ],
      benefits: [
        'Personalización completa de medidas y diseños',
        'Materiales duraderos y sostenibles',
        'Instalación profesional con garantía',
        'Asesoramiento en la elección del producto ideal',
        'Amplia variedad de acabados y estilos',
      ],
    },
    {
      id: 'armarios',
      title: 'Armarios',
      subtitle: 'Armarios a Medida y Vestidores',
      description: 'Creamos armarios totalmente personalizados que aprovechan cada centímetro de tu espacio con diseños funcionales y estéticos.',
      features: [
        {
          title: 'Tipos de Armarios',
          items: [
            'Frentes abatibles clásicos o modernos',
            'Puertas correderas para ahorrar espacio',
            'Armarios empotrados a medida',
            'Vestidores completos con distribución personalizada',
            'Cubreradiadores decorativos y funcionales',
          ],
        },
        {
          title: 'Interiores Personalizados',
          items: [
            'Cajoneras de distintas medidas (16, 20, 32 cm)',
            'Compartimentos con celdillas para cinturones',
            'Pantaloneros con múltiples barras',
            'Zapateros organizadores',
            'Sistemas de apertura eléctrica',
          ],
        },
      ],
      benefits: [
        'Aprovechamiento máximo del espacio disponible',
        'Diseño adaptado a tus necesidades específicas',
        'Interiores modulares y organizados',
        'Acabados en lacado, madera natural o vanguardistas',
        'Soluciones para espacios con irregularidades',
      ],
    },
    {
      id: 'tarimas',
      title: 'Tarimas',
      subtitle: 'Suelos de Madera para Interior y Exterior',
      description: 'Instalamos tarimas resistentes y elegantes que transforman cualquier estancia con la calidez natural de la madera.',
      features: [
        {
          title: 'Tarimas de Interior',
          items: [
            'Tarima flotante resistente al agua',
            'Ideal para cocinas y baños',
            'Diferentes grosores y anchos de tabla',
            'Variedad de tonos y acabados',
            'Fácil instalación y mantenimiento',
          ],
        },
        {
          title: 'Tarimas de Exterior',
          items: [
            'Maderas tropicales de alta resistencia',
            'Perfectas para terrazas y jardines',
            'Tratamientos contra la intemperie',
            'Sistemas de instalación Durability',
            'Materiales sostenibles y certificados',
          ],
        },
      ],
      benefits: [
        'Materiales de alta calidad y durabilidad',
        'Asesoramiento en la elección del tipo de madera',
        'Instalación profesional con garantía',
        'Mantenimiento y tratamientos posteriores',
        'Soluciones para cualquier tipo de estancia',
      ],
    },
  ];

  const process = [
    {
      step: 1,
      title: 'Contacto Inicial',
      description: 'Nos contactas por teléfono, email o visitando nuestra tienda en Alcalá de Henares.',
    },
    {
      step: 2,
      title: 'Asesoramiento',
      description: 'Te asesoramos sobre las mejores opciones según tus necesidades y presupuesto.',
    },
    {
      step: 3,
      title: 'Presupuesto',
      description: 'Preparamos un presupuesto detallado y sin compromiso.',
    },
    {
      step: 4,
      title: 'Medición',
      description: 'Nuestro técnico acude a tomar medidas precisas de tu espacio.',
    },
    {
      step: 5,
      title: 'Fabricación',
      description: 'Fabricamos tu proyecto a medida en nuestro taller.',
    },
    {
      step: 6,
      title: 'Instalación',
      description: 'Instalamos con acabados profesionales y limpieza garantizada.',
    },
  ];

  return (
    <div className="bg-neutral-950 text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-neutral-900 z-0">
          <div className="absolute inset-0 opacity-10 bg-[url('/images/madera-bg-dark.png')] bg-cover bg-center mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/80 to-neutral-950"></div>
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
              Nuestros{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">Servicios</span>
            </h1>
            <p className="text-xl md:text-2xl text-neutral-300 leading-relaxed max-w-3xl mx-auto">
              Soluciones integrales de carpintería personalizada para transformar tu hogar.
              Calidad artesanal, diseño moderno y atención profesional.
            </p>
          </div>
        </div>
      </section>

      {/* Services Details */}
      {services.map((service, serviceIndex) => (
        <section
          key={service.id}
          id={service.id}
          className={`py-24 relative ${serviceIndex % 2 === 0 ? 'bg-neutral-900' : 'bg-neutral-950'}`}
        >
          {serviceIndex % 2 === 0 && (
            <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-5 pointer-events-none"></div>
          )}

          <div className="container-custom relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <div className="mb-6 flex justify-center">
                  <div className="p-4 bg-neutral-800 rounded-2xl border border-white/5 shadow-2xl">
                    {service.id === 'puertas' && <PuertasIcon className="w-16 h-16 text-primary-500" />}
                    {service.id === 'armarios' && <ArmariosIcon className="w-16 h-16 text-primary-500" />}
                    {service.id === 'tarimas' && <TarimasIcon className="w-16 h-16 text-primary-500" />}
                  </div>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  {service.title}
                </h2>
                <p className="text-xl text-primary-400 mb-6 font-medium tracking-wide uppercase text-sm">{service.subtitle}</p>
                <p className="text-lg text-neutral-400 max-w-3xl mx-auto leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-16">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="bg-neutral-800/50 backdrop-blur-sm rounded-2xl p-8 border border-white/5 hover:border-primary-500/30 transition-colors">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-4">
                      <span className="w-10 h-10 bg-primary-900/40 border border-primary-500/20 rounded-full flex items-center justify-center text-primary-400 text-sm font-bold">
                        {featureIndex + 1}
                      </span>
                      {feature.title}
                    </h3>
                    <ul className="space-y-4">
                      {feature.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start gap-3 group">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary-500 group-hover:scale-150 transition-transform"></span>
                          <span className="text-neutral-300 group-hover:text-white transition-colors">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-neutral-800 to-neutral-900 rounded-3xl p-8 md:p-12 border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/10 blur-[100px] rounded-full pointer-events-none"></div>
                <h3 className="text-2xl font-bold text-white mb-8 relative z-10">
                  Ventajas de Elegir RODIL
                </h3>
                <div className="grid md:grid-cols-2 gap-y-4 gap-x-8 relative z-10">
                  {service.benefits.map((benefit, benefitIndex) => (
                    <div key={benefitIndex} className="flex items-start gap-3">
                      <CheckIcon className="w-6 h-6 text-primary-500 flex-shrink-0 mt-0.5" />
                      <span className="text-neutral-300">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Imágenes del servicio */}
              <div className="mt-16">
                <div className="flex justify-between items-end mb-8">
                  <h3 className="text-2xl font-bold text-white">
                    Galería de {service.title}
                  </h3>
                  <Link
                    href="/galeria"
                    className="text-primary-400 hover:text-white text-sm font-medium transition-colors flex items-center gap-1"
                  >
                    Ver todo <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {service.id === 'puertas' && [
                    '/images/0-puertas/puerta-01.png',
                    '/images/0-puertas/puerta-2.png',
                    '/images/0-puertas/puerta-3.png',
                    '/images/0-puertas/puerta-4.png',
                  ].map((img, i) => (
                    <div key={i} className="relative aspect-square rounded-xl overflow-hidden shadow-lg border border-white/5 group">
                      <img
                        src={img}
                        alt={`${service.title} ${i + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                    </div>
                  ))}
                  {service.id === 'armarios' && [
                    '/images/2-armarios/armario-1.png',
                    '/images/2-armarios/armario-2.png',
                    '/images/2-armarios/armario-3.png',
                    '/images/1-vestidores/Dressing-1.png',
                  ].map((img, i) => (
                    <div key={i} className="relative aspect-square rounded-xl overflow-hidden shadow-lg border border-white/5 group">
                      <img
                        src={img}
                        alt={`${service.title} ${i + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                    </div>
                  ))}
                  {service.id === 'tarimas' && [
                    '/images/3-tarimas/tarima-1.png',
                    '/images/3-tarimas/tarima-2.png',
                    '/images/3-tarimas/tarima-3.png',
                    '/images/3-tarimas/tarima-4.png',
                  ].map((img, i) => (
                    <div key={i} className="relative aspect-square rounded-xl overflow-hidden shadow-lg border border-white/5 group">
                      <img
                        src={img}
                        alt={`${service.title} ${i + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Process Section */}
      <section className="py-24 bg-neutral-900 border-t border-neutral-800">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Nuestro Proceso de Trabajo
              </h2>
              <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
                Un proceso claro y transparente desde el primer contacto hasta la instalación final
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {process.map((item) => (
                <div key={item.step} className="relative group">
                  <div className="bg-neutral-800 rounded-2xl p-8 border border-white/5 h-full group-hover:bg-neutral-800/80 transition-colors">
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary-900/30 group-hover:scale-110 transition-transform">
                      {item.step}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4 mt-2">
                      {item.title}
                    </h3>
                    <p className="text-neutral-400 group-hover:text-neutral-300 transition-colors">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Zone Info */}
      <section className="py-20 bg-primary-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/images/noise.png')] opacity-10"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl md:text-4xl font-bold text-white mb-6">
              Zona de Actuación
            </h3>
            <p className="text-xl text-primary-100 mb-10">
              Trabajamos en toda la zona del Corredor del Henares
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm font-medium">
              <span className="bg-white/10 border border-white/20 px-6 py-3 rounded-full text-white backdrop-blur-sm">Alcalá de Henares</span>
              <span className="bg-white/10 border border-white/20 px-6 py-3 rounded-full text-white backdrop-blur-sm">Torres de la Alameda</span>
              <span className="bg-white/10 border border-white/20 px-6 py-3 rounded-full text-white backdrop-blur-sm">Coslada</span>
              <span className="bg-white/10 border border-white/20 px-6 py-3 rounded-full text-white backdrop-blur-sm">San Fernando</span>
              <span className="bg-white/10 border border-white/20 px-6 py-3 rounded-full text-white backdrop-blur-sm">Mejorada</span>
              <span className="bg-white/10 border border-white/20 px-6 py-3 rounded-full text-white backdrop-blur-sm">Y toda la zona</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-neutral-950">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              ¿Listo para Iniciar tu Proyecto?
            </h2>
            <p className="text-xl text-neutral-400 mb-10">
              Solicita un presupuesto gratuito sin compromiso.
              Nuestro equipo está listo para asesorarte.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contacto"
                className="bg-primary-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-500 hover:shadow-lg hover:shadow-primary-900/20 transition-all"
              >
                Solicitar Presupuesto
              </Link>
              <a
                href="tel:641609822"
                className="inline-flex items-center justify-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-white px-8 py-4 rounded-full font-semibold transition-colors border border-white/10"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Llamar: 641 609 822
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
