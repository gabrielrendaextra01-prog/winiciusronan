"use client";

import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-bg-dark px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="mb-8"
        >
          <span className="text-9xl md:text-12xl font-black text-[var(--color-brand-red)] leading-none">
            404
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl md:text-4xl font-bold text-white mb-4"
        >
          Página não encontrada
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-text-secondary text-lg mb-10 max-w-md mx-auto"
        >
          Parece que você acertou um golpe no vazio. Esta página não existe ou foi movida.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/"
            className="flex items-center justify-center gap-2 px-8 py-3 bg-[var(--color-brand-red)] text-white font-semibold rounded-md hover:bg-[var(--color-brand-red-dark)] transition-all shadow-[0_0_15px_rgba(230,57,70,0.3)] hover:shadow-[0_0_25px_rgba(230,57,70,0.5)]"
          >
            <Home className="w-5 h-5" />
            Voltar ao Início
          </Link>

          <Link
            href="/contato"
            className="flex items-center justify-center gap-2 px-8 py-3 border border-white/20 text-white font-semibold rounded-md hover:bg-white/5 hover:border-white/40 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Falar com a Equipe
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 flex items-center justify-center gap-3 text-text-muted text-sm"
        >
          <span className="relative h-px w-24 bg-white/10" />
          <span>WINICIUS<span className="text-[var(--color-brand-red)]">RONAN</span></span>
          <span className="relative h-px w-24 bg-white/10" />
        </motion.div>
      </motion.div>
    </main>
  );
}