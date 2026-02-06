import Link from 'next/link';
import { motion } from 'framer-motion';
import HeroSection from '@/components/HeroSection';
import HomeGallery from '@/components/HomeGallery';
import ReviewsSection from '@/components/ReviewsSection';
import CTAButton from '@/components/CTAButton';
import { PuertasIcon, ArmariosIcon, TarimasIcon } from '@/components/Icons';

export default function HomePage() {
  return (
    <div className="bg-neutral-950 min-h-screen text-white">
      {/* Hero Section */}
      <HeroSection />

      {/* Services Overview - Redesigned for Dark Theme */}
      <section className="py-24 bg-neutral-900 border-t border-white/5">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="text-primary-500 font-bold tracking-widest uppercase text-sm mb-3 block">
              Nuestra Experiencia
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Soluciones a Medida
            </h2>
            <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
              Combinamos técnicas artesanales con diseño contemporáneo para crear espacios únicos.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1: Puertas */}
            <Link href="/servicios#puertas" className="group relative bg-neutral-800 rounded-3xl p-8 overflow-hidden hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-16 h-16 bg-neutral-700/50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors">
                  <PuertasIcon className="w-8 h-8 text-neutral-300 group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Puertas</h3>
                <p className="text-neutral-400 mb-6 flex-grow">
                  Interiores y exteriores. Lacadas, rústicas o de diseño. La primera impresión de tu hogar.
                </p>
                <div className="flex items-center text-primary-500 font-semibold group-hover:text-primary-400">
                  Explorar opciones
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>

            {/* Service 2: Armarios */}
            <Link href="/servicios#armarios" className="group relative bg-neutral-800 rounded-3xl p-8 overflow-hidden hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-16 h-16 bg-neutral-700/50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors">
                  <ArmariosIcon className="w-8 h-8 text-neutral-300 group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Armarios</h3>
                <p className="text-neutral-400 mb-6 flex-grow">
                  Orden y estilo. Vestidores y frentes de armario diseñados para maximizar tu espacio.
                </p>
                <div className="flex items-center text-primary-500 font-semibold group-hover:text-primary-400">
                  Ver diseños
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>

            {/* Service 3: Tarimas */}
            <Link href="/servicios#tarimas" className="group relative bg-neutral-800 rounded-3xl p-8 overflow-hidden hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-16 h-16 bg-neutral-700/50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors">
                  <TarimasIcon className="w-8 h-8 text-neutral-300 group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Tarimas</h3>
                <p className="text-neutral-400 mb-6 flex-grow">
                  La base de tu hogar. Suelos laminados y de madera natural de alta resistencia.
                </p>
                <div className="flex items-center text-primary-500 font-semibold group-hover:text-primary-400">
                  Descubrir suelos
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Integrated Integrated Gallery */}
      <HomeGallery />

      {/* About Preview - Dark */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/madera-bg-dark.png')] bg-cover opacity-10" />
        <div className="container-custom relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                Más que carpinteros,<br />somos artesanos.
              </h2>
              <div className="space-y-6 text-lg text-neutral-300">
                <p>
                  En <strong>RODIL</strong>, creemos que la madera tiene alma. Cada puerta que instalamos, cada armario que diseñamos, lleva consigo el compromiso de calidad que nos ha definido durante más de 15 años.
                </p>
                <p>
                  No solo vendemos productos; creamos el ambiente donde vivirás tus mejores momentos.
                </p>
              </div>
              <div className="mt-10">
                <Link
                  href="/nosotros"
                  className="bg-white text-neutral-900 px-8 py-4 rounded-full font-bold hover:bg-neutral-200 transition-colors inline-block"
                >
                  Nuestra Historia
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {/* Decorative image grid placeholder */}
              <div className="bg-neutral-800 h-64 rounded-2xl w-full translate-y-8"></div>
              <div className="bg-neutral-800 h-64 rounded-2xl w-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <ReviewsSection />

      {/* Final CTA */}
      <section className="py-24 bg-primary-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container-custom relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            ¿Listo para Transformar tu Hogar?
          </h2>
          <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
            Hablemos de tu proyecto. Presupuesto gratuito y sin compromiso.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:641609822"
              className="px-8 py-4 rounded-full bg-white text-primary-900 font-bold hover:bg-primary-50 transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              Llamar Ahora
            </a>
            <Link
              href="/contacto"
              className="px-8 py-4 rounded-full bg-primary-700 text-white font-bold hover:bg-primary-600 transition-colors border border-primary-500"
            >
              Solicitar Presupuesto Online
            </Link>
          </div>
        </div>
      </section>

      {/* Location Info Map Placeholder - Minimalist */}
      <section className="bg-neutral-950 py-12 border-t border-neutral-900 text-neutral-400 text-sm text-center">
        <div className="container-custom">
          <p>Alcalá de Henares &bull; Madrid &bull; Corredor del Henares</p>
        </div>
      </section>
    </div>
  );
}

