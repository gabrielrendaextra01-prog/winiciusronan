"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Button } from "../ui/Button";

const plans = [
  {
    name: "Básico",
    price: "Consulte",
    description: "Ideal para quem quer começar a treinar e melhorar o condicionamento.",
    features: [
      { name: "1x por semana", included: true },
      { name: "Boxe e Condicionamento Físico", included: true },
      { name: "Aulas individuais", included: true },
    ],
    popular: false,
  },
  {
    name: "Intermediário",
    price: "Consulte",
    description: "Para quem busca resultados mais rápidos e maior foco técnico.",
    features: [
      { name: "2x por semana", included: true },
      { name: "Boxe e Condicionamento Físico", included: true },
      { name: "Aulas individuais", included: true },
    ],
    popular: true,
  },
  {
    name: "Premium (Personal Exclusivo)",
    price: "Consulte",
    description: "Alta performance com foco total em você e nos seus objetivos.",
    features: [
      { name: "3x por semana", included: true },
      { name: "Boxe e Condicionamento Físico", included: true },
      { name: "Treino 100% individualizado (Personal Exclusivo)", included: true },
    ],
    popular: false,
  },
];

export default function Plans() {
  return (
    <section id="planos" className="py-24 bg-bg-dark border-t border-white/5 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[var(--color-brand-red)]/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold tracking-widest text-[var(--color-brand-red)] uppercase mb-3">Planos</h2>
          <h3 className="text-4xl font-bold text-white mb-6">Escolha o melhor para você</h3>
          <p className="text-text-secondary text-lg">
            Planos flexíveis desenvolvidos para se adaptar à sua rotina e aos seus objetivos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative bg-bg-card rounded-2xl border ${
                plan.popular ? "border-[var(--color-brand-red)] shadow-[0_0_30px_rgba(230,57,70,0.15)] py-12 px-8 z-10" : "border-white/10 py-10 px-8 opacity-90 hover:opacity-100 transition-opacity"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--color-brand-red)] text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                  Mais Escolhido
                </div>
              )}
              
              <div className="text-center mb-8 border-b border-white/5 pb-8">
                <h4 className="text-2xl font-bold text-white mb-2">{plan.name}</h4>
                <p className="text-text-secondary text-sm mb-6 min-h-[40px]">{plan.description}</p>
                <div className="text-4xl font-black text-white">
                  {plan.price}
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm">
                    {feature.included ? (
                      <Check className="text-[var(--color-brand-red)] mr-3 flex-shrink-0" size={20} />
                    ) : (
                      <X className="text-white/20 mr-3 flex-shrink-0" size={20} />
                    )}
                    <span className={feature.included ? "text-white" : "text-text-muted"}>
                      {feature.name}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? "primary" : "outline"}
                className="w-full"
                asChild
              >
                <a href={`https://wa.me/5562999507936?text=Olá, gostaria de saber mais sobre o plano ${plan.name}.`} target="_blank">
                  Assinar {plan.name}
                </a>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
