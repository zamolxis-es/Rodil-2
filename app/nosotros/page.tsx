import { Metadata } from 'next';
import CTAButton from '@/components/CTAButton';

export const metadata: Metadata = {
  title: 'Nosotros - Puertas y Armarios Rodil',
  description: 'Conoce la historia de Puertas y Armarios Rodil. Más de 15 años de experiencia en carpintería personalizada en Alcalá de Henares. Tradición artesanal con diseño moderno.',
  keywords: ['nosotros', 'historia', 'carpintería Alcalá de Henares', 'experiencia', 'profesionales'],
};

export default function NosotrosPage() {
  const values = [
    {
      title: 'Calidad Artesanal',
      description: 'Cada pieza que creamos es única. Nuestra tradición artesanal se combina con técnicas modernas para ofrecer productos de máxima calidad.',
      icon: '🎯',
    },
    {
      title: 'Compromiso con el Cliente',
      description: 'Tu satisfacción es nuestra prioridad. Te acompañamos desde la primera consulta hasta la instalación final, asegurando que cada detalle cumpla tus expectativas.',
      icon: '🤝',
    },
    {
      title: 'Innovación y Tradición',
      description: 'Respetamos las técnicas tradicionales de la carpintería mientras incorporamos las últimas tendencias en diseño y materiales.',
      icon: '💡',
    },
    {
      title: 'Sostenibilidad',
      description: 'Trabajamos con proveedores comprometidos con la gestión forestal responsable y utilizamos materiales certificados siempre que es posible.',
      icon: '🌱',
    },
  ];

  const timeline = [
    {
      year: 'Inicio',
      title: 'Nuestra Fundación',
      description: 'Puertas y Armarios RODIL nació con la vocación de ofrecer carpintería de calidad en Alcalá de Henares.',
    },
    {
      year: 'Crecimiento',
      title: 'Expansión de Servicios',
      description: 'Ampliamos nuestra oferta para incluir armarios a medida, vestidores y tarimas, convirtiéndonos en referentes de la zona.',
    },
    {
      year: 'Actualidad',
      title: 'Más de 15 Años de Experiencia',
      description: 'Hoy somos un equipo consolidado que ha ayudado a cientos de familias a transformar sus hogares con soluciones a medida.',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-accent-50 py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
              Nuestra Historia,{' '}
              <span className="text-primary-600">Tu Proyecto</span>
            </h1>
            <p className="text-xl text-neutral-700 leading-relaxed">
              Más de 15 años creando espacios únicos en Alcalá de Henares y el Corredor del Henares.
              Tradición artesanal, diseño moderno y compromiso absoluto con la calidad.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <div className="bg-neutral-50 rounded-2xl p-8 md:p-12 mb-12">
                <h2 className="text-3xl font-bold text-neutral-900 mb-6">
                  ¿Quiénes Somos?
                </h2>
                <p className="text-neutral-700 mb-4 leading-relaxed">
                  En <strong>Puertas y Armarios RODIL</strong> somos fabricantes e instaladores especializados en carpintería personalizada.
                  Desde nuestra tienda en Alcalá de Henares, trabajamos para transformar los hogares de nuestros clientes con soluciones
                  que combinan funcionalidad, diseño y la máxima calidad.
                </p>
                <p className="text-neutral-700 mb-4 leading-relaxed">
                  Lo que comenzó como un taller de carpintería tradicional ha evolucionado hasta convertirnos en referentes de la zona,
                  gracias a nuestro compromiso inquebrantable con la satisfacción del cliente y la excelencia en cada trabajo que realizamos.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  Nuestro equipo está formado por profesionales apasionados por su oficio. Cada puerta que instalamos, cada armario que
                  diseñamos y cada tarima que colocamos lleva nuestra firma de calidad y atención al detalle.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Nuestro Camino
              </h2>
              <p className="text-lg text-neutral-600">
                Años de experiencia construyendo confianza en cada proyecto
              </p>
            </div>

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-1 bg-white rounded-xl p-6 shadow-lg">
                    <span className="inline-block bg-accent-100 text-accent-700 px-3 py-1 rounded-full text-sm font-semibold mb-2">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-bold text-neutral-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-neutral-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Nuestros Valores
              </h2>
              <p className="text-lg text-neutral-600">
                Los principios que guían cada uno de nuestros proyectos
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div key={index} className="bg-gradient-to-br from-primary-50 to-white rounded-xl p-8 border border-primary-100">
                  <div className="text-5xl mb-4">{value.icon}</div>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-neutral-900 text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              ¿Por Qué Elegir RODIL?
            </h2>
            <p className="text-xl text-neutral-300 mb-12">
              No solo vendemos productos, creamos soluciones que transforman hogares
            </p>

            <div className="grid md:grid-cols-3 gap-8 text-left">
              <div className="bg-neutral-800 rounded-xl p-6">
                <div className="text-4xl font-bold text-primary-400 mb-2">15+</div>
                <div className="text-lg font-semibold mb-2">Años de Experiencia</div>
                <p className="text-neutral-400 text-sm">
                  Trayectoria consolidada en el sector de la carpintería
                </p>
              </div>

              <div className="bg-neutral-800 rounded-xl p-6">
                <div className="text-4xl font-bold text-accent-400 mb-2">100%</div>
                <div className="text-lg font-semibold mb-2">Personalizado</div>
                <p className="text-neutral-400 text-sm">
                  Cada proyecto se adapta a tus necesidades específicas
                </p>
              </div>

              <div className="bg-neutral-800 rounded-xl p-6">
                <div className="text-4xl font-bold text-primary-400 mb-2">4.7</div>
                <div className="text-lg font-semibold mb-2">Valoración Media</div>
                <p className="text-neutral-400 text-sm">
                  La satisfacción de nuestros clientes nos avala
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-accent-500 to-accent-600 text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              ¿Hablamos de Tu Proyecto?
            </h2>
            <p className="text-xl mb-8 text-accent-50">
              Estamos aquí para ayudarte a hacer realidad tus ideas.
              Contáctanos sin compromiso y descubre la diferencia RODIL.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton
                href="/contacto"
                variant="primary"
                size="lg"
                className="!bg-white !text-accent-600 hover:!bg-primary-50"
              >
                Solicitar Presupuesto
              </CTAButton>
              <a
                href="tel:641609822"
                className="inline-flex items-center justify-center gap-2 bg-accent-700 hover:bg-accent-800 text-white px-8 py-4 rounded-full font-semibold transition-colors border-2 border-white"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Llamar Ahora
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
