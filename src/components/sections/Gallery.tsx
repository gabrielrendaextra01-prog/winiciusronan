"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const images = [
  "/images/hero_background.png",
  "/images/about_trainer.png",
  "/images/hero_background.png",
  "/images/about_trainer.png",
  "/images/hero_background.png",
  "/images/about_trainer.png",
];

export default function Gallery() {
  return (
    <section className="py-24 bg-bg-dark border-t border-white/5">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold tracking-widest text-[var(--color-brand-red)] uppercase mb-3">Galeria</h2>
          <h3 className="text-4xl font-bold text-white mb-6">Nosso Ambiente</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer"
            >
              <Image
                src={src}
                alt={`Galeria ${index + 1}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-medium uppercase tracking-wider text-sm border border-white/50 px-4 py-2 rounded-full backdrop-blur-sm">
                  Visualizar
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
