'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Star, CheckCircle2 } from 'lucide-react';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const yBase = useTransform(scrollY, [0, 500], [0, 200]);
  const opacityBase = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-950">

      {/* Dynamic Background */}
      <motion.div
        style={{ y: yBase, opacity: opacityBase }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/70 via-neutral-900/60 to-neutral-950 z-10" />
        {/* Replace with a high-quality wood texture or exemplary work if available */}
        <div
          className="absolute inset-0 bg-[url('/images/0-puertas/puerta-01.png')] bg-cover bg-center opacity-60 scale-105"
          style={{ filter: 'contrast(1.1) brightness(0.8)' }}
        />
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-20 container-custom flex flex-col items-center text-center pt-20">

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8"
        >
          <div className="flex -space-x-1">
            {[1, 2, 3, 4, 5].map(i => (
              <Star key={i} className="w-4 h-4 text-primary-500 fill-primary-500" />
            ))}
          </div>
          <span className="text-neutral-300 text-xs font-medium tracking-wide border-l border-white/10 pl-2 ml-2">
            EXCELENCIA ARTESANAL
          </span>
        </motion.div>

        {/* Main Headline */}
        <h1 className="max-w-4xl text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-8 leading-[1.1]">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="block"
          >
            Madera que
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600"
          >
            Cuenta Historias
          </motion.span>
        </h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-2xl text-lg md:text-xl text-neutral-400 mb-12 leading-relaxed"
        >
          Desde 2005, transformamos espacios en Alcalá de Henares con carpintería de autor.
          Puertas, armarios y suelos diseñados para elevar tu calidad de vida.
        </motion.p>

        {/* CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 w-full justify-center"
        >
          <Link
            href="/contacto"
            className="group relative bg-primary-600 text-white px-8 py-4 rounded-full font-bold text-lg overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_var(--color-primary-500)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              Solicitar Presupuesto <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>

          <Link
            href="/galeria"
            className="group bg-white/5 border border-white/10 text-white px-8 py-4 rounded-full font-semibold text-lg backdrop-blur-sm transition-all hover:bg-white/10 hover:scale-105"
          >
            Ver Colección
          </Link>
        </motion.div>

        {/* Features / Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 border-t border-white/5 pt-12 w-full max-w-5xl"
        >
          {[
            { label: "Años de Experiencia", value: "15+" },
            { label: "Proyectos Únicos", value: "500+" },
            { label: "Satisfacción", value: "100%" },
            { label: "Garantía", value: "Total" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-3xl font-bold text-white mb-1">{stat.value}</span>
              <span className="text-sm text-neutral-500 uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-neutral-950 to-transparent z-20 pointer-events-none" />
    </section>
  );
}

