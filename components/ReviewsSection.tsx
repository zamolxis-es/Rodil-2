'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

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
    <section className="py-24 relative bg-neutral-900 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold text-white mb-6"
            >
              Opiniones Reales
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-neutral-400 max-w-2xl mx-auto"
            >
              La confianza de nuestros clientes es el sello de calidad más importante que tenemos.
            </motion.p>
          </div>

          {/* Rating Summary */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-between bg-white/5 border border-white/10 rounded-3xl p-8 mb-16 backdrop-blur-sm"
          >
            <div className="flex items-center gap-6 mb-6 md:mb-0">
              <div className="text-5xl font-bold text-white tracking-tight">{averageRating}</div>
              <div className="flex flex-col">
                <div className="flex gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <span className="text-neutral-400 text-sm">{totalReviews} reseñas en Google</span>
              </div>
            </div>

            <div className="flex gap-2">
              {[
                { label: "Todas", value: "all" },
                { label: "5 Estrellas", value: 5 },
                { label: "4 Estrellas", value: 4 }
              ].map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => setFilter(opt.value as 'all' | 5 | 4)}
                  className={cn(
                    "px-6 py-2 rounded-full font-medium transition-all text-sm",
                    filter === opt.value
                      ? "bg-primary-600 text-white shadow-lg shadow-primary-900/20"
                      : "bg-white/5 text-neutral-400 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Reviews Grid */}
          <motion.div
            layout
            className="grid md:grid-cols-2 gap-6"
          >
            <AnimatePresence>
              {filteredReviews.map((review, index) => (
                <motion.div
                  key={index}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="bg-neutral-800/50 border border-white/5 rounded-2xl p-8 hover:bg-neutral-800 transition-colors"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold">
                        {review.name[0]}
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">{review.name}</h3>
                        <div className="flex gap-0.5">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-neutral-500 bg-black/20 px-2 py-1 rounded-full">{review.date}</span>
                  </div>
                  <p className="text-neutral-300 italic leading-relaxed relative pl-4 border-l-2 border-primary-500/30">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* CTA */}
          <div className="text-center mt-16">
            <a
              href="https://search.google.com/local/writereview?placeid=ChIJ2WvUGD9JQg0Rp1uFqeiEUmA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-neutral-400 hover:text-white transition-colors text-sm group"
            >
              <span>Danos tu opinión en Google</span>
              <CheckCircle2 className="w-4 h-4 text-green-500 group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

