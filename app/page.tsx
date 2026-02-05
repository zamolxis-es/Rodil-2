import Link from 'next/link';
import CTAButton from '@/components/CTAButton';
import { PuertasIcon, ArmariosIcon, TarimasIcon } from '@/components/Icons';
import ReviewsSection from '@/components/ReviewsSection';
import HeroSection from '@/components/HeroSection';

export default function HomePage() {
  const services = [
    {
      title: 'Puertas',
      description: 'Fabricamos e instalamos todo tipo de puertas de interior y exterior: lacadas, barnizadas, en madera natural o estilo rústico.',
      href: '/servicios#puertas',
    },
    {
      title: 'Armarios',
      description: 'Creamos armarios totalmente a medida con frentes abatibles o correderas, vestidores e interiores personalizados.',
      href: '/servicios#armarios',
    },
    {
      title: 'Tarimas',
      description: 'Instalamos tarimas resistentes y elegantes para interiores y exteriores, adaptadas a cada estancia de tu hogar.',
      href: '/servicios#tarimas',
    },
  ];

  const benefits = [
    {
      title: 'Materiales de Primera Calidad',
      description: 'Utilizamos solo los mejores materiales para garantizar la durabilidad y el acabado perfecto de cada proyecto.',
    },
    {
      title: 'Diseño Personalizado',
      description: 'Cada proyecto es único. Diseñamos soluciones que se adaptan perfectamente a tu espacio y estilo.',
    },
    {
      title: 'Instalación Profesional',
      description: 'Nuestro equipo de expertos garantiza una instalación impecable con acabados profesionales.',
    },
    {
      title: 'Atención Personalizada',
      description: 'Te acompañamos en todo el proceso, desde el diseño hasta la instalación, con un trato cercano y profesional.',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Nuestros Servicios
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Soluciones integrales de carpintería para renovar tu hogar con calidad y diseño
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/servicios#puertas" className="group bg-white border border-neutral-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <PuertasIcon className="w-16 h-16 text-primary-600 mb-4" />
              <h3 className="text-2xl font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
                Puertas
              </h3>
              <p className="text-neutral-600 mb-4">Fabricamos e instalamos todo tipo de puertas de interior y exterior: lacadas, barnizadas, en madera natural o estilo rústico.</p>
              <span className="text-accent-500 font-semibold inline-flex items-center group-hover:gap-2 transition-all">
                Saber más
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>

            <Link href="/servicios#armarios" className="group bg-white border border-neutral-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <ArmariosIcon className="w-16 h-16 text-primary-600 mb-4" />
              <h3 className="text-2xl font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
                Armarios
              </h3>
              <p className="text-neutral-600 mb-4">Creamos armarios totalmente a medida con frentes abatibles o correderas, vestidores e interiores personalizados.</p>
              <span className="text-accent-500 font-semibold inline-flex items-center group-hover:gap-2 transition-all">
                Saber más
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>

            <Link href="/servicios#tarimas" className="group bg-white border border-neutral-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <TarimasIcon className="w-16 h-16 text-primary-600 mb-4" />
              <h3 className="text-2xl font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
                Tarimas
              </h3>
              <p className="text-neutral-600 mb-4">Instalamos tarimas resistentes y elegantes para interiores y exteriores, adaptadas a cada estancia de tu hogar.</p>
              <span className="text-accent-500 font-semibold inline-flex items-center group-hover:gap-2 transition-all">
                Saber más
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                ¿Por Qué Elegirnos?
              </h2>
              <p className="text-lg text-neutral-600">
                En RODIL combinamos tradición artesanal con diseño moderno
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <polyline points="20 6 9 17 4 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-neutral-600">{benefit.description}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <CTAButton href="/nosotros" variant="outline" size="lg">
                Conocer Nuestra Historia
              </CTAButton>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <ReviewsSection />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              ¿Listo para Transformar tu Hogar?
            </h2>
            <p className="text-xl mb-8 text-primary-50">
              Contáctanos hoy y obtén un presupuesto gratuito sin compromiso.
              Nuestro equipo está listo para hacer realidad tu proyecto.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:641609822"
                className="inline-flex items-center justify-center gap-2 bg-white text-primary-700 px-8 py-4 rounded-full font-semibold hover:bg-primary-50 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Llamar Ahora
              </a>
              <CTAButton
                href="/contacto"
                variant="accent"
                size="lg"
                className="!bg-accent-500 !hover:bg-accent-600 !text-white"
              >
                Solicitar Presupuesto Online
              </CTAButton>
            </div>
          </div>
        </div>
      </section>

      {/* Location Info */}
      <section className="py-12 bg-neutral-50 border-t border-neutral-200">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-xl font-semibold text-neutral-900 mb-4">
              Visítanos en Nuestra Tienda
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-neutral-700">
              <div className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span>Pso. Val 21, 28804 Alcalá de Henares</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span>641 609 822 / 918 899 903</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                <span>Lun-Vie: 10-14h / 17-20h</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
