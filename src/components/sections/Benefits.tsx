"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const benefitsList = [
  "Emagrecimento Acelerado",
  "Condicionamento Físico",
  "Aumento da Resistência",
  "Ganho de Força",
  "Mais Autoconfiança",
  "Defesa Pessoal",
  "Saúde Mental e Física",
  "Qualidade de Vida",
];

export default function Benefits() {
  return (
    <section className="py-24 bg-bg-darker border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-brand-red)]/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold tracking-widest text-[var(--color-brand-red)] uppercase mb-3">Resultados Reais</h2>
          <h3 className="text-4xl font-bold text-white mb-6">Por que treinar conosco?</h3>
          <p className="text-text-secondary text-lg">
            Muito além da estética. O treinamento de artes marciais molda o corpo e a mente, preparando você para qualquer desafio da vida.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefitsList.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="flex flex-col items-center justify-center p-6 bg-bg-card/50 border border-white/5 rounded-xl hover:bg-white/5 hover:border-white/10 transition-all text-center group"
            >
              <div className="w-12 h-12 rounded-full bg-[var(--color-brand-red)]/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[var(--color-brand-red)] transition-all">
                <Check className="text-[var(--color-brand-red)] group-hover:text-white" size={24} />
              </div>
              <span className="text-white font-medium text-lg">{benefit}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
