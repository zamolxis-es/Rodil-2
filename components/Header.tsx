'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Inicio', href: '/' },
    { name: 'Nosotros', href: '/nosotros' },
    { name: 'Servicios', href: '/servicios' },
    { name: 'Galería', href: '/galeria' },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        isScrolled ? "glass-dark py-4" : "bg-transparent py-6"
      )}
    >
      <nav className="container-custom flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          {/* <div className="relative w-10 h-10 overflow-hidden rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center"> */}
          <img
            src="/images/logo_512.png"
            alt="Puertas Rodil Logo"
            className="w-10 h-10 object-contain"
          />
          {/* </div> */}
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-white tracking-tight group-hover:text-primary-400 transition-colors">
              PUERTAS RODIL
            </h1>
            <span className="text-[10px] uppercase tracking-widest text-neutral-400">
              Artesanía & Diseño
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-neutral-300 hover:text-white transition-colors relative group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-500 transition-all group-hover:w-full" />
            </Link>
          ))}

          <Link
            href="/contacto"
            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:shadow-[0_0_20px_-5px_var(--color-primary-500)]"
          >
            <Phone className="w-4 h-4" />
            <span>Contacto</span>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-neutral-950 border-b border-neutral-800 p-6 md:hidden glass-dark shadow-2xl"
            >
              <div className="flex flex-col gap-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-medium text-neutral-300 hover:text-primary-400 transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="h-px bg-neutral-800 my-2" />
                <Link
                  href="/contacto"
                  onClick={() => setIsMenuOpen(false)}
                  className="bg-primary-600 text-white text-center py-3 rounded-lg font-bold"
                >
                  Pedir Presupuesto
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

