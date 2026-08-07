"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Eduardo",
    role: "Empresário",
    text: "Treinar com o Winicius mudou minha rotina. O nível de exigência e a parte técnica do boxe são sensacionais. Em 3 meses, perdi 8kg e ganhei muita disposição.",
    rating: 5,
  },
  {
    name: "Fernanda Costa",
    role: "Médica",
    text: "O acompanhamento é excelente. Nunca tinha feito Boxe e hoje não me vejo sem. A disciplina do treino reflete em todas as áreas da minha vida.",
    rating: 5,
  },
  {
    name: "Rafael Silva",
    role: "Advogado",
    text: "Profissionalismo do início ao fim. As aulas são dinâmicas, focadas e sempre um desafio novo. Recomendo para quem busca resultados de verdade.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-bg-darker border-t border-white/5">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold tracking-widest text-[var(--color-brand-red)] uppercase mb-3">Depoimentos</h2>
          <h3 className="text-4xl font-bold text-white mb-6">A palavra de quem já superou seus limites</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-bg-card p-8 rounded-xl border border-white/5 relative group hover:border-[var(--color-brand-red)]/30 transition-all"
            >
              <Quote className="absolute top-6 right-6 text-white/5 w-12 h-12 group-hover:text-[var(--color-brand-red)]/10 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-[var(--color-brand-red)] text-[var(--color-brand-red)]" />
                ))}
              </div>
              
              <p className="text-text-secondary italic mb-8 relative z-10 leading-relaxed">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center font-bold text-white text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <span className="text-[var(--color-brand-red)] text-sm">{testimonial.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
