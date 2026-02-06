'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const galleryItems = [
    {
        id: 1,
        title: "Puertas Lacadas Modernas",
        category: "Puertas",
        src: "/images/0-puertas/puerta-01.png",
        size: "large", // spans 2 cols, 2 rows
        className: "col-span-1 md:col-span-2 row-span-2"
    },
    {
        id: 2,
        title: "Armarios Empotrados",
        category: "Armarios",
        src: "/images/0-puertas/puerta-2.png", // Corrected path
        size: "normal",
        className: "col-span-1 row-span-1"
    },
    {
        id: 3,
        title: "Suelos de Roble",
        category: "Tarimas",
        src: "/images/0-puertas/puerta-3.png", // Corrected path
        size: "normal",
        className: "col-span-1 row-span-1"
    },
    {
        id: 4,
        title: "Vestidores a Medida",
        category: "Armarios",
        src: "/images/0-puertas/puerta-4.png", // Corrected path
        size: "wide", // spans 2 cols
        className: "col-span-1 md:col-span-2 row-span-1"
    }
];

export default function HomeGallery() {
    return (
        <section className="py-24 bg-neutral-900 border-t border-neutral-800">
            <div className="container-custom">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <span className="text-primary-500 font-bold tracking-widest uppercase text-sm mb-2 block">
                            Nuestra Colección
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold text-white">
                            Obras Maestras en Madera
                        </h2>
                    </div>
                    <Link
                        href="/galeria"
                        className="flex items-center gap-2 text-white hover:text-primary-500 transition-colors group"
                    >
                        Ver catálogo completo
                        <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-auto md:h-[600px]">
                    {galleryItems.map((item, i) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={cn(
                                "relative group overflow-hidden rounded-2xl bg-neutral-800 cursor-pointer",
                                item.className
                            )}
                        >
                            {/* Image would normally use Next/Image but we are using placeholders from public folder */}
                            <div className="w-full h-full relative">
                                <img
                                    src={item.src}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                            </div>

                            <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform">
                                <span className="text-primary-400 text-xs font-bold uppercase tracking-wider mb-1 block">
                                    {item.category}
                                </span>
                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-50 transition-colors">
                                    {item.title}
                                </h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
