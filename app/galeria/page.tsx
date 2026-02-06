'use client';

import { useState } from 'react';
import Image from 'next/image';
import CTAButton from '@/components/CTAButton';
import { motion, AnimatePresence } from 'framer-motion';

export default function GaleriaPage() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  // Todas las imágenes organizadas por categoría
  const allImages = {
    puertas: [
      { src: '/images/0-puertas/puerta-01.png', title: 'Puerta Modelo 1', category: 'Puertas' },
      { src: '/images/0-puertas/puerta-2.png', title: 'Puerta Modelo 2', category: 'Puertas' },
      { src: '/images/0-puertas/puerta-3.png', title: 'Puerta Modelo 3', category: 'Puertas' },
      { src: '/images/0-puertas/puerta-4.png', title: 'Puerta Modelo 4', category: 'Puertas' },
      { src: '/images/0-puertas/puerta-5.png', title: 'Puerta Modelo 5', category: 'Puertas' },
      { src: '/images/0-puertas/puerta-6.png', title: 'Puerta Modelo 6', category: 'Puertas' },
      { src: '/images/0-puertas/puerta-7.png', title: 'Puerta Modelo 7', category: 'Puertas' },
      { src: '/images/0-puertas/puerta-8.png', title: 'Puerta Modelo 8', category: 'Puertas' },
    ],
    vestidores: [
      { src: '/images/1-vestidores/Dressing-1.png', title: 'Vestidor 1', category: 'Vestidores' },
      { src: '/images/1-vestidores/Dressing-2.png', title: 'Vestidor 2', category: 'Vestidores' },
      { src: '/images/1-vestidores/Dressing-3.png', title: 'Vestidor 3', category: 'Vestidores' },
      { src: '/images/1-vestidores/Dressing-4.png', title: 'Vestidor 4', category: 'Vestidores' },
      { src: '/images/1-vestidores/Dressing-5.png', title: 'Vestidor 5', category: 'Vestidores' },
    ],
    armarios: [
      { src: '/images/2-armarios/armario-1.png', title: 'Armario a Medida 1', category: 'Armarios' },
      { src: '/images/2-armarios/armario-2.png', title: 'Armario a Medida 2', category: 'Armarios' },
      { src: '/images/2-armarios/armario-3.png', title: 'Armario a Medida 3', category: 'Armarios' },
      { src: '/images/2-armarios/armario-4.png', title: 'Armario a Medida 4', category: 'Armarios' },
      { src: '/images/2-armarios/armario-5.png', title: 'Armario a Medida 5', category: 'Armarios' },
      { src: '/images/2-armarios/armario-6.png', title: 'Armario a Medida 6', category: 'Armarios' },
      { src: '/images/2-armarios/armario-7.png', title: 'Armario a Medida 7', category: 'Armarios' },
    ],
    tarimas: [
      { src: '/images/3-tarimas/tarima-1.png', title: 'Tarima 1', category: 'Tarimas' },
      { src: '/images/3-tarimas/tarima-2.png', title: 'Tarima 2', category: 'Tarimas' },
      { src: '/images/3-tarimas/tarima-3.png', title: 'Tarima 3', category: 'Tarimas' },
      { src: '/images/3-tarimas/tarima-4.png', title: 'Tarima 4', category: 'Tarimas' },
      { src: '/images/3-tarimas/tarima-5.png', title: 'Tarima 5', category: 'Tarimas' },
    ],
  };

  // Combinar todas las imágenes
  const allProjects = [
    ...allImages.puertas,
    ...allImages.vestidores,
    ...allImages.armarios,
    ...allImages.tarimas,
  ];

  // Filtrar imágenes según la categoría seleccionada
  const filteredProjects = selectedCategory === 'Todos'
    ? allProjects
    : allProjects.filter(img => img.category === selectedCategory);

  const categories = [
    { name: 'Todos', count: allProjects.length },
    { name: 'Puertas', count: allImages.puertas.length },
    { name: 'Armarios', count: allImages.armarios.length },
    { name: 'Vestidores', count: allImages.vestidores.length },
    { name: 'Tarimas', count: allImages.tarimas.length },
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
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">Trabajos</span>
            </h1>
            <p className="text-xl md:text-2xl text-neutral-300 leading-relaxed max-w-3xl mx-auto">
              Descubre algunos de los proyectos que hemos realizado para nuestros clientes.
              Cada trabajo refleja nuestro compromiso con la calidad y el diseño personalizado.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-neutral-900 border-b border-white/5 sticky top-[88px] z-40 backdrop-blur-md bg-neutral-900/80">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all text-sm ${selectedCategory === category.name
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-900/20'
                    : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white border border-white/5'
                  }`}
              >
                {category.name}
                <span className="ml-2 text-xs opacity-60">({category.count})</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 bg-neutral-950">
        <div className="container-custom">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={`${project.title}-${index}`}
                  className="group bg-neutral-900/50 rounded-2xl overflow-hidden border border-white/5 hover:border-primary-500/30 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <Image
                      src={project.src}
                      alt={project.title}
                      width={600}
                      height={450}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <span className="text-xs font-bold bg-primary-600/90 backdrop-blur-sm px-3 py-1 rounded-full uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white group-hover:text-primary-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-neutral-500 text-lg">No hay proyectos en esta categoría.</p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Work - Usando imagen real de armarios */}
      <section className="py-24 bg-neutral-900 relative">
        <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-5 pointer-events-none"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Trabajos Destacados
              </h2>
              <p className="text-lg text-neutral-400">
                Proyectos que muestran nuestra experiencia y dedicación
              </p>
            </div>

            <div className="space-y-8">
              <div className="bg-neutral-800 rounded-3xl overflow-hidden shadow-2xl border border-white/5">
                <div className="grid md:grid-cols-2">
                  <div className="aspect-[4/3] md:aspect-auto relative group">
                    <Image
                      src="/images/2-armarios/armario-1.png"
                      alt="Armario destacado"
                      width={800}
                      height={600}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                  </div>
                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    <span className="text-primary-500 font-bold tracking-widest text-sm mb-3">ARMARIO A MEDIDA</span>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                      Armario Empotrado con Puertas Abatibles
                    </h3>
                    <p className="text-neutral-400 mb-8 leading-relaxed">
                      Armario empotrado lacado en blanco con distintos perfiles y tiradores.
                      Un diseño elegante y funcional que aprovecha al máximo el espacio disponible.
                    </p>
                    <div className="flex flex-col gap-3 text-sm text-neutral-300">
                      <span className="flex items-center gap-2 bg-neutral-900/50 p-3 rounded-lg border border-white/5">
                        <svg className="w-5 h-5 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        Instalación profesional certificada
                      </span>
                      <span className="flex items-center gap-2 bg-neutral-900/50 p-3 rounded-lg border border-white/5">
                        <svg className="w-5 h-5 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        Proyecto en Alcalá de Henares
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before/After - Usando imágenes reales */}
      <section className="py-24 bg-neutral-950">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Calidad RODIL
            </h2>
            <p className="text-lg text-neutral-400">
              Acabados profesionales que marcan la diferencia
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="relative group rounded-2xl overflow-hidden border border-white/5">
              <Image
                src="/images/0-puertas/puerta-01.png"
                alt="Puerta de interior"
                width={600}
                height={400}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-80"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-bold text-white mb-2">Puertas de Interior</h3>
                <p className="text-neutral-300 text-sm">Elegancia y aislamiento acústico superior</p>
              </div>
              <div className="absolute top-4 left-4 bg-primary-600 text-white px-4 py-1.5 rounded-full font-bold text-xs tracking-wider">
                PUERTAS
              </div>
            </div>
            <div className="relative group rounded-2xl overflow-hidden border border-white/5">
              <Image
                src="/images/1-vestidores/Dressing-1.png"
                alt="Vestidor a medida"
                width={600}
                height={400}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-80"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-bold text-white mb-2">Vestidores a Medida</h3>
                <p className="text-neutral-300 text-sm">Organización perfecta en cada rincón</p>
              </div>
              <div className="absolute top-4 left-4 bg-accent-500 text-white px-4 py-1.5 rounded-full font-bold text-xs tracking-wider">
                VESTIDORES
              </div>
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
              ¿Quieres un Proyecto Como Estos?
            </h2>
            <p className="text-xl mb-10 text-primary-100/80">
              Contáctanos hoy y cuéntanos tu idea. Te ayudaremos a hacerla realidad
              con la calidad y el servicio que nos caracteriza.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton
                href="/contacto"
                variant="primary"
                size="lg"
                className="!bg-white !text-primary-950 hover:!bg-neutral-200 font-bold"
              >
                Solicitar Presupuesto
              </CTAButton>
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
