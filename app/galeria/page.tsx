'use client';

import { useState } from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import CTAButton from '@/components/CTAButton';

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
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-accent-50 py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
              Nuestros{' '}
              <span className="text-primary-600">Trabajos</span>
            </h1>
            <p className="text-xl text-neutral-700 leading-relaxed">
              Descubre algunos de los proyectos que hemos realizado para nuestros clientes.
              Cada trabajo refleja nuestro compromiso con la calidad y el diseño personalizado.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-white border-b border-neutral-200 sticky top-16 z-40 bg-white/95 backdrop-blur-sm">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category.name
                    ? 'bg-primary-600 text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                {category.name}
                <span className="ml-2 text-sm opacity-75">({category.count})</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative overflow-hidden aspect-[4/3]">
                  <Image
                    src={project.src}
                    alt={project.title}
                    width={600}
                    height={450}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm font-medium bg-accent-500 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-neutral-900 group-hover:text-primary-600 transition-colors">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-neutral-500 text-lg">No hay proyectos en esta categoría.</p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Work - Usando imagen real de armarios */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Trabajos Destacados
              </h2>
              <p className="text-lg text-neutral-600">
                Proyectos que muestran nuestra experiencia y dedicación
              </p>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
                <div className="grid md:grid-cols-2">
                  <div className="aspect-[4/3] md:aspect-auto">
                    <Image
                      src="/images/2-armarios/armario-1.png"
                      alt="Armario destacado"
                      width={800}
                      height={600}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <span className="text-accent-500 font-semibold mb-2">ARMARIO A MEDIDA</span>
                    <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                      Armario Empotrado con Puertas Abatibles
                    </h3>
                    <p className="text-neutral-600 mb-6">
                      Armario empotrado lacado en blanco con distintos perfiles y tiradores.
                      Un diseño elegante y funcional que aprovecha al máximo el espacio disponible.
                    </p>
                    <div className="flex items-center gap-4 text-sm text-neutral-500">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        Instalación profesional
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        Alcalá de Henares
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
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Calidad RODIL
            </h2>
            <p className="text-lg text-neutral-600">
              Acabados profesionales que marcan la diferencia
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="relative">
              <Image
                src="/images/0-puertas/puerta-01.png"
                alt="Puerta de interior"
                width={600}
                height={400}
                className="rounded-xl shadow-lg"
              />
              <div className="absolute top-4 left-4 bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold">
                PUERTAS
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/1-vestidores/Dressing-1.png"
                alt="Vestidor a medida"
                width={600}
                height={400}
                className="rounded-xl shadow-lg"
              />
              <div className="absolute top-4 left-4 bg-accent-500 text-white px-4 py-2 rounded-lg font-semibold">
                VESTIDORES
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
              ¿Quieres un Proyecto Como Estos?
            </h2>
            <p className="text-xl mb-8 text-accent-50">
              Contáctanos hoy y cuéntanos tu idea. Te ayudaremos a hacerla realidad
              con la calidad y el servicio que nos caracteriza.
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
