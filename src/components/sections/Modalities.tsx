"use client";

import { motion } from "framer-motion";
import { Swords, HandMetal, ShieldCheck, HeartPulse, Dumbbell, Activity } from "lucide-react";

const modalities = [
  {
    id: 1,
    title: "Boxe",
    description: "A nobre arte. Melhore sua coordenação, reflexos e condicionamento cardiovascular com foco na excelência técnica.",
    icon: <HandMetal size={40} strokeWidth={1.5} />,
  },
  {
    id: 2,
    title: "Personal Fight",
    description: "Treinamento particular focado 100% nos seus objetivos, garantindo evolução rápida e segura em cada aula.",
    icon: <ShieldCheck size={40} strokeWidth={1.5} />,
  },
  {
    id: 3,
    title: "Defesa Pessoal",
    description: "Aprenda técnicas práticas e eficientes para se proteger em situações reais de risco, aumentando sua segurança.",
    icon: <Activity size={40} strokeWidth={1.5} />,
  },
  {
    id: 4,
    title: "Condicionamento",
    description: "Eleve seu nível físico. Treinos intensos voltados para perda de peso, resistência e fortalecimento geral.",
    icon: <HeartPulse size={40} strokeWidth={1.5} />,
  },
  {
    id: 5,
    title: "Treino Funcional",
    description: "Movimentos naturais que preparam seu corpo para os desafios do dia a dia, corrigindo postura e evitando lesões.",
    icon: <Dumbbell size={40} strokeWidth={1.5} />,
  },
];



export default function Modalities() {
  return (
    <section id="modalidades" className="py-24 bg-bg-dark">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold tracking-widest text-[var(--color-brand-red)] uppercase mb-3">Especialidades</h2>
          <h3 className="text-4xl font-bold text-white mb-6">Qual é o seu próximo desafio?</h3>
          <p className="text-text-secondary text-lg">
            Oferecemos diferentes modalidades adaptadas ao seu nível, desde o iniciante que busca emagrecimento até o atleta que busca alta performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modalities.map((modality, index) => (
            <motion.div
              key={modality.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-bg-card border border-white/5 p-8 rounded-xl hover:border-[var(--color-brand-red)]/50 transition-all duration-300 group hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(230,57,70,0.1)] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[var(--color-brand-red)]/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="text-[var(--color-brand-red)] mb-6 group-hover:scale-110 transition-transform duration-300">
                {modality.icon}
              </div>
              
              <h4 className="text-2xl font-bold text-white mb-4">{modality.title}</h4>
              <p className="text-text-secondary leading-relaxed">
                {modality.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
