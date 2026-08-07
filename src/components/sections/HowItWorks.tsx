"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Agendamento",
    description: "Entre em contato via WhatsApp e agende o melhor horário para sua aula.",
  },
  {
    num: "02",
    title: "Avaliação",
    description: "Análise inicial do seu condicionamento, limitações e objetivos principais.",
  },
  {
    num: "03",
    title: "Plano de Treino",
    description: "Estruturação de um programa focado 100% nas suas metas.",
  },
  {
    num: "04",
    title: "Aulas",
    description: "Treinos intensos e técnicos com acompanhamento próximo.",
  },
  {
    num: "05",
    title: "Evolução",
    description: "Acompanhamento constante dos resultados físicos e técnicos.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-bg-dark border-t border-white/5 relative">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-semibold tracking-widest text-[var(--color-brand-red)] uppercase mb-3">O Processo</h2>
          <h3 className="text-4xl font-bold text-white mb-6">Como funcionam as aulas</h3>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-white/10 -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-4 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-bg-dark border-2 border-[var(--color-brand-red)] flex items-center justify-center text-xl font-bold text-white mb-6 relative group-hover:bg-[var(--color-brand-red)] transition-colors duration-300">
                  {step.num}
                  {/* Decorative pulse for current step in hover */}
                  <div className="absolute inset-0 rounded-full border border-[var(--color-brand-red)] scale-[1.3] opacity-0 group-hover:animate-ping" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{step.title}</h4>
                <p className="text-text-secondary text-sm leading-relaxed px-2">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
