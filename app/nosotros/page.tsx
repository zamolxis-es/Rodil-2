import { Metadata } from 'next';
import Link from 'next/link';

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
              Nuestra Historia,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">Tu Proyecto</span>
            </h1>
            <p className="text-xl md:text-2xl text-neutral-300 leading-relaxed max-w-3xl mx-auto">
              Más de 15 años creando espacios únicos en Alcalá de Henares.
              Tradición artesanal, diseño moderno y un compromiso inquebrantable con la calidad.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-neutral-900 relative">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 mb-12 backdrop-blur-sm">
              <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-primary-500 pl-4">
                ¿Quiénes Somos?
              </h2>
              <div className="space-y-6 text-lg text-neutral-300 leading-relaxed">
                <p>
                  En <strong className="text-white">Puertas y Armarios RODIL</strong> somos fabricantes e instaladores especializados en carpintería personalizada.
                  Desde nuestra tienda en Alcalá de Henares, trabajamos para transformar los hogares de nuestros clientes con soluciones
                  que combinan funcionalidad, diseño y la máxima calidad.
                </p>
                <p>
                  Lo que comenzó como un taller de carpintería tradicional ha evolucionado hasta convertirnos en referentes de la zona,
                  gracias a nuestro compromiso con la satisfacción del cliente y la excelencia en cada trabajo.
                </p>
                <p>
                  Nuestro equipo está formado por profesionales apasionados por su oficio. Cada puerta que instalamos, cada armario que
                  diseñamos y cada tarima que colocamos lleva nuestra firma de calidad y atención al detalle.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-neutral-950 border-t border-neutral-800">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Nuestro Camino
              </h2>
              <p className="text-lg text-neutral-400">
                Años de experiencia construyendo confianza en cada proyecto
              </p>
            </div>

            <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-neutral-700 before:to-transparent">
              {timeline.map((item, index) => (
                <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-neutral-700 bg-neutral-900 group-hover:bg-primary-600 group-hover:border-primary-500 transition-colors shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_0_8px_rgba(23,23,23,0.5)] z-10 text-neutral-500 group-hover:text-white font-bold">
                    {index + 1}
                  </div>

                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-neutral-800 p-6 rounded-xl border border-white/5 shadow-xl">
                    <span className="inline-block bg-primary-900/40 text-primary-400 border border-primary-500/30 px-3 py-1 rounded-full text-xs font-bold mb-3">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-neutral-400 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-neutral-900">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Nuestros Valores
              </h2>
              <p className="text-lg text-neutral-400">
                Los principios que guían cada uno de nuestros proyectos
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div key={index} className="bg-neutral-800 rounded-2xl p-8 border border-white/5 hover:border-primary-500/30 transition-colors group">
                  <div className="text-5xl mb-6 bg-neutral-900 w-20 h-20 rounded-2xl flex items-center justify-center shadow-inner">{value.icon}</div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary-400 transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-neutral-400 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary-900 to-primary-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/madera-bg-dark.png')] opacity-20 mix-blend-overlay bg-cover"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
              ¿Hablamos de Tu Proyecto?
            </h2>
            <p className="text-xl mb-10 text-primary-100/80">
              Estamos aquí para ayudarte a hacer realidad tus ideas.
              Contáctanos sin compromiso y descubre la diferencia RODIL.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contacto"
                className="bg-white text-primary-950 px-8 py-4 rounded-full font-bold text-lg hover:bg-neutral-200 transition-colors"
              >
                Solicitar Presupuesto
              </Link>
              <a
                href="tel:641609822"
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white/30 text-white hover:bg-white/10 px-8 py-4 rounded-full font-bold text-lg transition-colors"
              >
                Llamar Ahora
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
