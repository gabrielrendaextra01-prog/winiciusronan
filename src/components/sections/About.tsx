"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const features = [
  "Mais de 10 anos de experiência",
  "Metodologia exclusiva de resultados",
  "Foco total em disciplina e técnica",
  "Acompanhamento 100% individualizado",
];

export default function About() {
  return (
    <section id="sobre" className="py-24 bg-bg-darker relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[var(--color-brand-red)]/5 to-transparent pointer-events-none" />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden glass-panel">
              <Image
                src="/images/about_trainer_v2.png"
                alt="Winicius Ronan"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 border border-white/10 rounded-lg pointer-events-none" />
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-8 -right-8 bg-bg-card border border-white/10 p-6 rounded-lg shadow-2xl glass-panel hidden md:block">
              <p className="text-5xl font-black text-[var(--color-brand-red)]">10+</p>
              <p className="text-sm text-text-secondary font-semibold uppercase tracking-wider mt-1">Anos de<br/>Experiência</p>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-semibold tracking-widest text-[var(--color-brand-red)] uppercase mb-3">Sobre o Professor</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              A disciplina é a ponte entre seus objetivos e suas conquistas.
            </h3>
            
            <div className="space-y-4 text-text-secondary text-lg leading-relaxed mb-8">
              <p>
                Sou <strong>Winicius Ronan</strong>, especialista em lutas e condicionamento físico de alta performance. Meu objetivo não é apenas ensinar técnicas, mas forjar uma mentalidade vencedora.
              </p>
              <p>
                Comigo, o treino vai além do suor. Trata-se de construir resistência, superar limites e alcançar uma versão de si mesmo que você não imaginava ser possível.
              </p>
            </div>

            <ul className="space-y-4">
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                  className="flex items-center text-white"
                >
                  <CheckCircle2 className="text-[var(--color-brand-red)] mr-3 flex-shrink-0" size={24} />
                  <span className="font-medium text-lg">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
