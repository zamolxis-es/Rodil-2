'use client';

import { useState } from 'react';

interface Review {
  name: string;
  rating: number;
  text: string;
  date: string;
}

const staticReviews: Review[] = [
  {
    name: 'Laura',
    rating: 5,
    text: 'Me han hecho un armario a medida y ha quedado fenomenal. Son serios y trabajan rápido. Los recomiendo a todos, se preocupan por el trabajo y por los resultados.',
    date: 'Mayo 2025',
  },
  {
    name: 'Cliente Satisfecho',
    rating: 5,
    text: 'Me han hecho un armario y me lo han adaptado fenomenal salvando una columna. Excelente trabajo y atención al detalle.',
    date: 'Diciembre 2021',
  },
  {
    name: 'Isabel',
    rating: 4,
    text: 'He comprado un mueble auxiliar tipo baúl para el baño en pino natural. Tienen mucho surtido y la calidad es excelente.',
    date: 'Febrero 2018',
  },
  {
    name: 'Cliente Verificado',
    rating: 5,
    text: 'Hace tres años realizaron una reforma total en mi casa. Todo el mundo que ha visto como ha quedado dice que está MUY BIEN.',
    date: 'Marzo 2017',
  },
];

export default function ReviewsSection() {
  const [filter, setFilter] = useState<'all' | 5 | 4>('all');

  const filteredReviews = filter === 'all'
    ? staticReviews
    : staticReviews.filter(review => review.rating === filter);

  const averageRating = 4.7;
  const totalReviews = 30;

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Reseñas de Nuestros Clientes
            </h2>
            <p className="text-lg text-neutral-600">
              La satisfacción de nuestros clientes es nuestra mejor carta de presentación
            </p>
          </div>

          {/* Rating Summary */}
          <div className="bg-gradient-to-br from-primary-50 to-white rounded-2xl p-8 md:p-12 mb-12 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-8 h-8 text-accent-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
            <div className="text-4xl font-bold text-neutral-900 mb-1">
              {averageRating}
            </div>
            <div className="text-neutral-600">
              {totalReviews} opiniones verificadas por Google
            </div>
          </div>

          {/* Filters */}
          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              Todas
            </button>
            <button
              onClick={() => setFilter(5)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === 5
                  ? 'bg-primary-600 text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              5 Estrellas
            </button>
            <button
              onClick={() => setFilter(4)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === 4
                  ? 'bg-primary-600 text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              4 Estrellas
            </button>
          </div>

          {/* Reviews Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {filteredReviews.map((review, index) => (
              <div key={index} className="bg-neutral-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="flex gap-1 mb-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-5 h-5 text-accent-500"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <h3 className="font-semibold text-neutral-900">{review.name}</h3>
                  </div>
                  <span className="text-sm text-neutral-500">{review.date}</span>
                </div>
                <p className="text-neutral-700 italic leading-relaxed">&ldquo;{review.text}&rdquo;</p>
              </div>
            ))}
          </div>

          {/* CTA - Enhanced */}
          <div className="text-center mt-12">
            <p className="text-neutral-700 mb-6 font-medium">
              ¿Has trabajado con nosotros? Tu opinión nos ayuda a mejorar
            </p>
            <a
              href="https://search.google.com/local/writereview?placeid=ChIJ2WvUGD9JQg0Rp1uFqeiEUmA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white px-10 py-5 rounded-full font-semibold text-lg transition-all hover:shadow-xl hover:-translate-y-1"
            >
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 18.18 3L12 17.77 7.14 22 2 14.14l5-4.87L8.91 8.26 12 2z" />
              </svg>
              Deja una Reseña en Google
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
            <p className="text-sm text-neutral-500 mt-4">
              Solo te tomará 1 minuto y nos ayudará mucho
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
