"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Nunca treinei artes marciais. Posso começar?",
    answer: "Com certeza! Os treinos são totalmente adaptados ao nível de cada aluno. A evolução técnica e física acontece no seu tempo e no seu ritmo.",
  },
  {
    question: "Qual equipamento preciso para a primeira aula?",
    answer: "Para a primeira aula, apenas roupas leves e confortáveis de ginástica e uma toalha. O material específico (luvas, bandagens) pode ser adquirido posteriormente com nossa orientação.",
  },
  {
    question: "Mulheres também podem fazer as aulas?",
    answer: "Sim! Cerca de 60% dos nossos alunos são mulheres buscando defesa pessoal, emagrecimento e ganho de condicionamento de forma dinâmica e eficiente.",
  },
  {
    question: "Quanto tempo até ver resultados?",
    answer: "Com consistência (2 a 3x por semana), nas primeiras 4 semanas você já notará melhora na disposição e na resistência cardiovascular. Resultados estéticos e técnicos mais expressivos surgem entre 2 e 3 meses de treino regular.",
  },
  {
    question: "A aula experimental tem custo?",
    answer: "Entre em contato conosco pelo WhatsApp para verificar as condições especiais do mês e agendar a sua avaliação.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-bg-darker border-t border-white/5">
      <div className="container max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold tracking-widest text-[var(--color-brand-red)] uppercase mb-3">Dúvidas Frequentes</h2>
          <h3 className="text-4xl font-bold text-white mb-6">Ainda tem dúvidas?</h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="border border-white/10 bg-bg-card rounded-lg overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-lg font-semibold text-white pr-8">{faq.question}</span>
                {openIndex === index ? (
                  <Minus className="text-[var(--color-brand-red)] flex-shrink-0" />
                ) : (
                  <Plus className="text-text-secondary flex-shrink-0" />
                )}
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-text-secondary leading-relaxed border-t border-white/5 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
