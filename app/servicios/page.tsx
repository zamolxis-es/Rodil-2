import { Metadata } from 'next';
import CTAButton from '@/components/CTAButton';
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
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-accent-50 py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
              Nuestros{' '}
              <span className="text-primary-600">Servicios</span>
            </h1>
            <p className="text-xl text-neutral-700 leading-relaxed">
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
          className={`py-20 ${serviceIndex % 2 === 0 ? 'bg-white' : 'bg-gradient-to-br from-primary-50 to-white'}`}
        >
          <div className="container-custom">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <div className="mb-4 flex justify-center">
                  {service.id === 'puertas' && <PuertasIcon className="w-20 h-20 text-primary-600" />}
                  {service.id === 'armarios' && <ArmariosIcon className="w-20 h-20 text-primary-600" />}
                  {service.id === 'tarimas' && <TarimasIcon className="w-20 h-20 text-primary-600" />}
                </div>
                <h2 className="text-4xl font-bold text-neutral-900 mb-2">
                  {service.title}
                </h2>
                <p className="text-xl text-neutral-600 mb-6">{service.subtitle}</p>
                <p className="text-lg text-neutral-700 max-w-3xl mx-auto">
                  {service.description}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="bg-white rounded-xl p-8 shadow-lg border border-neutral-100">
                    <h3 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-2">
                      <span className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm">
                        {featureIndex + 1}
                      </span>
                      {feature.title}
                    </h3>
                    <ul className="space-y-3">
                      {feature.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start gap-3">
                          <svg className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="text-neutral-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="bg-accent-50 rounded-xl p-8 border border-accent-100">
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                  Ventajas de Elegir RODIL
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {service.benefits.map((benefit, benefitIndex) => (
                    <div key={benefitIndex} className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-accent-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-neutral-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Imágenes del servicio */}
              <div className="mt-12">
                <h3 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
                  Galería de {service.title}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {service.id === 'puertas' && [
                    '/images/0-puertas/puerta-01.png',
                    '/images/0-puertas/puerta-2.png',
                    '/images/0-puertas/puerta-3.png',
                    '/images/0-puertas/puerta-4.png',
                  ].map((img, i) => (
                    <div key={i} className="relative aspect-square rounded-lg overflow-hidden shadow-lg group">
                      <img
                        src={img}
                        alt={`${service.title} ${i + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  ))}
                  {service.id === 'armarios' && [
                    '/images/2-armarios/armario-1.png',
                    '/images/2-armarios/armario-2.png',
                    '/images/2-armarios/armario-3.png',
                    '/images/1-vestidores/Dressing-1.png',
                  ].map((img, i) => (
                    <div key={i} className="relative aspect-square rounded-lg overflow-hidden shadow-lg group">
                      <img
                        src={img}
                        alt={`${service.title} ${i + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  ))}
                  {service.id === 'tarimas' && [
                    '/images/3-tarimas/tarima-1.png',
                    '/images/3-tarimas/tarima-2.png',
                    '/images/3-tarimas/tarima-3.png',
                    '/images/3-tarimas/tarima-4.png',
                  ].map((img, i) => (
                    <div key={i} className="relative aspect-square rounded-lg overflow-hidden shadow-lg group">
                      <img
                        src={img}
                        alt={`${service.title} ${i + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
                <div className="text-center mt-6">
                  <a
                    href="/galeria"
                    className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold"
                  >
                    Ver más en nuestra galería
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Nuestro Proceso de Trabajo
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Un proceso claro y transparente desde el primer contacto hasta la instalación final
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {process.map((item) => (
                <div key={item.step} className="relative">
                  <div className="bg-gradient-to-br from-primary-50 to-white rounded-xl p-6 border border-primary-100 h-full">
                    <div className="absolute -top-3 -left-3 w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      {item.step}
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-2 mt-2">
                      {item.title}
                    </h3>
                    <p className="text-neutral-600">{item.description}</p>
                  </div>
                  {item.step < process.length && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                      <svg className="w-6 h-6 text-accent-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Zone Info */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Zona de Actuación
            </h3>
            <p className="text-xl text-primary-50 mb-6">
              Trabajamos en toda la zona del Corredor del Henares
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-white/20 px-4 py-2 rounded-full">Alcalá de Henares</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">Torres de la Alameda</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">Coslada</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">San Fernando</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">Mejorada</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">Y toda la zona</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
              ¿Listo para Iniciar tu Proyecto?
            </h2>
            <p className="text-xl text-neutral-600 mb-8">
              Solicita un presupuesto gratuito sin compromiso.
              Nuestro equipo está listo para asesorarte.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton href="/contacto" variant="accent" size="lg">
                Solicitar Presupuesto
              </CTAButton>
              <a
                href="tel:641609822"
                className="inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white px-8 py-4 rounded-full font-semibold transition-colors"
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
    </>
  );
}
