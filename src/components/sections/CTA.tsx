"use client";

import { motion } from "framer-motion";
import { Button } from "../ui/Button";

export default function CTA() {
  return (
    <section className="py-32 relative overflow-hidden flex items-center justify-center text-center">
      {/* Background Graphic */}
      <div className="absolute inset-0 bg-bg-darker z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-64 bg-[var(--color-brand-red)]/20 blur-[120px] rounded-full pointer-events-none" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tight">
            ESTÁ PRONTO PARA <span className="text-[var(--color-brand-red)]">MUDAR SUA VIDA?</span>
          </h2>
          <p className="text-xl text-text-secondary mb-12">
            A decisão de começar é apenas o primeiro passo. Nós te ajudamos com todo o resto. Agende sua aula e dê início à sua melhor versão.
          </p>
          <Button size="lg" className="w-full sm:w-auto text-lg px-12 py-5 h-16 shadow-[0_0_40px_rgba(230,57,70,0.4)]" asChild>
            <a href="https://wa.me/5562999507936" target="_blank">
              AGENDAR AULA EXPERIMENTAL
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
